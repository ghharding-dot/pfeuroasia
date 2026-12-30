import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
import ts from 'typescript';

// Exercise the actual helper and shared API without calling the live model or voice service.
function load(file, dependencies={}) {
  const code=ts.transpileModule(readFileSync(new URL('../'+file,import.meta.url),'utf8'),{compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2022}}).outputText;
  const exports={};
  new Function('require','exports',code)(name=>{
    assert.ok(Object.hasOwn(dependencies,name),`Unexpected dependency ${name}`);
    return dependencies[name];
  },exports);
  return exports;
}
const knowledge=load('app/services/labuan-company-residency/adviser/LabuanKnowledge.ts');
const guides=load('app/lib/searchGuides.ts');
const pricing=load('app/lib/labuanClientPricing.ts',{'../services/labuan-company-residency/adviser/LabuanKnowledge':knowledge,'./searchGuides':guides});
const guide=guides.searchGuides['labuan-company-setup-costs'];
for(const row of guide.comparison.rows) assert.ok(pricing.labuanStatutoryPricingText.includes(row[1]));
assert.ok(pricing.labuanStatutoryPricingText.includes(guide.sources[0].href));
const cases=[
  ['What is the official LFSA annual fee for a Labuan company?',[], 'statutory-pricing', /USD 1,000/, /4,050|13,500/],
  ['¿Cuál es la tarifa oficial anual de la LFSA para una sociedad de Labuan, sin servicios de PF EuroAsia?',[], 'statutory-pricing', /Tasa anual ordinaria.*USD 1,000/, /4,050|13,500/],
  ['Visitor interest: Residence & investment in Asia. Visitor question: ¿Cuánto cuesta la reserva de nombre de una empresa de Labuan?',[], 'statutory-pricing', /Reserva estándar de nombre: USD 30/, /13,500/],
  ['What is the Labuan company name reservation fee?',[], 'statutory-pricing', /reservation: USD 30/, /13,500/],
  ['What is the official Labuan incorporation fee for RM50,000 paid-up share capital?',[], 'statutory-pricing', /USD 300.*RM50,000.*USD 600.*RM1 million.*USD 1,500/, /13,500/],
  ['What is the fee for lodging a Labuan annual return?',[], 'statutory-pricing', /no statutory fee.*USD 1,000/s, /4,050|13,500/],
  ['What are the registration fees for an existing foreign company in Labuan?',[], 'statutory-pricing', /USD 2,500 registration \/ USD 2,500 annual.*shareholders are foreign/, /13,500/],
  ['What is the official annual fee for a foreign-owned Labuan company?',[], 'statutory-pricing', /Ordinary Labuan company annual fee: USD 1,000.*does not apply merely/s, /13,500/],
  ['And what is the official annual fee?', ['Where is Labuan?'], 'statutory-pricing', /USD 1,000/, /4,050|13,500/],
  ['What does PF EuroAsia charge for professional annual administration in Labuan?',[], 'client-pricing', /4,050/, /USD 1,000/],
  ['¿Cuánto cuesta la administración anual de PF EuroAsia para Labuan?',[], 'client-pricing', /4,050/, /USD 1,000/],
  ['What is the cost of the full PF EuroAsia Labuan package?',[], 'client-pricing', /13,500.*6,075.*7,425/s, /USD 1,000/],
  ['What is the PF EuroAsia Labuan company formation cost?',[], 'client-pricing', /6,075/, /13,500/],
  ['What is PF EuroAsia’s professional visa cost in Labuan?',[], 'client-pricing', /7,425/, /13,500/],
  ['How much is the Labuan company and residency package?',[], 'client-pricing', /13,500/, /USD 1,000/],
  ['What does the Labuan work permit renewal cost?',[], 'client-pricing', /not yet published a confirmed two-year renewal fee/, /13,500/],
  ['What is the official annual Labuan fee and your professional annual administration cost?',[], 'pricing-comparison', /USD 1,000.*4,050.*do not automatically add/s, /13,500/],
  ['How much does a Labuan company cost?',[], 'pricing-clarification', /statutory fees.*professional service pricing/, /13,500/],
  ['What is your margin on a Labuan company?',[], 'pricing-clarification', /does not disclose internal costs/, /13,500/],
  ['How much paid-up share capital does a Labuan company need?',[], null],
  ['How much is a flight there?', ['Where is Labuan?'], null],
  ['What is the official company registration fee in Spain?', ['Where is Labuan?'], null],
  ['What is the official annual administration fee for a Labuan company?',[], 'statutory-pricing', /USD 1,000/, /4,050|13,500/],
  ['How much is a Labuan hotel?',[], null],
  ['What are Labuan renewal requirements?',[], null],
  ['What is the official government fee to renew a Labuan work permit?',[], null],
  ['How much tax does a Labuan company pay?',[], null],
  ['Labuan 公司的官方年费是多少？',[], null],
  ['Labuan تكلفة الرسوم الحكومية السنوية',[], null],
  ['How much is a flight to Labuan and what is the company setup fee?',[], null],
];
for(const [q,history,mode,include,exclude] of cases) {
  const result=pricing.labuanPriceAnswer(q,history);
  if(mode===null) {assert.equal(result,null,q);continue;}
  assert.equal(result?.mode,mode,q);
  assert.match(result.answer,include,q);
  if(exclude) assert.doesNotMatch(result.answer,exclude,q);
  if(mode==='statutory-pricing') assert.equal(result.sources[0].url,'/guides/labuan-company-setup-costs');
}
let retrieved=0, instructions='';
const route=load('app/api/concierge/route.ts',{
  'node:crypto':{createHash},'next/server':{NextResponse:{json:(body,init={})=>({status:init.status||200,body})}},
  '../../lib/labuanClientPricing':pricing,
  '../../lib/conciergeKnowledge':{retrieveConciergeKnowledge:async()=>{retrieved++;return {pages:[],registry:[],malaysiaContext:''};}},
  'ai':{gateway:()=>null,ToolLoopAgent:class{constructor(args){instructions=args.instructions;}async generate(){return {text:'mocked normal advisor answer'};}},tool:x=>x,jsonSchema:x=>x,stepCountIs:x=>x},
});
const invoke=(question,history=[])=>route.POST({headers:new Headers(),nextUrl:{origin:'https://www.pfeuroasia.com'},json:async()=>({question,history:history.map(text=>({role:'user',text}))})});
const english=await invoke('Visitor interest: Residence & investment in Asia. Visitor question: What is the official annual Labuan company fee?');
assert.equal(english.status,200);assert.equal(english.body.mode,'statutory-pricing');assert.match(english.body.answer,/USD 1,000/);assert.equal(retrieved,0);
const voiceQuestion=await invoke('¿Cuál es la tarifa oficial anual de la LFSA para una sociedad de Labuan?');
assert.equal(voiceQuestion.body.mode,'statutory-pricing');assert.match(voiceQuestion.body.answer,/USD 1,000/);assert.equal(retrieved,0);
const followup=await invoke('How much is a flight there?', ['Where is Labuan?']);
assert.equal(followup.body.mode,'ai');assert.equal(retrieved,1);
assert.match(instructions,/CURRENT PUBLIC STATUTORY COMPANY FEE SCHEDULE/);
assert.match(instructions,/Do not treat questions about paid-up capital, income, flights/);
assert.match(instructions,/USD 1,000/);assert.match(instructions,/13,500/);
console.log(`Passed ${cases.length} pricing intent cases and 3 shared API tests.`);
