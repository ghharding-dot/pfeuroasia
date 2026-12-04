import { createHash } from "node:crypto";

export type PartnerContact = {
  code: string;
  name: string;
  email?: string;
  loginEmails?: readonly string[];
  loginEmailHashes?: readonly string[];
};

export type CollaboratorLogin = PartnerContact & {
  loginEmail: string;
};

const PARTNER_CONTACTS: Record<string, PartnerContact> = {
  DIRECT: {
    code: "DIRECT",
    name: "Property Facilitators EuroAsia",
    email: "enquiry@pfeuroasia.com",
  },
  PFI: {
    code: "PFI",
    name: "Property Facilitators Iberia",
    email: "ghh@pfiberia.com",
  },
  AYL: {
    code: "AYL",
    name: "Aylesford Spain",
    email: "michael@aylesfordspain.com",
    loginEmails: [
      "michael@aylesfordspain.com",
      "david.neeson@me.com",
    ],
  },
  HOU: {
    code: "HOU",
    name: "House and Country Real Estate",
    email: "jaime@houseandcountry.com",
  },
  LUX: {
    code: "LUX",
    name: "LuxoEstates",
    email: process.env.PARTNER_EMAIL_LUX,
  },
  LVC: {
    code: "LVC",
    name: "The Luxury Villa Collection",
    email: "reservations@theluxuryvillacollection.com",
    loginEmails: ["villas@theluxuryvillacollection.com"],
  },
  FIX: {
    code: "FIX",
    name: "The Fixer",
    email: "robert@bazothefixer.com",
    loginEmails: [
      "robert@bazothefixer.com",
      "bazo.estate@gmail.com",
    ],
  },
  R2H: {
    code: "R2H",
    name: "Rent2Holiday",
    loginEmails: [
      "jorge@rent2holiday.es",
    ],
  },
  DEV: {
    code: "DEV",
    name: "Developments.es",
    loginEmailHashes: [
      "00dd2f50ef2de4601f30c5a022bd85b300556c0bfaaf17c51026724c9c7cff43",
    ],
  },
  BRE: {
    code: "BRE",
    name: "Bremberg International Estate",
    loginEmailHashes: [
      "08c41323153fb4ace658ece3408a9e6b350a087e42297a3a000a2b9883fd0fb4",
    ],
  },
  C9S: {
    code: "C9S",
    name: "Cloud Nine Spain",
    loginEmailHashes: [
      "278a48dfa744d378df1c4fc198c5e8d708fc3991f5850ef0c6c0191938907de8",
      "287407e7244ea69a773ef4014b8c42edbc097ef73674b5bafa46b2e6fc8cc111",
      "f9a98ac666c4c761fedc06e5c1dd7113237fda23140af3bbf66cd871ed4f8c01",
    ],
  },
  LEG: {
    code: "LEG",
    name: "Legal 10 Abogados Marbella",
    email: "juanlopez@legal10abogadosmarbella.com",
  },
  LAW: {
    code: "LAW",
    name: "Lawbird Legal Services",
    email: "aflores@lawbird.com",
  },
  MEC: {
    code: "MEC",
    name: "Martinez-Echevarria Lawyers",
    email: "luis.recio@martinezechevarria.com",
  },
  AIMS: {
    code: "AIMS",
    name: "AIMS Trust Group",
    email: process.env.PARTNER_EMAIL_AIMS || "abid@aimsconsulting.my",
  },
  EST: {
    code: "EST",
    name: "Estuary FX",
    email: process.env.PARTNER_EMAIL_ESTUARY_FX || "info@estuaryfx.co.uk",
  },
};

export function getPartnerContact(code?: string | null) {
  if (!code) return PARTNER_CONTACTS.DIRECT;
  return PARTNER_CONTACTS[code.toUpperCase()] || PARTNER_CONTACTS.DIRECT;
}

export const PROPERTY_LISTING_PARTNERS = [
  PARTNER_CONTACTS.DIRECT,
  PARTNER_CONTACTS.PFI,
  PARTNER_CONTACTS.AYL,
  PARTNER_CONTACTS.HOU,
  PARTNER_CONTACTS.LUX,
  PARTNER_CONTACTS.LVC,
  PARTNER_CONTACTS.FIX,
  PARTNER_CONTACTS.R2H,
  PARTNER_CONTACTS.DEV,
  PARTNER_CONTACTS.BRE,
  PARTNER_CONTACTS.C9S,
] as const;

export const COLLABORATOR_LOGIN_PARTNERS = PROPERTY_LISTING_PARTNERS.filter(
  (partner) =>
    partner.code !== "DIRECT" &&
    (Boolean(partner.email) ||
      Boolean(partner.loginEmails?.length) ||
      Boolean(partner.loginEmailHashes?.length)),
);

function collaboratorEmailHash(email: string) {
  return createHash("sha256")
    .update(`pfea-dev-access-2026:${email}`)
    .digest("hex");
}

export function getCollaboratorByEmail(email?: string | null): CollaboratorLogin | null {
  const normalized = String(email || "").trim().toLowerCase();
  if (!normalized) return null;

  for (const partner of COLLABORATOR_LOGIN_PARTNERS) {
    const approvedEmails = new Set(
      [partner.email, ...(partner.loginEmails || [])]
        .filter(Boolean)
        .map((value) => String(value).trim().toLowerCase()),
    );
    const approvedEmailHashes = new Set(partner.loginEmailHashes || []);

    if (approvedEmails.has(normalized) || approvedEmailHashes.has(collaboratorEmailHash(normalized))) {
      return { ...partner, loginEmail: normalized };
    }
  }

  return null;
}
