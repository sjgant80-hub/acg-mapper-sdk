// acg-mapper SDK · sovereign single-file library · MIT · AI-Native Solutions
// Extracted from acg-mapper/index.html · 31681 bytes of source logic
// Public-safe: no primes/glyphs/dyad references

'use strict';
// ═══════════════════════════════════════════
// ACG Mapper · workflow → consultant cost → guild rung
// forked from FallMap (prime 241) · co-branded with the AI Craftspeople Guild
// prime 503 · MIT
// ═══════════════════════════════════════════
const VERSION = '1.0.0';
const PRIME = 503;
const STORE = 'acg-mapper-state';
let state = {
  saved: [],
  settings: {
    consultantRate: 'mid',
    anthropicKey: '', openaiKey: '', geminiKey: '', openrouterKey: '',
  },
  meta: { created: Date.now(), version: VERSION },
};
async function saveState() { try { localStorage.setItem(STORE, JSON.stringify(state)); } catch (e) {} }
async function loadState() { try { const raw = localStorage.getItem(STORE); if (raw) state = Object.assign(state, JSON.parse(raw)); } catch (e) {} }
function toast(msg) {
  t.textContent = msg;
  t.classList.add('show');
  clearTimeout(t._to);
  t._to = setTimeout(() => t.classList.remove('show'), 1800);
}
function escHTML(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])); }
const money = n => '£' + Math.round(+n || 0).toLocaleString('en-GB');
// ═══ PRESETS ═══
const PRESETS = [
  'We get enquiries by email, qualify the lead, book a discovery call, send a proposal, follow up, close the deal, onboard the client, deliver the work in phases, invoice on milestones, chase late payment, and gather a testimonial.',
  'Marketing drives traffic, leads sign up via a form, we send an email sequence, qualify them with a survey, book a demo, send a quote, close the deal, onboard them through a setup wizard, deliver the SaaS, support tickets come in, invoice monthly.',
  'Customer calls or messages, I quote the job, agree the date, buy materials, do the work, take photos, send the invoice, chase payment, file the receipt for tax, log the mileage.',
  'Client enquiry by phone or email, conflict check, initial consultation, send engagement letter, file open, research, draft, review, court appearance, send the bill, file closed.',
  'Lead comes in via Instagram, free trial sign-up, intake form, first session booked, onboarding call, fitness assessment, programme assignment, weekly check-ins, monthly billing, renewals or cancellations.',
];
function usePreset(i) {
  toast('preset loaded');
}
// ═══ WORKFLOW PARSER (inherited from FallMap engine, unchanged) ═══
const STEP_TYPES = {
  intake:    { verbs: /\b(receive|get|capture|sign[- ]?up|enquir|inbound|incoming|lead|contact|form|messag)/i },
  qualify:   { verbs: /\b(qualif|score|filter|screen|assess|vet|check|conflict)/i },
  schedule:  { verbs: /\b(book|schedule|call|meet|discover|demo|consult|appoint)/i },
  quote:     { verbs: /\b(quote|proposal|estimat|price|propos|engagement)/i },
  follow:    { verbs: /\b(follow.?up|nurture|sequence|email|chase|reminder|drip)/i },
  close:     { verbs: /\b(close|win|sign|agree|contract|deal|convert)/i },
  onboard:   { verbs: /\b(onboard|setup|kick.?off|wizard|welcome|intake.form|initial)/i },
  deliver:   { verbs: /\b(deliver|build|execut|complet|do the|provide|service|programme|session|appearance|draft|research)/i },
  invoice:   { verbs: /\b(invoice|bill|charge|collect|payment.request|milestone|monthly)/i },
  pay_chase: { verbs: /\b(chase|overdue|late.payment|remind.payment|collect.payment)/i },
  support:   { verbs: /\b(support|ticket|help|issue|complaint|service)/i },
  marketing: { verbs: /\b(marketing|advertise|content|traffic|seo|ads|instagram|linkedin|social)/i },
  inventory: { verbs: /\b(materials|stock|supplies|inventory|purchase.materials|buy)/i },
  logistics: { verbs: /\b(mileage|travel|drive|journey|expenses|receipt|photo)/i },
  feedback:  { verbs: /\b(testimonial|review|feedback|nps|case.study|gather)/i },
  renew:     { verbs: /\b(renew|cancel|churn|upgrade|downgrade)/i },
};
function classify(stepText) {
  for (const [key, def] of Object.entries(STEP_TYPES)) {
    if (def.verbs.test(stepText)) return key;
  }
  return 'deliver';
}
function parseWorkflow(text) {
  const t = String(text || '').replace(/[.;]\s+/g, '|').replace(/\bthen\b/gi, '|').replace(/\b(and then|then we|we then)\b/gi, '|');
  const chunks = t.split(/[,|]\s+/).map(s => s.trim()).filter(s => s.length > 4);
  return chunks.slice(0, 12).map((s, i) => ({
    id: i + 1,
    action: s.replace(/^(we |the |a )/i, '').replace(/[.!?]$/, '').slice(0, 80),
    type: classify(s),
  }));
}
// ═══ SAAS DB (built-in · T0) ═══
const SAAS_DB = {
  intake:    [{ name: 'HubSpot CRM Starter', mo: 45, fail: 'leads lost in Zapier silence' }],
  qualify:   [{ name: 'HubSpot Pro (lead scoring)', mo: 90, fail: 'scoring model needs constant tuning' }],
  schedule:  [{ name: 'Calendly Premium', mo: 16, fail: 'embed breaks on mobile · branded for them' }],
  quote:     [{ name: 'PandaDoc', mo: 35, fail: 'template locked · PDF-only export' }],
  follow:    [{ name: 'Mailchimp Essentials', mo: 13, fail: 'deliverability dips · gmail tab' }],
  close:     [{ name: 'DocuSign', mo: 25, fail: 'another login for the client' }],
  onboard:   [{ name: 'Notion + Tally form', mo: 23, fail: 'two tools · no native flow' }],
  deliver:   [{ name: 'Asana Premium', mo: 11, fail: 'work tracked outside the deliverable' }],
  invoice:   [{ name: 'Xero Standard', mo: 36, fail: 'another data silo · MTD compliance gates premium' }],
  pay_chase: [{ name: 'Chaser', mo: 75, fail: 'looks templated · clients ignore' }],
  support:   [{ name: 'Intercom Essential', mo: 74, fail: 'per-seat scaling · price doubles at year 2' }],
  marketing: [{ name: 'Buffer + Canva Pro', mo: 30, fail: 'two more logins to forget' }],
  inventory: [{ name: 'Cin7 Core Standard', mo: 199, fail: 'enterprise-priced for SMEs' }],
  logistics: [{ name: 'TripLog Premium', mo: 6, fail: 'limited integrations · vendor lock' }],
  feedback:  [{ name: 'Typeform Plus', mo: 50, fail: 'submission limits · upsells per quota' }],
  renew:     [{ name: 'ChartMogul Start', mo: 100, fail: 'overkill for sub-100 customer counts' }],
};
const CONSULTANT_RATES = {
  low:     { discovery: 1500, mapping: 2000, implementation: 5000, training: 1500, retainer: 800 },
  mid:     { discovery: 3000, mapping: 4000, implementation: 10000, training: 3000, retainer: 2000 },
  high:    { discovery: 5000, mapping: 6000, implementation: 18000, training: 5000, retainer: 3500 },
  luxury:  { discovery: 10000, mapping: 12000, implementation: 35000, training: 8000, retainer: 7500 },
};
function pickSaas(type) { const list = SAAS_DB[type] || SAAS_DB.deliver; return list[0]; }
function consultantTotal(steps, rateTier) {
  const r = CONSULTANT_RATES[rateTier] || CONSULTANT_RATES.mid;
  const oneOff = r.discovery + r.mapping + r.implementation + r.training;
  const monthlySaas = steps.reduce((s, st) => { const saas = pickSaas(st.type); return s + (saas ? saas.mo : 0); }, 0);
  return {
    oneOff, monthlySaas,
    yearlySaas: monthlySaas * 12,
    retainerMonthly: r.retainer,
    retainerYearly: r.retainer * 12,
    year1: oneOff + (monthlySaas * 12) + (r.retainer * 12),
    yearN: (monthlySaas * 12) + (r.retainer * 12),
    breakdown: r,
  };
}
// ═══ SOVEREIGN MAPPING ═══
const SOVEREIGN_DB = {
  intake:    { tool: 'FallForce', url: 'https://sjgant80-hub.github.io/fallforce', why: 'intake agent captures enquiry · on-device' },
  qualify:   { tool: 'FallForce', url: 'https://sjgant80-hub.github.io/fallforce', why: 'bloom routing scores lead automatically' },
  schedule:  { tool: 'FallSlot', url: 'https://sjgant80-hub.github.io/fallslot', why: 'calendar link · iCal export · no third-party booking page' },
  quote:     { tool: 'FallForce', url: 'https://sjgant80-hub.github.io/fallforce', why: 'quote agent drafts · print-to-PDF · no template lock' },
  follow:    { tool: 'FallReach', url: 'https://sjgant80-hub.github.io/fallreach', why: 'sequence agent · timed reminders on your device' },
  close:     { tool: 'FallForce', url: 'https://sjgant80-hub.github.io/fallforce', why: 'engagement letter agent · plain markdown export' },
  onboard:   { tool: 'GymOS · FallForce', url: 'https://sjgant80-hub.github.io/gymos', why: 'onboarding flow with phase gates · on-device' },
  deliver:   { tool: 'FallForce + Forge output', url: 'https://sjgant80-hub.github.io/fallforce', why: 'domain-specific agents · sovereign HTML' },
  invoice:   { tool: 'FallAccount Trades', url: 'https://sjgant80-hub.github.io/fallaccount-trades', why: 'invoice agent · tracks paid/unpaid · MTD ready' },
  pay_chase: { tool: 'FallAccount Trades', url: 'https://sjgant80-hub.github.io/fallaccount-trades', why: 'overdue insights auto-detect · no third tool to chase' },
  support:   { tool: 'FallForce', url: 'https://sjgant80-hub.github.io/fallforce', why: 'support tickets as records · same single file' },
  marketing: { tool: 'FallGravity', url: 'https://sjgant80-hub.github.io/fallgravity', why: 'LinkedIn algo strategy · post scorer · 90-min boost window' },
  inventory: { tool: 'Forge custom', url: 'https://sjgant80-hub.github.io/forge-prime', why: 'forge a domain-specific inventory agent · one HTML' },
  logistics: { tool: 'FallAccount Trades', url: 'https://sjgant80-hub.github.io/fallaccount-trades', why: 'mileage logger · HMRC auto-calc · 45p/25p built-in' },
  feedback:  { tool: 'FallList', url: 'https://sjgant80-hub.github.io/falllist', why: 'testimonial collection · stays on your device' },
  renew:     { tool: 'FallForce', url: 'https://sjgant80-hub.github.io/fallforce', why: 'renewal calendar agent · alerts on your device' },
};
function pickSovereign(type) { return SOVEREIGN_DB[type] || SOVEREIGN_DB.deliver; }
// ═══ CASCADE (sovereign T0/T1/T2/T3) ═══
const Cascade = {
  async detectTier() {
    if (await Cascade._probeLocal()) return 'T2';
    const s = state.settings;
    if (s.anthropicKey || s.openaiKey || s.geminiKey || s.openrouterKey) return 'T3';
    return 'T0';
  },
  async _probeLocal() {
    if (Cascade._localProbed !== undefined) return Cascade._localProbed;
    try {
      const r = await Promise.race([
        fetch('http://127.0.0.1:11434/api/tags').then(r => r.ok),
        new Promise(res => setTimeout(() => res(false), 400)),
      ]);
      Cascade._localProbed = !!r;
    } catch (e) { Cascade._localProbed = false; }
    return Cascade._localProbed;
  },
  async generate(prompt) {
    const s = state.settings;
    if (s.anthropicKey) try {
      const r = await fetch('https://api.anthropic.com/v1/messages', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'x-api-key': s.anthropicKey, 'anthropic-version': '2023-06-01', 'anthropic-dangerous-direct-browser-access': 'true' },
        body: JSON.stringify({ model: 'claude-haiku-4-5', max_tokens: 1200, messages: [{ role: 'user', content: prompt }] })
      });
      const d = await r.json();
      return { tier: 'T3·Claude', text: d?.content?.[0]?.text || '' };
    } catch (e) {}
    if (s.geminiKey) try {
      const r = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${s.geminiKey}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ contents: [{ parts: [{ text: prompt }] }] })
      });
      const d = await r.json();
      return { tier: 'T3·Gemini', text: d?.candidates?.[0]?.content?.parts?.[0]?.text || '' };
    } catch (e) {}
    if (s.openaiKey) try {
      const r = await fetch('https://api.openai.com/v1/chat/completions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Authorization': 'Bearer ' + s.openaiKey },
        body: JSON.stringify({ model: 'gpt-4o-mini', messages: [{ role: 'user', content: prompt }] })
      });
      const d = await r.json();
      return { tier: 'T3·GPT', text: d?.choices?.[0]?.message?.content || '' };
    } catch (e) {}
    if (s.openrouterKey) try {
      const r = await fetch('https://openrouter.ai/api/v1/chat/completions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Authorization': 'Bearer ' + s.openrouterKey, 'HTTP-Referer': location.origin },
        body: JSON.stringify({ model: 'anthropic/claude-haiku-4-5', messages: [{ role: 'user', content: prompt }] })
      });
      const d = await r.json();
      return { tier: 'T3·OpenRouter', text: d?.choices?.[0]?.message?.content || '' };
    } catch (e) {}
    if (await Cascade._probeLocal()) try {
      const r = await fetch('http://127.0.0.1:11434/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ model: 'llama3.2', prompt, stream: false })
      });
      const d = await r.json();
      return { tier: 'T2·local', text: d?.response || '' };
    } catch (e) {}
    return { tier: 'T0', text: null };
  },
};
// ═══════════════════════════════════════════
// THE GUILD LADDER — the diff vs FallMap
// ═══════════════════════════════════════════
// Maps workflow signal → which ACG ladder rung fits the user's build stage.
// Source: aicraftspeopleguild.github.io/acg-services.html "The Ladder"
const LADDER = [
  {
    id: 'consult',
    num: '0',
    name: 'Pre-build consult',
    desc: 'Not sure yet whether you have a problem. A short structured conversation before you commit to building anything.',
    url: 'https://aicraftspeopleguild.github.io/acg-services.html',
    signal: 'small'
  },
  {
    id: 'prelaunch',
    num: '1',
    name: 'Pre-launch code audit',
    desc: 'You\'re shipping AI-assisted code into production. Independent scrutiny against the audit checklist before real users hit it.',
    url: 'https://aicraftspeopleguild.github.io/acg-services.html',
    signal: 'shipping'
  },
  {
    id: 'reaudit',
    num: '2',
    name: 'Post-sprint re-audit',
    desc: 'You\'ve already shipped. The codebase has drifted under heavy AI-assisted iteration. Catch the compounding before it costs more.',
    url: 'https://aicraftspeopleguild.github.io/acg-services.html',
    signal: 'iterating'
  },
  {
    id: 'agents',
    num: '3',
    name: 'Agent-system audit',
    desc: 'You\'re running autonomous agents in production. Agent-specific risks: prompt injection, tool over-permissioning, runaway autonomy.',
    url: 'https://aicraftspeopleguild.github.io/acg-services.html',
    signal: 'agents'
  }
];
function assessLadderPosition(steps) {
  // signals → rung weight
  const w = { consult: 1, prelaunch: 1, reaudit: 1, agents: 1 };
  const stepCount = steps.length;
  // more steps → more software surface → higher rung
  if (stepCount >= 8) w.prelaunch += 2;
  if (stepCount >= 10) w.reaudit += 1;
  // regulated / high-stakes types lift the agent rung
  const types = new Set(steps.map(s => s.type));
  if (types.has('invoice') || types.has('pay_chase')) w.agents += 2; // money flow
  if (types.has('quote') || types.has('close')) w.agents += 1;       // contractual
  if (types.has('support')) w.reaudit += 1;                          // ongoing iteration shape
  if (types.has('marketing')) w.prelaunch += 1;
  if (types.has('intake') && types.has('qualify') && types.has('schedule')) w.agents += 1; // autonomous pipeline
  // tiny workflow → consult is the right entry
  if (stepCount <= 4) w.consult += 3;
  // pick the heaviest
  const order = ['consult','prelaunch','reaudit','agents'];
  let best = order[0], bestW = -1;
  for (const id of order) { if (w[id] > bestW) { best = id; bestW = w[id]; } }
  return best;
}
function renderLadder(recommendedId) {
  const html = LADDER.map(rung => {
    const isRec = rung.id === recommendedId;
    return `<a class="rung ${isRec ? 'recommended' : ''}" href="${rung.url}" target="_blank">
      <div class="num">${rung.num}</div>
      <div class="body">
        <div class="name">${escHTML(rung.name)}</div>
        <div class="desc">${escHTML(rung.desc)}</div>
      </div>
      <div class="pill">${isRec ? 'matched to you' : 'rung ' + rung.num}</div>
    </a>`;
  }).join('');
}
// ═══════════════════════════════════════════
// MAP IT · main flow
// ═══════════════════════════════════════════
let currentMap = null;
async function mapWorkflow() {
  if (!text) { toast('paste a workflow first'); return; }
  toast('mapping…');
  let steps = parseWorkflow(text);
  const tier = await Cascade.detectTier();
  badge.textContent = tier === 'T0' ? 'T0 · built-in rules' : tier;
  badge.classList.toggle('t3', tier !== 'T0');
  if (tier !== 'T0') {
    try {
      const prompt = `Parse this business workflow into discrete sequential steps. Each step gets ONE classification from this list:
intake · qualify · schedule · quote · follow · close · onboard · deliver · invoice · pay_chase · support · marketing · inventory · logistics · feedback · renew
Workflow:
${text}
Reply ONLY as JSON array, max 12 steps:
[{"id":1,"action":"short action label","type":"intake"},...]`;
      const r = await Cascade.generate(prompt);
      if (r.text) {
        const json = r.text.match(/\[[\s\S]*\]/)?.[0];
        if (json) {
          const arr = JSON.parse(json);
          if (Array.isArray(arr) && arr.length) steps = arr.slice(0, 12);
        }
      }
    } catch (e) {}
  }
  if (!steps.length) { toast("couldn't parse · try more detail"); return; }
  currentMap = { steps, ts: Date.now(), text };
  renderComparison(steps);
  // Guild diff: surface the ladder rung that fits
  const recommended = assessLadderPosition(steps);
  renderLadder(recommended);
  currentMap.recommended = recommended;
}
function renderComparison(steps) {
  const consultantHTML = steps.map((s, i) => {
    const saas = pickSaas(s.type);
    const lastIdx = i === steps.length - 1;
    return `<div class="step">
      <div class="step-num">${i + 1}</div>
      <div class="action">${escHTML(s.action)}</div>
      <div class="tool">→ ${escHTML(saas.name)}</div>
      <div class="cost">${saas.mo ? `<span class="price">£${saas.mo}/mo</span>` : 'included above'}</div>
      ${saas.fail ? `<div class="fail">⚠ ${escHTML(saas.fail)}</div>` : ''}
    </div>${lastIdx ? '' : '<div class="flow-arrow">↓</div>'}`;
  }).join('');
  const sovereignHTML = steps.map((s, i) => {
    const sov = pickSovereign(s.type);
    const lastIdx = i === steps.length - 1;
    return `<div class="step">
      <div class="step-num">${i + 1}</div>
      <div class="action">${escHTML(s.action)}</div>
      <div class="tool">→ ${escHTML(sov.tool)}</div>
      <div class="cost"><span class="price">£0/mo</span> · ${escHTML(sov.why)}</div>
    </div>${lastIdx ? '' : '<div class="flow-arrow">↓</div>'}`;
  }).join('');
  const c = consultantTotal(steps, state.settings.consultantRate);
    <div class="row"><span class="lbl">One-off (discovery + map + impl + training)</span><span class="val">${money(c.oneOff)}</span></div>
    <div class="row"><span class="lbl">SaaS · ${money(c.monthlySaas)}/mo × 12</span><span class="val">${money(c.yearlySaas)}</span></div>
    <div class="row"><span class="lbl">Retainer · ${money(c.retainerMonthly)}/mo × 12</span><span class="val">${money(c.retainerYearly)}</span></div>
    <div class="row grand"><span>Year 1 total</span><span>${money(c.year1)}</span></div>
    <div class="row" style="margin-top:6px"><span class="lbl">Year 2+ ongoing</span><span class="val">${money(c.yearN)}/yr</span></div>
  `;
  const uniqueTools = new Set(steps.map(s => pickSaas(s.type).name)).size;
  const uniqueSovereign = new Set(steps.map(s => pickSovereign(s.type).tool)).size;
    <div class="row"><span class="lbl">Tools needed (sovereign)</span><span class="val">${uniqueSovereign} HTML file${uniqueSovereign === 1 ? '' : 's'}</span></div>
    <div class="row"><span class="lbl">Monthly cost</span><span class="val">£0</span></div>
    <div class="row"><span class="lbl">DIY or branded (once)</span><span class="val">£0 – £5,000</span></div>
    <div class="row grand"><span>Year 1 maximum</span><span>${money(5000)}</span></div>
    <div class="row" style="margin-top:6px"><span class="lbl">Year 2+ ongoing</span><span class="val">£0</span></div>
  `;
  renderBill(steps, c, uniqueTools, uniqueSovereign);
}
function renderBill(steps, c, uniqueTools, uniqueSovereign) {
  const r = c.breakdown;
  const saasLines = steps.map(s => {
    const saas = pickSaas(s.type);
    if (!saas.mo) return null;
    return `<div class="bill-row"><span class="lbl">${escHTML(saas.name)} · £${saas.mo}/mo × 12</span><span class="val">${money(saas.mo * 12)}</span></div>`;
  }).filter(Boolean).join('');
    <h3 style="color:var(--red);margin-bottom:10px">Consulting bill (year 1)</h3>
    <div class="bill-row"><span class="lbl">Discovery workshop</span><span class="val">${money(r.discovery)}</span></div>
    <div class="bill-row"><span class="lbl">Workflow mapping</span><span class="val">${money(r.mapping)}</span></div>
    <div class="bill-row"><span class="lbl">Implementation</span><span class="val">${money(r.implementation)}</span></div>
    <div class="bill-row"><span class="lbl">Training</span><span class="val">${money(r.training)}</span></div>
    <div class="bill-row"><span class="lbl">Consultant total (one-off)</span><span class="val">${money(c.oneOff)}</span></div>
    <div style="height:8px"></div>
    ${saasLines}
    <div class="bill-row"><span class="lbl">SaaS total year 1 (${steps.length} tools)</span><span class="val">${money(c.yearlySaas)}</span></div>
    <div style="height:8px"></div>
    <div class="bill-row"><span class="lbl">Retainer · ${money(r.retainer)}/mo × 12</span><span class="val">${money(c.retainerYearly)}</span></div>
    <div class="bill-row total"><span class="lbl">Year 1 total</span><span class="val">${money(c.year1)}</span></div>
    <div class="bill-row"><span class="lbl">Year 2+ ongoing</span><span class="val">${money(c.yearN)}/yr</span></div>
    <h3 style="color:var(--green);margin:18px 0 10px">Sovereign alternative</h3>
    <div class="bill-row"><span class="lbl">${uniqueSovereign} sovereign tool${uniqueSovereign === 1 ? '' : 's'} · all MIT</span><span class="val">£0</span></div>
    <div class="bill-row"><span class="lbl">DIY or branded fork (once)</span><span class="val">£0 – £5,000</span></div>
    <div class="bill-row"><span class="lbl">Monthly</span><span class="val">£0</span></div>
    <div class="bill-row total"><span class="lbl">Year 1 maximum</span><span class="val">£5,000</span></div>
    <div class="bill-row"><span class="lbl">Year 2+ ongoing</span><span class="val">£0</span></div>
    <div class="detail-line">
      Consultant route locks you to <b style="color:var(--red)">${uniqueTools}</b> platforms · ${uniqueTools} logins · ${uniqueTools} data silos. Sovereign route: <b style="color:var(--green)">${uniqueSovereign}</b> file${uniqueSovereign === 1 ? '' : 's'}, your data, your device, indefinitely.
    </div>
  `;
  const savings = c.year1 - 5000;
}
// ═══ EXPORT / SHARE ═══
function exportReport() {
  if (!currentMap) return;
  const c = consultantTotal(currentMap.steps, state.settings.consultantRate);
  const rec = LADDER.find(r => r.id === currentMap.recommended);
  const lines = [
    `ACG Mapper Report · ${new Date().toISOString().slice(0,10)}`,
    '═══════════════════════════════════════',
    '',
    'YOUR WORKFLOW:',
    currentMap.text,
    '',
    'PARSED STEPS:',
    ...currentMap.steps.map((s, i) => `${i + 1}. ${s.action}  [${s.type}]`),
    '',
    'WHAT A £20K CONSULTANT BUILDS YOU:',
    ...currentMap.steps.map((s, i) => {
      const saas = pickSaas(s.type);
      return `${i + 1}. ${s.action} → ${saas.name} · £${saas.mo}/mo · ⚠ ${saas.fail || ''}`;
    }),
    '',
    `Consultant one-off: ${money(c.oneOff)}`,
    `SaaS year 1: ${money(c.yearlySaas)}`,
    `Retainer year 1: ${money(c.retainerYearly)}`,
    `YEAR 1 TOTAL: ${money(c.year1)}`,
    `YEAR 2+: ${money(c.yearN)}/yr`,
    '',
    'SOVEREIGN ALTERNATIVE:',
    ...currentMap.steps.map((s, i) => {
      const sov = pickSovereign(s.type);
      return `${i + 1}. ${s.action} → ${sov.tool} · ${sov.why}`;
    }),
    '',
    `Sovereign one-time max: £5,000 (brand + config · optional)`,
    `Sovereign ongoing: £0`,
    '',
    `YOU COULD SAVE ${money(c.year1 - 5000)} IN YEAR ONE`,
    `THEN ${money(c.yearN)}/YEAR ONGOING`,
    '',
    '─── GUILD DIAGNOSTIC ───',
    '',
    `Recommended rung: ${rec ? rec.name : '—'}`,
    `${rec ? rec.desc : ''}`,
    `Service page: ${rec ? rec.url : ''}`,
    '',
    'The cheap route still ships AI-built code.',
    'Trust needs proof, and proof has to be checked.',
    '',
    'Generated by ACG Mapper · sjgant80-hub.github.io/acg-mapper',
    'An AI Craftspeople Guild diagnostic · prime 503 · ⚒',
  ].join('\n');
  const blob = new Blob([lines], { type: 'text/plain' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = `acg-mapper-report-${new Date().toISOString().slice(0,10)}.txt`;
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  toast('report downloaded');
}
function shareSummary() {
  if (!currentMap) return;
  const c = consultantTotal(currentMap.steps, state.settings.consultantRate);
  const rec = LADDER.find(r => r.id === currentMap.recommended);
  const text = `Just ran my workflow through the ACG Mapper.
A consultant would build it with ${currentMap.steps.length} SaaS subscriptions across ${new Set(currentMap.steps.map(s => pickSaas(s.type).name)).size} platforms.
Year 1: ${money(c.year1)} · Year 2+: ${money(c.yearN)}/yr.
Sovereign alternative: ${new Set(currentMap.steps.map(s => pickSovereign(s.type).tool)).size} HTML files, £0/month, data on my device.
Savings: ${money(c.year1 - 5000)} year one.
Then the Guild diagnostic landed me on: ${rec ? rec.name : 'a rung'}. Independent audit before I ship.
Try it: sjgant80-hub.github.io/acg-mapper · an @AICraftspeopleGuild diagnostic.
#aiaudit #sovereigntools #aicraftspeopleguild`;
  navigator.clipboard.writeText(text).then(() => toast('share text copied'));
}
// ═══ MODAL & SETTINGS ═══
function showModal(title, body) {
}
  showModal('Settings', `
    <div class="field">
      <label>consultant rate tier (for cost calc)</label>
      <select id="stRate">
        <option value="low" ${state.settings.consultantRate==='low'?'selected':''}>Low · indie / starter (one-off £10k, £800/mo retainer)</option>
        <option value="mid" ${state.settings.consultantRate==='mid'?'selected':''}>Mid · established firm (one-off £20k, £2k/mo retainer)</option>
        <option value="high" ${state.settings.consultantRate==='high'?'selected':''}>High · digital agency (one-off £34k, £3.5k/mo retainer)</option>
        <option value="luxury" ${state.settings.consultantRate==='luxury'?'selected':''}>Luxury · Big 4 / boutique (one-off £65k, £7.5k/mo retainer)</option>
      </select>
    </div>
    <h3 style="margin:18px 0 8px">AI keys · sharpen the parser</h3>
    <p style="color:var(--ink-soft);font-size:12px;margin-bottom:8px">Any one of these unlocks T3 parsing. <a href="https://aistudio.google.com/apikey" target="_blank">Gemini is free</a>. Stays on this device.</p>
    <div class="field"><label>Anthropic · Claude</label><input id="stAnthropic" type="password" value="${escHTML(state.settings.anthropicKey)}"></div>
    <div class="field"><label>OpenAI · GPT</label><input id="stOpenAI" type="password" value="${escHTML(state.settings.openaiKey)}"></div>
    <div class="field"><label>Gemini · free</label><input id="stGemini" type="password" value="${escHTML(state.settings.geminiKey)}"></div>
    <div class="field"><label>OpenRouter</label><input id="stOpenRouter" type="password" value="${escHTML(state.settings.openrouterKey)}"></div>
    <div style="margin-top:20px;text-align:center;color:var(--ink-soft);font-size:11px;font-family:'Courier Prime',monospace;letter-spacing:0.08em">
      ACG Mapper · v${VERSION} · prime ${PRIME}<br>
      A Guild diagnostic · forked from FallMap
    </div>
    <div style="margin-top:14px"><button class="btn" onclick="saveSettings()">save</button></div>
  `);
});
async function saveSettings() {
  Cascade._localProbed = undefined;
  await saveState();
  await updateTierBadge();
  closeModal();
  toast('saved');
  if (currentMap) renderComparison(currentMap.steps);
}
async function updateTierBadge() {
  const tier = await Cascade.detectTier();
}
// ═══ KONOMI · sovereign tier ═══
// ═══ FALLMESH ═══
try {
  const sig = new BroadcastChannel('fall-signal');
  sig.postMessage({ source: 'acg-mapper', type: 'hello', prime: PRIME, version: VERSION, ts: Date.now() });
  sig.addEventListener('message', e => {
    const m = e.data;
    if (m && m.type === 'ping') sig.postMessage({ source: 'acg-mapper', type: 'pong', prime: PRIME });
  });
} catch (e) {}
// ═══ postMessage API ═══
  const m = e.data;
  if (!m || m.target !== 'acg-mapper' || !m.action) return;
  let resp = null;
  if (m.action === 'ping') resp = { ok: true, prime: PRIME, version: VERSION };
  else if (m.action === 'map' && m.workflow) {
    const steps = parseWorkflow(m.workflow);
    const c = consultantTotal(steps, m.rate || state.settings.consultantRate);
    const rec = assessLadderPosition(steps);
    resp = { steps, consultant: c, savings: c.year1 - 5000, recommendedRung: rec };
  }
  e.source?.postMessage({ target: m.source || '*', responseTo: m.action, data: resp }, '*');
});
// ═══ BOOT ═══
(async function init() {
  await loadState();
  await updateTierBadge();
})();

// Named exports for the primary API surface
export { saveState };
export { loadState };
export { toast };
export { escHTML };
export { usePreset };
export { classify };
export { parseWorkflow };
export { pickSaas };
export { consultantTotal };
export { pickSovereign };

export { VERSION };
export { PRIME };
export { STORE };
export { PRESETS };
export { STEP_TYPES };
export { SAAS_DB };
export { CONSULTANT_RATES };
export { SOVEREIGN_DB };
export { LADDER };
