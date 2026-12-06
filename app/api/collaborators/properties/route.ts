import { readDevelopmentPrices } from "../../../lib/developmentPrices";
import { WEBSITE_REPLY_TO } from "../../../lib/emailConfig";
import { NextResponse } from "next/server";
import { getCollaboratorSession } from "../../../lib/collaboratorSession";
import { formatPropertyCurrency, normalizePriceAmount, normalizePropertyCurrency } from "../../../lib/propertyPrice";
import {
  generatePropertyReference,
  normalizeImagePosition,
  normalizePropertyListingType,
  normalizePropertyType,
  normalizePropertyMarket,
  propertyMarketCountry,
  propertyMarketLabel,
  normalizePropertyAccessLevel,
  normalizePropertyVisibility,
  readProperties,
  writeProperties,
  type VaultProperty,
} from "../../../lib/propertyStore";

function clean(value: unknown, maxLength = 5000) {
  return typeof value === "string" ? value.trim().slice(0, maxLength) : "";
}

async function sendSubmissionEmails(property: VaultProperty, collaboratorEmail: string) {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) throw new Error("Collaborator notification email is not configured.");

  const partnerNotificationsEmail =
    process.env.PARTNER_NOTIFICATIONS_EMAIL || "partner-notifications@pfeuroasia.com";
  const visibilityLabel =
    property.visibility === "public"
      ? "Public carousel listing"
      : property.visibility === "teaser"
        ? "Private teaser requested"
        : "Fully confidential";
  const accessLabel =
    property.accessLevel === "registered"
      ? "Registered listing — automatic access after contact verification"
      : "Private off-market — detailed application and PF EuroAsia approval";
  const priceLabel = property.priceAmount
    ? property.priceToAmount
      ? `${formatPropertyCurrency(property.priceAmount, property.priceCurrency || "EUR")} – ${formatPropertyCurrency(property.priceToAmount, property.priceCurrency || "EUR")}`
      : formatPropertyCurrency(property.priceAmount, property.priceCurrency || "EUR")
    : "Price on application";
  const adminText = [
    "A collaborator has submitted a new property for PF EuroAsia review.",
    "",
    `Collaborator: ${property.listingPartnerName}`,
    `Collaborator email: ${collaboratorEmail}`,
    `Property: ${property.title}`,
    `Reference: ${property.reference}`,
    `Location: ${property.location}`,
    `Market: ${propertyMarketLabel(property.market)}`,
    `Country: ${property.country || "Not supplied"}`,
    `Price: ${priceLabel}`,
    `Requested access route: ${accessLabel}`,
    `Requested visibility: ${visibilityLabel}`,
    `Public image permission: ${property.publicImageApproved ? "Confirmed" : "Not confirmed"}`,
    `Brochure: ${property.brochure ? "Attached privately" : "Missing"}`,
    "Authority confirmation: Confirmed by collaborator",
    "",
    `Review in the Vault: https://www.pfeuroasia.com/vault/properties/${property.id}/preview`,
  ].join("\n");

  const collaboratorText = [
    `Dear ${property.listingPartnerName},`,
    "",
    "Your property has been submitted successfully to Property Facilitators EuroAsia.",
    "",
    `Property: ${property.title}`,
    `Reference: ${property.reference}`,
    `Status: Pending PF EuroAsia approval`,
    `Requested access route: ${accessLabel}`,
    `Requested visibility: ${visibilityLabel}`,
    "",
    "Nothing will appear publicly until PF EuroAsia has reviewed and approved the presentation, access route and visibility settings.",
    "",
    "Property Facilitators EuroAsia",
  ].join("\n");

  const responses = await Promise.all([
    fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: "PF EuroAsia Partner Notifications <partner-notifications@pfeuroasia.com>",
        to: [partnerNotificationsEmail],
        subject: `Collaborator property awaiting review — ${property.reference}`,
        text: adminText,
        reply_to: WEBSITE_REPLY_TO,
      }),
    }),
    fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: "PF EuroAsia Partner Notifications <partner-notifications@pfeuroasia.com>",
        to: [collaboratorEmail],
        subject: `Property submitted for PF EuroAsia review — ${property.reference}`,
        text: collaboratorText,
        reply_to: WEBSITE_REPLY_TO,
      }),
    }),
  ]);
  for (const [index, response] of responses.entries()) {
    if (!response.ok) throw new Error(`Collaborator email ${index} rejected: ${response.status}`);
    const result = (await response.json()) as { id?: string };
    if (!result.id) throw new Error("Collaborator email ID was not returned.");
    console.info("collaborator-property-email-accepted", { reference: property.reference, emailId: result.id, kind: index === 0 ? "review-notification" : "submission-confirmation" });
  }
}

export async function GET() {
  const collaborator = await getCollaboratorSession();
  if (!collaborator) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const properties = await readProperties();
  return NextResponse.json(
    properties.filter((property) => property.listingPartnerCode === collaborator.partnerCode),
  );
}

export async function POST(request: Request) {
  const collaborator = await getCollaboratorSession();
  if (!collaborator) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const body = await request.json().catch(() => null);
  if (!body) return NextResponse.json({ error: "Invalid property submission." }, { status: 400 });
  if (body.authorityConfirmed !== true) {
    return NextResponse.json(
      { error: "Confirm that your company is directly authorised to present this property." },
      { status: 400 },
    );
  }

  const listingType = normalizePropertyListingType(body.listingType);
  const developmentPrices = listingType === "new-development" ? readDevelopmentPrices(body) : undefined;
  if (developmentPrices === null) {
    return NextResponse.json({ error: "Each unit starting price must be a positive whole number." }, { status: 400 });
  }
  const startingPrices = Object.values(developmentPrices || {});
  const enteredPrice = normalizePriceAmount(body.priceAmount);
  const priceAmount = startingPrices.length
    ? Math.min(enteredPrice ?? Infinity, ...startingPrices)
    : enteredPrice;
  const priceToAmount = normalizePriceAmount(body.priceToAmount);
  if (body.priceAmount && !enteredPrice) {
    return NextResponse.json(
      { error: "Enter the listing price as numbers only, for example 8900000." },
      { status: 400 },
    );
  }
  if (body.priceToAmount && !priceToAmount) {
    return NextResponse.json(
      { error: "Enter the maximum development price as numbers only." },
      { status: 400 },
    );
  }
  if (
    listingType === "new-development" &&
    (!priceAmount || (priceToAmount !== undefined && priceToAmount < Math.max(priceAmount, ...startingPrices)))
  ) {
    return NextResponse.json(
      { error: "Enter an overall or unit starting price. An optional maximum must cover every starting price." },
      { status: 400 },
    );
  }

  const properties = await readProperties();
  const now = new Date().toISOString();
  const requestedVisibility = normalizePropertyVisibility(body.visibility);
  const accessLevel = normalizePropertyAccessLevel(body.accessLevel, requestedVisibility);
  const visibility: VaultProperty["visibility"] =
    accessLevel === "registered"
      ? "public"
      : requestedVisibility === "public"
        ? "teaser"
        : requestedVisibility;
  const property: VaultProperty = {
    id: crypto.randomUUID(),
    reference: generatePropertyReference(properties),
    title: clean(body.title, 180),
    location: clean(body.location, 180),
    market: normalizePropertyMarket(body.market),
    country: clean(body.country, 120) || propertyMarketCountry(normalizePropertyMarket(body.market)),
    setting: clean(body.setting, 120),
    views: clean(body.views, 240),
    yearOfConstruction: clean(body.yearOfConstruction, 80),
    developer: clean(body.developer, 180),
    salesAgent: clean(body.salesAgent, 180),
    approximateLocation: clean(body.approximateLocation, 180) || clean(body.location, 180),
    priceAmount,
    developmentPrices,
    priceToAmount: listingType === "new-development" ? priceToAmount : undefined,
    priceCurrency: normalizePropertyCurrency(body.priceCurrency),
    bedrooms: Number(body.bedrooms || 0),
    bedroomsTo: listingType === "new-development" ? Number(body.bedroomsTo || 0) || undefined : undefined,
    bathrooms: Number(body.bathrooms || 0),
    bathroomsTo: listingType === "new-development" ? Number(body.bathroomsTo || 0) || undefined : undefined,
    plotSize: clean(body.plotSize, 120),
    builtSize: clean(body.builtSize, 120),
    builtSizeTo: listingType === "new-development" ? clean(body.builtSizeTo, 120) : undefined,
    terraces: clean(body.terraces, 120),
    amenities: clean(body.amenities, 1000),
    annualCosts: clean(body.annualCosts, 1000),
    description: clean(body.description),
    image: clean(body.image, 1000),
    secondaryImage: clean(body.secondaryImage, 1000),
    thirdImage: clean(body.thirdImage, 1000),
    fourthImage: clean(body.fourthImage, 1000),
    brochure: clean(body.brochure, 2000),
    unbrandedBrochure: clean(body.unbrandedBrochure, 2000),
    adviserName: clean(body.adviserName, 120) || "PF EuroAsia Property Adviser",
    adviserWhatsApp: clean(body.adviserWhatsApp, 40),
    accessLevel,
    visibility,
    publicTitle: clean(body.publicTitle, 120),
    publicLocation: clean(body.publicLocation, 120),
    publicImageApproved: visibility === "confidential" ? false : body.publicImageApproved === true,
    imagePosition: normalizeImagePosition(body.imagePosition),
    listingType,
    propertyType: normalizePropertyType(body.propertyType, listingType),
    listingPartnerCode: collaborator.partnerCode,
    listingPartnerName: collaborator.partnerName,
    submittedBy: "collaborator",
    submittedByEmail: collaborator.email,
    approvalStatus: "pending-review",
    status: "draft",
    lastVerifiedAt: undefined,
    createdAt: now,
    updatedAt: now,
  };

  if (!property.title || !property.location || !property.image || !property.brochure) {
    return NextResponse.json(
      { error: "Property title, location, main image and one brochure PDF are required." },
      { status: 400 },
    );
  }

  if ((property.market === "malaysia" || property.market === "asia") && !property.country) {
    return NextResponse.json(
      { error: "Asia listings require the property country." },
      { status: 400 },
    );
  }

  if (
    property.listingType === "new-development" &&
    (!property.secondaryImage || !property.thirdImage || !property.fourthImage)
  ) {
    return NextResponse.json(
      { error: "New-development listings require four property photographs." },
      { status: 400 },
    );
  }

  properties.unshift(property);
  await writeProperties(properties);

  try {
    await sendSubmissionEmails(property, collaborator.email);
  } catch (error) {
    console.error("collaborator-property-email-failed", error);
  }

  return NextResponse.json(property, { status: 201 });
}
