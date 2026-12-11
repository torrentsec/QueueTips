import { ROLES } from '../src/content/roles';
import { extractKeywords, haystack, inCv, matchKeywords, vocabulary } from '../src/lib/keywords';
import type { CV } from '../src/types';

const OPS_AD = `Operations Analyst – Asia Supply Chain (Hybrid, Manchester)
We are a growing B2B distributor looking for an Operations Analyst to join our supply chain team.
You will manage supplier relationships across Asia, improve order lead times and build KPI reporting in Power BI and Excel.
Responsibilities: supplier management and contract negotiation; process improvement across the order-to-delivery cycle;
weekly KPI reporting for senior stakeholders; working with our SAP ERP system; customs and export documentation.
Requirements: 3+ years in supply chain or logistics; advanced Excel; experience with SAP; stakeholder management;
Lean or Six Sigma training is desirable. Korean or Japanese language skills are a plus. Supplier relationships are central to the role.`;

const BE_AD = `Senior Backend Engineer (Python/Go). You'll design REST APIs and microservices on AWS, using Kubernetes, Terraform and PostgreSQL.
We value test-driven development, CI/CD and observability. Experience with Kafka is desirable. You will mentor engineers and own services on-call.`;

const cv = (over: Partial<CV>): CV => ({ id: 'a', label: 'x', updatedAt: 0, profile: { fullName: '', headline: '', email: '', phone: '', location: '', linkedin: '', rightToWork: '', summary: '' },
  experience: [], education: [], skills: [], extras: { languages: '', certifications: '', interests: '', references: '' }, ...over });

let fail = 0;
const ok = (c: boolean, label: string, extra = '') => { if (!c) { fail++; console.log(`FAIL ${label} ${extra}`); } else console.log(`ok   ${label}`); };
const V = vocabulary(ROLES);
const ops = extractKeywords(OPS_AD, V).map((k) => k.term.toLowerCase());
console.log('ops terms:', ops.join(' | '));
for (const t of ['power bi', 'excel', 'sap', 'supplier management', 'negotiation', 'process improvement', 'stakeholder management', 'six sigma', 'lean', 'erp', 'b2b', 'supply chain'])
  ok(ops.includes(t), `ops extracts "${t}"`);
for (const t of ['hybrid', 'manchester', 'years', 'team', 'role', 'uk', 'we'])
  ok(!ops.includes(t), `ops ignores "${t}"`);
ok(ops.includes('supplier relationships'), 'repeated phrase as written', ops.join(','));
ok(extractKeywords(OPS_AD, V).some((k) => k.term === 'Operations Analyst'), 'job title kept with its case');
const be = extractKeywords(BE_AD, V).map((k) => k.term.toLowerCase());
console.log('be terms:', be.join(' | '));
for (const t of ['python', 'go', 'rest apis', 'microservices', 'aws', 'kubernetes', 'terraform', 'postgresql', 'test-driven development', 'ci/cd', 'observability', 'kafka', 'on-call'])
  ok(be.includes(t), `backend extracts "${t}"`);
ok(!be.includes('management'), 'no bare "management"');
ok(!be.includes('ci') && !be.includes('cd'), 'CI/CD not split into acronyms');
ok(!extractKeywords('You will go above and beyond. Go-getters welcome.', V).some((k) => k.term === 'Go'), 'the verb go is not Go');
// matching
const hay = haystack('Optimised the order process; built dashboards in Power-BI; used Postgres and K8s; stakeholders across Europe; analysed data');
ok(inCv('process optimization', hay) === false, 'no false match');
ok(inCv('Power BI', hay), 'Power-BI hyphen variant matches');
ok(inCv('PostgreSQL', hay), 'synonym postgres');
ok(inCv('Kubernetes', hay), 'synonym k8s');
ok(inCv('stakeholder management', hay), 'synonym stakeholders');
ok(inCv('analyzed data', hay), 'UK/US spelling folds');
const m = matchKeywords(OPS_AD, cv({ skills: ['Excel (advanced)', 'SAP (SD and MM modules)'], experience: [{ id: 'e', title: 'Operations Specialist', employer: '', employerNote: '', location: '', start: '', end: '',
  bullets: ['Renegotiated supplier contracts, saving c. £120k a year', 'Built KPI reporting for managers'] }] }), ROLES);
ok(m.find((k) => k.term.toLowerCase() === 'excel')?.found === true, 'CV skill "Excel (advanced)" matches Excel');
ok(m.find((k) => k.term.toLowerCase() === 'power bi')?.found === false, 'Power BI missing');
console.log(fail ? `${fail} failure(s)` : 'keyword matching: all pass');
process.exit(fail ? 1 : 0);
