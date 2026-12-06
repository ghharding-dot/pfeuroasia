import { readDevelopmentPrices } from "../../../../lib/developmentPrices";
import { WEBSITE_REPLY_TO } from "../../../../lib/emailConfig";
import { NextResponse } from "next/server";
import { getCollaboratorSession } from "../../../../lib/collaboratorSession";
import {
  formatPropertyCurrency,
  normalizePriceAmount,
  normalizePropertyCurrency,
} from "../../../../lib/propertyPrice";
import {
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
} from "../../../../lib/propertyStore";

function clean(value: unknown, maxLength = 5000) {
  return typeof value === "string" ? value.trim().slice(0, maxLength) : "";
}

async function sendUpdateEmails(property: VaultProperty, collaboratorEmail: string) {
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
  const text = [
    "A collaborator has updated a property and returned it for PF EuroAsia review.",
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
    `Brochure: ${property.brochure ? "Protected brochure attached" : "Missing"}`,
    "",
    `Review in the Vault: https://www.pfeuroasia.com/vault/properties/${property.id}/preview`,
  ].join("\n");

  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from: "PF EuroAsia Partner Notifications <partner-notifications@pfeuroasia.com>",
      to: [partnerNotificationsEmail],
      subject: `Collaborator property updated — ${property.reference}`,
      text,
      reply_to: WEBSITE_REPLY_TO,
    }),
  });
  if (!response.ok) throw new Error(`Collaborator update email rejected: ${response.status}`);
  const result = (await response.json()) as { id?: string };
  if (!result.id) throw new Error("Collaborator update email ID was not returned.");
  console.info("collaborator-property-update-email-accepted", { reference: property.reference, emailId: result.id });
}

export async function PATCH(
  request: Request,
  context: { params: Promise<{ id: string }> },
) {
  const collaborator = await getCollaboratorSession();
  if (!collaborator) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await context.params;
  const body = await request.json().catch(() => null);
  if (!body) {
    return NextResponse.json({ error: "Invalid property update." }, { status: 400 });
  }
  if (body.authorityConfirmed !== true) {
    return NextResponse.json(
      { error: "Confirm that your company remains authorised to present this property." },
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
  const index = properties.findIndex(
    (property) =>
      property.id === id &&
      property.listingPartnerCode === collaborator.partnerCode,
  );

  if (index === -1) {
    return NextResponse.json({ error: "Property not found." }, { status: 404 });
  }

  const existing = properties[index];
  const requestedVisibility = normalizePropertyVisibility(body.visibility);
  const accessLevel = normalizePropertyAccessLevel(body.accessLevel, requestedVisibility);
  const visibility: VaultProperty["visibility"] =
    accessLevel === "registered"
      ? "public"
      : requestedVisibility === "public"
        ? "teaser"
        : requestedVisibility;
  const updated: VaultProperty = {
    ...existing,
    title: clean(body.title, 180) || existing.title,
    location: clean(body.location, 180) || existing.location,
    market: normalizePropertyMarket(body.market || existing.market),
    country: clean(body.country, 120) || propertyMarketCountry(normalizePropertyMarket(body.market || existing.market)),
    setting: clean(body.setting, 120),
    views: clean(body.views, 240),
    yearOfConstruction: clean(body.yearOfConstruction, 80),
    developer: clean(body.developer, 180),
    salesAgent: clean(body.salesAgent, 180),
    approximateLocation: clean(body.approximateLocation, 180) || existing.approximateLocation || existing.location,
    priceAmount,
    developmentPrices,
    priceToAmount: listingType === "new-development" ? priceToAmount : undefined,
    priceCurrency: normalizePropertyCurrency(body.priceCurrency),
    price: undefined,
    priceTo: undefined,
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
    image: clean(body.image, 1200) || existing.image,
    secondaryImage:
      body.removeSecondaryImage === true
        ? ""
        : clean(body.secondaryImage, 1200) || existing.secondaryImage || "",
    thirdImage:
      body.removeThirdImage === true
        ? ""
        : clean(body.thirdImage, 1200) || existing.thirdImage || "",
    fourthImage:
      body.removeFourthImage === true
        ? ""
        : clean(body.fourthImage, 1200) || existing.fourthImage || "",
    brochure: clean(body.brochure, 2000) || existing.brochure || "",
    unbrandedBrochure:
      clean(body.unbrandedBrochure, 2000) || existing.unbrandedBrochure || "",
    adviserName: clean(body.adviserName, 120) || existing.adviserName || "PF EuroAsia Property Adviser",
    adviserWhatsApp: clean(body.adviserWhatsApp, 40) || existing.adviserWhatsApp || "",
    accessLevel,
    visibility,
    publicTitle: clean(body.publicTitle, 120),
    publicLocation: clean(body.publicLocation, 120),
    publicImageApproved: visibility === "confidential" ? false : body.publicImageApproved === true,
    imagePosition: normalizeImagePosition(body.imagePosition),
    listingType,
    propertyType: normalizePropertyType(body.propertyType, listingType),
    status: "draft",
    lastVerifiedAt: existing.lastVerifiedAt,
    approvalStatus: "pending-review",
    updatedAt: new Date().toISOString(),
  };

  if (!updated.title || !updated.location || !updated.image || !updated.brochure) {
    return NextResponse.json(
      { error: "Property title, location, main image and one brochure PDF are required." },
      { status: 400 },
    );
  }

  if ((updated.market === "malaysia" || updated.market === "asia") && !updated.country) {
    return NextResponse.json(
      { error: "Asia listings require the property country." },
      { status: 400 },
    );
  }

  if (
    updated.listingType === "new-development" &&
    (!updated.secondaryImage || !updated.thirdImage || !updated.fourthImage)
  ) {
    return NextResponse.json(
      { error: "New-development listings require four property photographs." },
      { status: 400 },
    );
  }

  properties[index] = updated;
  await writeProperties(properties);

  try {
    await sendUpdateEmails(updated, collaborator.email);
  } catch (error) {
    console.error("collaborator-property-update-email-failed", error);
  }

  return NextResponse.json(updated);
}
