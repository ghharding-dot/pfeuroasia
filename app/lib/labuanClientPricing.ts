import { labuanKnowledge } from "../services/labuan-company-residency/adviser/LabuanKnowledge";
import { searchGuides } from "./searchGuides";

// Keep the published professional prices separate from the public statutory fee table.
const priceIds = new Set(["full-package", "formation-cost", "residency-cost", "annual-cost", "renewal-cost"]);
export const labuanClientPricing = labuanKnowledge.filter(entry => priceIds.has(entry.id));
export const labuanClientPricingText = labuanClientPricing.map(entry => `${entry.title}: ${entry.answer}`).join("\n\n");
const statutoryGuide = searchGuides["labuan-company-setup-costs"];
const statutoryRows = statutoryGuide.comparison!.rows;
export const labuanStatutoryPricingText = `${statutoryGuide.comparison!.intro}\n${statutoryRows.map(row => row.join(": ")).join("\n")}\nSource: ${statutoryGuide.sources[0].href}\nThe statutory annual-return lodgement fee is nil (Third Schedule item 19); this is separate from the annual company fee. Other regulatory, licensing, immigration and professional charges depend on the case.`;
const statutorySource = {label:"PF EuroAsia — official statutory fee guide (with Gazette source)",url:"/guides/labuan-company-setup-costs"};
const packageSource = {label:"PF EuroAsia — Labuan company and residency package",url:"/services/labuan-company-residency"};

// The journey label is UI context, not part of a visitor's actual question.
function visitorQuestion(question: string) {
  return question.replace(/^Visitor interest: .*?\. Visitor question: /, "");
}
function normalize(text: string) {
  return visitorQuestion(text).normalize("NFD").replace(/\p{Diacritic}/gu, "").toLowerCase();
}

const pricePattern = /\b(?:costs?|pricing|prices?|fees?|charges?|how much|how many dollars|cuanto|cuanta|cuesta|precios?|costes?|costos?|tarifas?|tasas?|aranceles?|importe|honorarios)\b/;
const unrelatedTopic = /\b(?:flights?|airfare|plane|tickets?|hotels?|accommodation|living costs?|restaurants?|taxi|transport|car rentals?|cars?|motorbikes?|food|electricity|mobile|phone|esim|internet|insurance|healthcare|groceries|golf|villas?|apartments?|property prices?|rents?|rental|marbella|spain|espana|singapore|mainland malaysi(?:a|an)|malaysian mainland|alquiler|vuelos?|avion|billetes?|alojamiento|inmueble|hoteles?|comida|transporte|alquilar|dubai|mm2h|de rantau)\b/;
const confidential = /\b(?:supplier (?:costs?|prices?|invoices?)|internal (?:costs?|prices?|margins?)|(?:your|our|company|euroasia) (?:profit|margin|markup|mark-up)|profit margins?|markups?|mark-ups?|margen(?:es)?|beneficio interno|coste del proveedor|factura del proveedor)\b/;
const government = /\b(?:lfsa|labuan fsa|gazette|statutory|regulator(?:y)?|government|official|state fees?|filing fees?|registration fees?|name reservation|name search|annual return|gobierno|gubernamental(?:es)?|oficial(?:es)?|estatutari[oa]s?|regulatori[oa]s?|registro|reserva de nombre|declaracion anual|tasas de presentacion)\b/;
const explicitGovernment = /\b(?:lfsa|labuan fsa|gazette|statutory|regulator(?:y)?|government|official|state fees?|gobierno|gubernamental(?:es)?|oficial(?:es)?|estatutari[oa]s?|regulatori[oa]s?)\b/;
const professional = /\b(?:pf euroasia|euroasia|professional|package|your (?:fees?|price|costs?|services?)|our (?:fees?|price|costs?|services?)|service(?:s)? fees?|administration|running costs?|ongoing costs?|paquete|profesional(?:es)?|vuestros? (?:servicios?|honorarios)|sus (?:servicios?|honorarios)|tus (?:servicios?|honorarios)|administracion|honorarios|costes? de mantenimiento)\b/;
const explicitProfessional = /\b(?:pf euroasia|euroasia|professional|package|your (?:fees?|price|costs?|services?)|our (?:fees?|price|costs?|services?)|service(?:s)? fees?|paquete|profesional(?:es)?|vuestros? (?:servicios?|honorarios)|sus (?:servicios?|honorarios)|tus (?:servicios?|honorarios)|honorarios)\b/;
const excludesProfessional = /\b(?:without|excluding|exclude|not including|government[- ]only|statutory[- ]only|official[- ]only|sin|excluyendo|excluir|solo (?:las? )?(?:tasas?|tarifas?|gobierno|oficial(?:es)?))\b/;
const annual = /\b(?:annual|yearly|running|ongoing|anual(?:es)?|cada ano|por ano)\b/;
const renewal = /\b(?:renewal|renew|renovacion|renovar)\b/;
const formation = /\b(?:formation|incorporation|incorporate|register(?:ing)? (?:a |the )?company|company registration|set(?:ting)? up (?:a |the )?company|company setup|constitucion|constituir|incorporacion|crear (?:una |la )?sociedad|crear (?:una |la )?empresa)\b/;
const visa = /\b(?:visa|visas|residency|residence|employment pass|work permit|dependants?|dependents?|immigration|visado|residencia|permiso de trabajo|dependiente(?:s)?|inmigracion)\b/;
const fullPackage = /\b(?:full|complete|total|whole|combined|overall|completo|completa|integral|total|company and (?:visa|residency|residence)|sociedad y (?:visado|residencia)|empresa y (?:visado|residencia))\b/;
const company = /\b(?:company|corporate|formation|incorporation|registration|sociedad|empresa|constitucion|registro|labuan)\b/;
const annualReturn = /\b(?:annual return|declaracion anual)\b/;
const nameReservation = /\b(?:name reservation|reserve (?:a |the )?(?:company )?name|name search|reserva (?:de |del )?nombre|reservar (?:el |un )?nombre)\b/;
const foreignRegistration = /\b(?:foreign labuan company|register(?:ing)? (?:an? )?(?:existing )?(?:foreign|overseas) company|foreign company registration|foreign company|sociedad extranjera|empresa extranjera)\b/;
const foreignOwnership = /\b(?:foreign[- ]owned|foreign shareholders|foreign owners|shareholders are foreign|accionistas extranjeros|propietarios extranjeros)\b/;
const capitalRequirement = /\b(?:paid[- ]up (?:share )?capital|share capital|minimum capital|capital requirement|capital social|capital desembolsado|capital minimo)\b/;
const feeWord = /\b(?:fees?|charges?|tarifas?|tasas?|aranceles?)\b/;
const unsupportedStatutory = /\b(?:marketing office|mainland office|licen[cs]e|licensed entity|penalty|fine|tax|taxes|audit fee|banking|oficina comercial|oficina de marketing|licencia|impuesto|multa)\b/;

function statutoryAnswer(q: string, spanish: boolean) {
  const [reservation, low, middle, high, annualFee, foreign] = statutoryRows.map(row => row[1]);
  const intro = spanish ? "Según el baremo legal P.U. (A) 241 (2026), vigente desde el 1 de julio de 2026:" : "Under statutory schedule P.U. (A) 241 (2026), in force from 1 July 2026:";
  const caveat = spanish ? "Estas son tasas oficiales de la sociedad, no precios del paquete profesional de PF EuroAsia. Confirme el importe aplicable con una empresa fiduciaria de Labuan autorizada." : "These are statutory company fees, not PF EuroAsia's professional package prices. Confirm the applicable fees with a licensed Labuan trust company.";
  const ordinaryFormation = spanish ? `Constitución: ${low} hasta RM50.000 de capital desembolsado, ${middle} por encima de RM50.000 hasta RM1 millón inclusive, o ${high} por encima de RM1 millón.` : `Incorporation: ${low} for paid-up capital up to RM50,000; ${middle} for over RM50,000 up to and including RM1 million; ${high} for over RM1 million.`;
  const foreignLine = spanish ? `Una sociedad extranjera ya existente que se registre como sociedad extranjera de Labuan paga ${foreign.split(" / ")[0].replace(" registration", "")} de registro y ${foreign.split(" / ")[1].replace(" annual", "")} anuales. No se aplica simplemente porque los socios de una nueva sociedad de Labuan sean extranjeros.` : `An existing overseas entity registered as a foreign Labuan company pays ${foreign}; this does not apply merely because a new ordinary Labuan company's shareholders are foreign.`;
  const annualLine = spanish ? `Tasa anual ordinaria de la sociedad de Labuan: ${annualFee}.` : `Ordinary Labuan company annual fee: ${annualFee}.`;
  const nameLine = spanish ? `Reserva estándar de nombre: ${reservation}.` : `Standard company-name reservation: ${reservation}.`;
  let lines: string[];
  if (annualReturn.test(q)) lines = [spanish ? "La presentación de la declaración anual no tiene tasa oficial (partida 19 del baremo)." : "Lodging the annual return carries no statutory fee (item 19 of the schedule).", annualLine];
  else if (foreignRegistration.test(q) && !foreignOwnership.test(q)) lines = [foreignLine];
  else if (nameReservation.test(q) && !formation.test(q) && !annual.test(q)) lines = [nameLine];
  else if (annual.test(q) && !formation.test(q) && !nameReservation.test(q)) lines = [annualLine, ...(foreignOwnership.test(q) ? [foreignLine] : [])];
  else if (formation.test(q) && !annual.test(q)) lines = [ordinaryFormation, ...(nameReservation.test(q) ? [nameLine] : [])];
  else lines = [nameLine, ordinaryFormation, annualLine, foreignLine];
  return `${intro}\n${lines.join("\n")}\n\n${caveat}`;
}

function packageAnswer(q: string, spanish: boolean) {
  const isRenewal = renewal.test(q);
  const isAnnual = annual.test(q) && (!fullPackage.test(q) || /\b(?:annual (?:fees?|costs?|administration|running)|yearly|administracion anual|costes? anuales)\b/.test(q));
  const isFormation = formation.test(q) && !visa.test(q) && !fullPackage.test(q);
  const isResidency = visa.test(q) && !formation.test(q) && !fullPackage.test(q);
  const id = isRenewal ? "renewal-cost" : isAnnual ? "annual-cost" : isFormation ? "formation-cost" : isResidency ? "residency-cost" : "full-package";
  const entry = labuanClientPricing.find(item => item.id === id)!;
  if (!spanish) return `${entry.answer}\n\nThese are PF EuroAsia's indicative client prices. Final scope and fees are confirmed in writing after assessment.`;
  const answers: Record<string,string> = {
    "renewal-cost": "PF EuroAsia confirmará por escrito el precio de renovación correspondiente a su caso. Todavía no hay una tarifa de renovación de dos años confirmada para clientes.",
    "annual-cost": "El presupuesto orientativo de PF EuroAsia para administración continua es desde aproximadamente US$4,050 al año. El importe depende de la actividad y los requisitos de cumplimiento, contabilidad, auditoría, licencia y sustancia. No es una tarifa anual fija que incluya todos los conceptos.",
    "formation-cost": "La parte de constitución de PF EuroAsia es de US$6,075 según el alcance publicado: reserva de nombre, constitución y registro LFSA, documentación, domicilio social, secretario residente del primer año y preparación del cumplimiento regulatorio.",
    "residency-cost": "La parte de visado y residencia de PF EuroAsia es de US$7,425 para el alcance publicado, con US$3,577.50 para el permiso principal, US$2,025 para tramitación y aprobación de inmigración, y US$1,822.50 para el dependiente/asociado.",
    "full-package": "El paquete orientativo de PF EuroAsia para Labuan es US$13,500: US$6,075 para la constitución de la sociedad y US$7,425 para el trabajo de visado y residencia. El alcance publicado contempla un solicitante principal y un dependiente/asociado. Los solicitantes adicionales, requisitos bancarios, asesoramiento fiscal y conceptos fuera del alcance se presupuestan por separado.",
  };
  return `${answers[id]} El alcance y el precio final se confirman por escrito tras la evaluación.`;
}

export function labuanPriceAnswer(question: string, previousQuestions: string[] = []) {
  const raw = visitorQuestion(question);
  const q = normalize(raw);
  // Non-Latin languages and other unsupported languages proceed to the multilingual advisor prompt.
  if (/[^\p{Script=Latin}\p{Number}\p{Punctuation}\p{Symbol}\p{Mark}\s]/u.test(raw)) return null;
  const spanish = /\b(?:cuanto|cuanta|cuesta|precio|coste|costo|tarifa|tasa|empresa|sociedad|renovacion|honorarios|constitucion|gobierno|oficial(?:es)?|residencia|visado)\b/.test(q) && /\b(?:que|cual|cuanto|cuesta|de la|de una|del|para|es|sin|con|las|los|mi|una|anual|oficiales|honorarios)\b/.test(q);
  const labuan = /\blabuan\b/.test(q) || /\blabuan\b/.test(previousQuestions.slice(-2).map(normalize).join(" "));
  if (!labuan || unrelatedTopic.test(q)) return null;
  if (confidential.test(q)) return {answer:spanish ? "PF EuroAsia puede explicar los precios públicos para clientes, pero no facilita costes internos, facturas de proveedores ni márgenes comerciales." : "PF EuroAsia can explain its public client pricing, but does not disclose internal costs, supplier invoices or commercial margins.",sources:[packageSource],mode:"pricing-clarification"};
  if (!pricePattern.test(q)) return null;
  // Capital is not a fee; only a genuine fee question should match the statutory bands.
  if (capitalRequirement.test(q) && !feeWord.test(q)) return null;
  if (/\b(?:income|salary|net profit|tax(?:es| rate)?|renta|salario|sueldo|impuestos?|beneficios netos)\b/.test(q) && !professional.test(q) && !government.test(q)) return null;
  const asksCommercial = professional.test(q);
  const official = explicitGovernment.test(q) || (government.test(q) && (!asksCommercial || excludesProfessional.test(q)));
  const commercial = asksCommercial && (!official || explicitProfessional.test(q)) && !(official && excludesProfessional.test(q));
  if (official && (unsupportedStatutory.test(q) || (visa.test(q) && !formation.test(q) && !annualReturn.test(q) && !nameReservation.test(q)) || (renewal.test(q) && !annual.test(q)))) return null;
  if (official && commercial) return {answer:`${statutoryAnswer(q,spanish)}\n\n${packageAnswer(q,spanish)}\n\n${spanish ? "Confirme por escrito qué conceptos están incluidos; no sume los importes automáticamente." : "Confirm which charges are included in the written scope; do not automatically add the two figures."}`,sources:[statutorySource,packageSource],mode:"pricing-comparison"};
  if (official) return {answer:statutoryAnswer(q,spanish),sources:[statutorySource],mode:"statutory-pricing"};
  if (commercial || (renewal.test(q) && visa.test(q))) return {answer:packageAnswer(q,spanish),sources:[packageSource],mode:"client-pricing"};
  if (!company.test(q) && !/\b(?:how much|cuanto|cuesta|price|cost|fee|tarifa|precio)\b/.test(q)) return null;
  return {answer:spanish ? "¿Se refiere a las tasas oficiales de una sociedad de Labuan o al precio del servicio profesional de PF EuroAsia? Son conceptos distintos." : "Do you mean the official Labuan company statutory fees, or PF EuroAsia's professional service pricing? They are separate.",sources:[statutorySource,packageSource],mode:"pricing-clarification"};
}
