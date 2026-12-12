import { WEBSITE_REPLY_TO } from "../../../../lib/emailConfig";

import { NextRequest, NextResponse } from "next/server";
import { createBrochureDownloadToken } from "../../../../lib/brochureAccess";
import { findPublishedPrivateProperty } from "../../../../lib/privatePropertyLookup";

function clean(value: unknown, maxLength = 320) {
  return typeof value === "string" ? value.trim().slice(0, maxLength) : "";
}

function maskedEmail(email: string) {
  return email.replace(/^(.{2}).*(@.*)$/, "$1••••$2");
}

export async function POST(request: NextRequest) {
  const body = await request.json().catch(() => null);
  if (!body) {
    console.warn("brochure-verification-rejected", { reason: "invalid-json" });
    return NextResponse.json({ error: "The verification request could not be read. Please try again." }, { status: 400 });
  }

  const propertyReference = clean(body.propertyReference, 80).toUpperCase();
  const edition = body.edition === "partner" ? "partner" : "branded";
  const fullName = clean(body.fullName, 160);
  const email = clean(body.email, 320).toLowerCase();
  const telephone = clean(body.telephone, 120);
  const consent = body.consent === true;

  if (clean(body.companyWebsite) || !telephone) {
    return NextResponse.json({ error: "Please enter your telephone number." }, { status: 400 });
  }
  if (!propertyReference) {
    console.warn("brochure-verification-rejected", { reason: "missing-property-reference" });
    return NextResponse.json({ error: "The property reference is missing. Please close the window and try again." }, { status: 400 });
  }
  if (!fullName) {
    console.warn("brochure-verification-rejected", { reason: "missing-name", propertyReference });
    return NextResponse.json({ error: "Please enter your full name." }, { status: 400 });
  }
  if (!email.includes("@") || email.startsWith("@") || email.endsWith("@")) {
    console.warn("brochure-verification-rejected", { reason: "invalid-email", propertyReference });
    return NextResponse.json({ error: "Please enter a valid email address." }, { status: 400 });
  }
  if (!consent) {
    console.warn("brochure-verification-rejected", { reason: "consent-not-confirmed", propertyReference, email: maskedEmail(email) });
    return NextResponse.json({ error: "Please confirm the document-access consent." }, { status: 400 });
  }

  const property = await findPublishedPrivateProperty(propertyReference);
  if (!property) {
    console.warn("brochure-verification-rejected", { reason: "property-unavailable", propertyReference });
    return NextResponse.json({ error: "This property is not currently available." }, { status: 404 });
  }
  const selectedBrochure = edition === "partner" ? property.unbrandedBrochure : property.brochure;
  if (!selectedBrochure) {
    console.warn("brochure-verification-rejected", { reason: "brochure-unavailable", propertyReference });
    return NextResponse.json({ error: "This brochure is not currently available." }, { status: 404 });
  }

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    console.error("brochure-verification-email-failed", { reason: "resend-not-configured" });
    return NextResponse.json({ error: "Email verification is not configured." }, { status: 503 });
  }

  // Deliver only to the submitted mailbox. Never expose a download token to the browser.
  const token = createBrochureDownloadToken({ propertyReference, edition, fullName, email, telephone, consent }, true);
  const url = new URL("/api/private-portfolio/brochure/download", "https://www.pfeuroasia.com");
  url.searchParams.set("token", token);
  const emailText = [
    `Dear ${fullName},`, "",
    `Your personalised confidential brochure for ${property.title} (${property.reference}) is ready.`, "",
    "Download your PDF using the secure link below (valid for 24 hours):", url.toString(), "",
    "Property Facilitators EuroAsia",
  ].join("\n");
  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: "PF EuroAsia Private Collection <enquiries@pfeuroasia.com>",
        to: [email],
        subject: `Your property brochure — ${property.title}`,
        text: emailText,
        reply_to: WEBSITE_REPLY_TO,
      }),
    });
    if (!response.ok) throw new Error("Email provider rejected request");
    return NextResponse.json({ success: true, maskedEmail: maskedEmail(email) });
  } catch {
    return NextResponse.json({ error: "The brochure email could not be sent. Please check the address and try again." }, { status: 502 });
  }
}
