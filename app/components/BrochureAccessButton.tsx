"use client";

import { FormEvent, useState } from "react";
import { createPortal } from "react-dom";
import { trackEvent } from "../lib/analytics";

export function BrochureAccessButton({
  propertyReference, propertyTitle, partnerName, edition = "branded", label,
}: {
  propertyReference: string; propertyTitle: string; partnerName: string;
  edition?: "branded" | "partner"; label?: string;
}) {
  const [open, setOpen] = useState(false);
  const [working, setWorking] = useState(false);
  const [error, setError] = useState("");
  const [sentTo, setSentTo] = useState("");
  function close() { setOpen(false); setError(""); }
  async function sendBrochure(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (working) return;
    setWorking(true); setError("");
    const form = new FormData(event.currentTarget);
    try {
      const response = await fetch("/api/private-portfolio/brochure/request-code", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          propertyReference, edition, fullName: form.get("fullName"), email: form.get("email"),
          telephone: form.get("telephone"), consent: form.get("consent") === "on",
          companyWebsite: form.get("companyWebsite"),
        }),
      });
      const result = await response.json();
      if (!response.ok || !result.success) throw new Error(result.error || "Unable to send the brochure.");
      setSentTo(result.maskedEmail);
      trackEvent("brochure_request", { property_reference: propertyReference, edition });
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Unable to send the brochure.");
    } finally { setWorking(false); }
  }
  return <>
    <button className="text-link brochure-access-trigger" type="button" onClick={() => {setSentTo("");setOpen(true);}}>
      {label || (edition === "partner" ? "Request unbranded partner brochure" : "Request property brochure")} <span>→</span>
    </button>
    {open && createPortal(
      <div className="brochure-modal-backdrop" style={{zIndex: 2147483647}} role="presentation" onMouseDown={close}>
        <section className="brochure-modal" role="dialog" aria-modal="true" aria-label={propertyTitle} onMouseDown={event => event.stopPropagation()}>
          <button className="brochure-modal-close" type="button" onClick={close} aria-label="Close">×</button>
          <p className="eyebrow">Confidential brochure delivery</p>
          <h2>{propertyTitle}</h2><p className="brochure-modal-reference">{propertyReference} · Listed with {partnerName}</p>
          {sentTo ? <div className="brochure-ready" role="status">
            <strong>Your brochure email has been sent.</strong>
            <p>Check {sentTo} and your spam folder. The email contains a secure PDF download link. No verification code is needed.</p>
            <button type="button" className="button button-gold" onClick={close}>Close</button>
          </div> : <form className="brochure-verification-form" onSubmit={sendBrochure}>
            <p>Enter your details to receive your personalised, watermarked PDF by email.</p>
            <label><span>Full name</span><input name="fullName" autoComplete="name" required maxLength={160}/></label>
            <label><span>Email address</span><input name="email" type="email" autoComplete="email" required maxLength={320}/></label>
            <label><span>Telephone / WhatsApp</span><input name="telephone" type="tel" autoComplete="tel" required maxLength={120}/></label>
            <label className="brochure-honeypot" aria-hidden="true"><span>Company website</span><input name="companyWebsite" tabIndex={-1} autoComplete="off"/></label>
            <label className="brochure-consent"><input name="consent" type="checkbox" required/><span>I agree to PF EuroAsia recording my document request and sharing my contact details and property interest with {partnerName}. <a href="/privacy">Privacy notice</a>.</span></label>
            {error && <p className="brochure-form-error" role="alert">{error}</p>}
            <button className="button button-gold" type="submit" disabled={working}>{working ? "Sending brochure…" : "Send me the PDF brochure"}</button>
          </form>}
        </section>
      </div>, document.body)}
  </>;
}
