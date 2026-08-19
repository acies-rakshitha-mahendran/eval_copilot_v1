/* ==========================================================================
   greenmath — Copilot navigation prototype
   Purely a navigation / interaction prototype. No real persistence.
   ========================================================================== */

/* ------------------------------------------------------------------ icons */
const I = {
  home:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M3 10.5 12 3l9 7.5"/><path d="M5 9.5V21h14V9.5"/></svg>',
  vad:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 2 4 7v10l8 5 8-5V7z"/><path d="M12 2v20"/></svg>',
  data:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><ellipse cx="12" cy="5" rx="8" ry="3"/><path d="M4 5v6c0 1.7 3.6 3 8 3s8-1.3 8-3V5"/><path d="M4 11v6c0 1.7 3.6 3 8 3s8-1.3 8-3v-6"/></svg>',
  tmpl:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/></svg>',
  proj:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="4" width="7" height="16" rx="1.5"/><rect x="14" y="4" width="7" height="9" rx="1.5"/></svg>',
  settings:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.6 1.6 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.6 1.6 0 0 0-2.7 1.1V21a2 2 0 1 1-4 0v-.1a1.6 1.6 0 0 0-2.7-1.1l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1A1.6 1.6 0 0 0 4.6 15H4.5a2 2 0 1 1 0-4h.1a1.6 1.6 0 0 0 1.1-2.7l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.6 1.6 0 0 0 1.8.3H11a1.6 1.6 0 0 0 1-1.5V4a2 2 0 1 1 4 0v.1a1.6 1.6 0 0 0 2.7 1.1l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.6 1.6 0 0 0-.3 1.8V11a1.6 1.6 0 0 0 1.5 1H21a2 2 0 1 1 0 4z"/></svg>',
  sun:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4 12H2M22 12h-2M5 5 4 4M20 20l-1-1M19 5l1-1M4 20l1-1"/></svg>',
  moon:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M21 12.8A9 9 0 1 1 11.2 3 7 7 0 0 0 21 12.8Z"/></svg>',
  building:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M3 21h18M5 21V7l7-4 7 4v14"/><path d="M9 21v-4h6v4"/></svg>',
  user:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 4-6 8-6s8 2 8 6"/></svg>',
  chevd:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m6 9 6 6 6-6"/></svg>',
  search:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="11" cy="11" r="7"/><path d="m20 20-3-3"/></svg>',
  filter:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M3 5h18l-7 8v5l-4 2v-7z"/></svg>',
  plus:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 5v14M5 12h14"/></svg>',
  eye:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7"/><circle cx="12" cy="12" r="3"/></svg>',
  edit:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/></svg>',
  trash:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M3 6h18M8 6V4h8v2M6 6l1 14h10l1-14"/></svg>',
  wrench:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M14.7 6.3a4 4 0 0 0-5.4 5.2L3 18v3h3l6.5-6.3a4 4 0 0 0 5.2-5.4l-2.5 2.5-2.3-2.3z"/></svg>',
  link:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M14 11a5 5 0 0 0-7 0l-3 3a5 5 0 0 0 7 7l1-1"/><path d="M10 13a5 5 0 0 0 7 0l3-3a5 5 0 0 0-7-7l-1 1"/></svg>',
  bot:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="4" y="8" width="16" height="11" rx="3"/><path d="M12 8V4M9 4h6"/><circle cx="9" cy="13" r="1.2" fill="currentColor" stroke="none"/><circle cx="15" cy="13" r="1.2" fill="currentColor" stroke="none"/></svg>',
  spark:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l1.8 5.4L19 9l-5.2 1.6L12 16l-1.8-5.4L5 9l5.2-1.6z"/><path d="M18 14l.9 2.6L21.5 18l-2.6.8L18 21l-.9-2.2L14.5 18l2.6-.8z" opacity=".7"/></svg>',
  send:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M22 2 11 13"/><path d="M22 2 15 22l-4-9-9-4z"/></svg>',
  close:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 6 6 18M6 6l12 12"/></svg>',
  check:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="m20 6-11 11-5-5"/></svg>',
  arrowr:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
  clock:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',
  chart:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/></svg>',
  gov:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="11" cy="11" r="7"/><path d="m20 20-3-3"/><path d="M11 8v6M8 11h6"/></svg>',
  screen:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="2" y="4" width="20" height="13" rx="2"/><path d="M8 21h8M12 17v4"/></svg>',
  minus:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12h14"/></svg>',
  layers:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="m12 2 9 5-9 5-9-5z"/><path d="m3 12 9 5 9-5M3 17l9 5 9-5"/></svg>',
  people:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><circle cx="9" cy="8" r="3"/><path d="M3 20c0-3 3-5 6-5s6 2 6 5"/><circle cx="17" cy="9" r="2.4"/><path d="M15.5 14.4c2.6.3 4.5 2.1 4.5 4.6"/></svg>',
  flow:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><rect x="3" y="3" width="6" height="6" rx="1.5"/><rect x="15" y="15" width="6" height="6" rx="1.5"/><path d="M9 6h6a3 3 0 0 1 3 3v6"/></svg>',
  bell:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M6 8a6 6 0 0 1 12 0c0 3.4 1 5.1 2 6H4c1-.9 2-2.6 2-6Z"/><path d="M10 19a2 2 0 0 0 4 0"/></svg>',
};

/* ------------------------------------------------------------------ data model
   Each record carries an `origin`: 'manual' | 'copilot'.
   SEED data is what a few example records would look like (kept for reference /
   demo reset). By default the live store starts EMPTY — records only appear
   once created (via the Copilot side panel or the autonomous build).          */
const SEED = {
  vads:[
    {name:'Embodied Carbon Reduction by lower material input', cat:'Environmental Impact', dim:'Avoided Carbon Tax / Credit Revenue ($)', unit:'US Dollar ($)', origin:'manual'},
    {name:'Increased Factory Uptime', cat:'Operational Efficiency', dim:'Annual Production Increase', unit:'US Dollar ($)', origin:'manual'},
    {name:'Reduced Maintenance Costs due to Predictive Analytics', cat:'Operational Efficiency', dim:'Annual Maintenance Savings ($)', unit:'US Dollar ($)', origin:'copilot'},
  ],
  datapoints:[
    {name:'DP to test number constant', type:'Numeric Constant', kind:'NUMBER', origin:'manual'},
    {name:'Annual Energy Consumption (kWh)', type:'GM Platform Table', kind:'TABLE', origin:'copilot'},
  ],
  templates:[
    {name:'HVAC for Data Centres', desc:'HVAC systems for data centres are specialized environmental control infrastructures designed to manage the extreme heat loads generated by dense server racks.', tags:['Datacentre','Commercial','HVAC'], more:1, origin:'manual'},
    {name:'HVAC system for clean rooms', desc:'Cleanroom HVAC systems are specialized environmental control solutions designed primarily to manage airborne particulates and pressure.', tags:['Commercial','Labs','AHC'], more:0, origin:'copilot'},
  ],
  projects:[
    {name:'Acies Telecom — HVAC Retrofit', desc:'Data-centre cooling value case', created:'August 12, 2026', expire:'—', pub:false, status:'Not Published', origin:'manual'},
  ],
};

/* live store — EMPTY by default. Toggle window.PREFILL=true before load to seed. */
const DATA = { vads:[], datapoints:[], templates:[], projects:[] };
if (window.PREFILL) { for(const k in SEED) DATA[k]=SEED[k].map(x=>({...x})); }


/* ==========================================================================
   PERSONA SELECTOR — kept only for prototype demo purposes, so one person
   can preview how a Sales-created request routes: Sales → Product →
   Solutions → back to Sales. A real deployment would infer this from login,
   not a dropdown. Notifications (the bell) are targeted to whichever
   persona a pipeline stage is currently waiting on.
   ========================================================================== */
const PERSONAS = {
  sales:      { name:'Admin · Sales',      short:'Sales' },
  products:   { name:'Admin · Product',    short:'Product' },
  solutions:  { name:'Admin · Solutions',  short:'Solutions' },
};
/* which persona each approval gate is routed to */
const GATE_PERSONA = { kpis:'products', vads:'products', template:'solutions', website:'solutions' };
const TEAM_LABEL = { kpis:'Product', vads:'Product', template:'Solutions', website:'Solutions' };

/* which library pages a persona can open Studio Copilot on. Product owns
   VADs and data points; Solutions owns templates (picking which VADs go
   into a template for a client/project) and build-screen edits. Sales
   never gets Studio — see the Sales-always-fullscreen rule below. Anyone
   outside their own scope falls back to the read-only full-screen pipeline
   instead of a creation flow they don't own. */
const STUDIO_ACCESS = {
  products:  ['vad','data'],
  solutions: ['tmpl','builder'],
  sales:     [],
};

/* ------------------------------------------------------------------ process pipeline
   Reimagined as a clean series of stages (Zapier-style), NOT team language.
   Each stage: label, the artifact it yields, whether it needs a human approval,
   and a short neutral status line. Team names are intentionally absent. */
const STAGES = [
  {key:'intent',   label:'Intent',            micro:'Understanding the request',           yields:null,   approve:false},
  {key:'kpis',     label:'KPIs',              micro:'Discovering relevant KPIs',           yields:null,   approve:'kpis'},
  {key:'value',    label:'Value Modelling',   micro:'Modelling Value Accrual Drivers',     yields:'vad',  approve:'vads'},
  {key:'template', label:'Template',          micro:'Selecting which VADs go into the template', yields:'tmpl', approve:'template'},
  {key:'builder',  label:'Experience Builder',micro:'Building the end-use app',            yields:'proj', approve:'website'},
  {key:'app',      label:'End-Use App',       micro:'Delivered',                           yields:null,   approve:false},
];

/* what each approval card shows — neutral, action-first wording */
const APPROVALS = {
  kpis:{
    title:'KPIs ready for review',
    line:'View the KPIs discovered for this request and approve to continue.',
    items:['Fuel cost per shipment','Fleet utilisation rate','CO₂e per tonne-km','Idle-time reduction'],
    kind:'KPI', cta:'Approve KPIs'
  },
  vads:{
    title:'Value Accrual Drivers ready',
    line:'View the VADs modelled from the approved KPIs and approve to continue.',
    items:['Reduced Fuel Spend from Route Optimisation','Avoided Carbon Tax / Credit Revenue','Lower Idle-Time Cost'],
    kind:'VAD', cta:'Approve VADs'
  },
  template:{
    title:'Template Builder — select VADs',
    line:'Choose which VADs from the library go into this client\u2019s template, then approve to send it to Experience Builder.',
    items:['Reduced Fuel Spend from Route Optimisation','Avoided Carbon Tax / Credit Revenue','Lower Idle-Time Cost'],
    kind:'VAD', cta:'Approve Template'
  },
  website:{
    title:'End-use app ready for review',
    line:'Review the built app (Home · Input · Results) and approve to deliver.',
    items:['Home screen','Input screen','Results screen'],
    kind:'Screen', cta:'Approve & deliver'
  },
};

/* ------------------------------------------------------------------ manual side-panel scripts
   Used ONLY when a persona opens Co-Pilot on a library page to create ONE
   thing by hand-guided chat (VAD / data point / template / project).       */
const CP_SCRIPT = {
  vad:{ title:'Create a Value Accrual Driver',
    intro:"I'll help you define a Value Accrual Driver — how an effort converts into quantified value.",
    steps:[
      {q:'What category of value does this driver capture?', chips:['Operational Efficiency','Environmental Impact','Circular Economy Yield','Resource Consumption']},
      {q:'Which value dimension should we measure?', chips:['Annual Cost Savings ($)','Avoided Carbon Tax ($)','Annual Production Increase']},
      {q:'Which data points feed the formula?', chips:['HVAC Runtime Hours','Grid Emission Factor','Annual Energy Consumption','+ Add new']},
    ],
    done:'Here is the drafted VAD. Approve to add it to the VAD Library.',
    summary:['Category — Operational Efficiency','Value dimension — Annual Cost Savings ($)','Unit — US Dollar ($)','Data points — HVAC Runtime Hours, Grid Emission Factor'], cta:'Create VAD' },
  data:{ title:'Create a Data Point',
    intro:"Let's set up a data point — the raw input VAD formulas are built from.",
    steps:[
      {q:'What type of data point is this?', chips:['Numeric Constant','GM Platform Table','End-customer Input','Formula']},
      {q:'Where does the value come from?', chips:['Manual entry','GM Platform Table','Benchmark','Sensor feed']},
      {q:'Suggested variable identifier?', chips:['hvac_runtime_hours','grid_emission_factor','annual_energy_kwh']},
    ],
    done:'Here is the drafted data point. Approve to save it.',
    summary:['Name — HVAC Runtime Hours','Type — Numeric Constant','Variable — hvac_runtime_hours','Source — Manual entry'], cta:'Save Data Point' },
  tmpl:{ title:'Template Builder',
    intro:"Template Builder — pick which approved VADs go into this client's template. This becomes the input for Experience Builder.",
    steps:[
      {q:'Which client or project is this template for?', chips:['Acies Telecom','Maersk','New client…']},
      {q:'Which tags describe it?', chips:['Commercial','HVAC','AHC','Datacentre']},
      {q:'Which VADs should it include?', chips:['Reduced Electricity Consumption','Increased Factory Uptime','Embodied Carbon Reduction','+ Browse VAD library']},
    ],
    done:'Here is the template draft. Approve to send it to Experience Builder and publish it to the Template Library.',
    summary:['Client — Acies Telecom','Tags — Datacentre, Commercial, HVAC','VADs selected — 3','Next — Experience Builder'], cta:'Create Template' },
  proj:{ title:'Create a Project',
    intro:"A project pairs a template with a customer use case to produce a value story.",
    steps:[
      {q:'Which customer is this for?', chips:['Acies Telecom','New customer…','Internal demo']},
      {q:'Which template should we start from?', chips:['HVAC for Data Centres','HVAC for clean rooms','HVAC for office spaces']},
      {q:'What is the primary use case?', chips:['Cost reduction story','Carbon compliance','Board presentation']},
    ],
    done:'Here is the project draft. Approve to create it.',
    summary:['Customer — Acies Telecom','Template — HVAC for Data Centres','Use case — Cost reduction story','Expiry — 30 days'], cta:'Create Project' },
  builder:{ title:'Edit the build screens',
    intro:"I can help adjust the Home, Input, or Results screens for this app.",
    steps:[
      {q:'Which screen do you want to adjust?', chips:['Home screen','Input screen','Results screen']},
      {q:'What should change?', chips:['Brand colours','Logo placement','Section order','Copy / wording']},
    ],
    done:'Here is the change, ready to apply to the canvas.',
    summary:['Screen — Results','Change — Brand colours','Applies platform brand tokens from the customer profile'], cta:'Apply change' },
};


/* ------------------------------------------------------------------ state */
const state = {
  page:'home',
  mode:'environment',      // 'environment' (dark) | 'enterprise' (light, green header band)
  persona:'sales',         // demo-only: which persona is "signed in" right now
  cpScreen:false,          // is the full-screen Copilot open
  cpPanelOpen:false,       // is the docked Copilot panel open
  cpPanelScope:null,       // 'vad'|'data'|'tmpl'|'builder' — what the panel is creating/editing
  builderOpen:false,       // is the build-screen overlay open
  builderProject:null,     // project name currently open in the builder
  builderTab:'home',       // 'home'|'input'|'results'
  activeRequest:null,      // { id, name, product, brand, useCase, stageIdx, pending:{persona,type}, notifyDone }
};

/* helpers */
const $ = (s,r=document)=>r.querySelector(s);
const el = (html)=>{const t=document.createElement('template');t.innerHTML=html.trim();return t.content.firstChild;};

/* origin tag — same violet family for both; label + tooltip differ */
function originTag(origin){
  const spark = `<span style="width:12px;height:12px;display:inline-flex">${I.spark}</span>`;
  return origin==='copilot'
    ? `<span class="origin copilot" data-tip="Created using Copilot">${spark}AI</span>`
    : `<span class="origin manual" data-tip="Created manually">${spark}Manual</span>`;
}

/* fresh-flash tracking */
window.__fresh = new Set();
function isFresh(name){ return window.__fresh.has(name); }
function addRecord(scope, rec){
  rec.origin = rec.origin || 'copilot';
  const key = {vad:'vads',data:'datapoints',tmpl:'templates',proj:'projects'}[scope];
  DATA[key].unshift(rec);
  window.__fresh.add(rec.name);
  if(state.page===scope) renderPage();
  paintRailCounts();
}

/* manual-create record factory (side panel) */
function buildRecordFor(scope){
  if(scope==='vad') return {name:'Reduced Electricity Consumption from HVAC Operation', cat:'Operational Efficiency', dim:'Annual Cost Savings ($)', unit:'US Dollar ($)', origin:'copilot'};
  if(scope==='data') return {name:'HVAC Runtime Hours', type:'Numeric Constant', kind:'NUMBER', origin:'copilot'};
  if(scope==='tmpl') return {name:'HVAC for Server Rooms', desc:'Copilot-generated template for high-density cooling environments, grouping HVAC efficiency and carbon-avoidance VADs.', tags:['Datacentre','Commercial','HVAC'], more:0, origin:'copilot'};
  if(scope==='proj') return {name:'Acies Telecom — Cost Story', desc:'Cost reduction value case', created:'August 16, 2026', expire:'30', pub:false, status:'Not Published', origin:'copilot'};
}

/* nav config */
const NAV = [
  {id:'home', icon:I.home, label:'Home'},
  {id:'vad',  icon:I.vad,  label:'Value Accrual Drivers'},
  {id:'data', icon:I.data, label:'Data Points'},
  {id:'tmpl', icon:I.tmpl, label:'Templates'},
  {id:'proj', icon:I.proj, label:'Projects'},
];
const COUNT_KEY = {vad:'vads',data:'datapoints',tmpl:'templates',proj:'projects'};

/* ==========================================================================
   SHELL — top bar (with persona switcher), rail, main, docked Co-Pilot
   ========================================================================== */
function renderShell(){
  document.documentElement.setAttribute('data-mode', state.mode);
  const app = $('#app');
  const per = PERSONAS[state.persona];
  const logoSrc = state.mode==='enterprise' ? 'logo-enterprise.png' : 'logo-environment.png';
  const modeIcon = state.mode==='enterprise' ? I.moon : I.sun;
  const modeTip = state.mode==='enterprise' ? 'Switch to Environment mode' : 'Switch to Enterprise mode';
  app.innerHTML = `
    <div class="appbar">
      <div class="brand"><img id="brandLogo" class="brand-logo" src="${logoSrc}" alt="greenmath"></div>
      <div class="appbar-right">
        <button class="iconbtn" id="modeToggle" title="${modeTip}">${modeIcon}</button>
        <div class="appbar-chip">${I.building}<span>Acies Telecom</span>${I.chevd}</div>
        <button class="notif-bell" id="notifBell" title="Notifications">${I.bell}<span class="notif-dot" id="notifDot"></span></button>
        <div class="persona-switch" id="personaSwitch" title="Switch persona (demo)">
          ${I.people}<span>${per.short}</span>${I.chevd}
        </div>
        <div class="appbar-chip">${I.user}<span>${per.name}</span></div>
      </div>
    </div>
    <div class="shell">
      <nav class="rail" id="rail"></nav>
      <div class="main" id="main"><div class="page" id="page"></div></div>
    </div>`;

  // rail
  const rail = $('#rail');
  NAV.forEach(n=>{
    const b = el(`<button class="${state.page===n.id?'on':''}" title="${n.label}">${n.icon}</button>`);
    b.onclick = ()=>go(n.id);
    rail.appendChild(b);
  });
  rail.appendChild(el('<div class="sp"></div>'));
  rail.appendChild(el(`<button title="Settings">${I.settings}</button>`));

  // dual-mode toggle — swaps the whole palette + the logo lockup to match
  $('#modeToggle').onclick = toggleMode;
  // persona switcher (demo only)
  $('#personaSwitch').onclick = togglePersonaMenu;
  // notification bell — jumps straight into Copilot, landing on
  // whatever needs attention right now (a new request, or a pending approval)
  $('#notifBell').onclick = openDealCopilot;

  renderPage();
  refreshNotifBadge();
}

function go(id){ state.page=id; renderShell(); }

/* dual-mode: Environment (dark, product default) <-> Enterprise (light,
   green header band) — palette comes straight from the design system's
   html[data-mode] token blocks; the logo lockup swaps to match. */
function toggleMode(){
  state.mode = state.mode==='enterprise' ? 'environment' : 'enterprise';
  renderShell();
  if(state.cpScreen) drawScreen(false);
}

function paintRailCounts(){
  // nav rail no longer shows item-count badges (kept as a no-op so
  // existing addRecord() calls elsewhere don't need to change).
}

/* persona switch dropdown — demo only */
function togglePersonaMenu(e){
  e.stopPropagation();
  closePersonaMenu();
  const anchor = e.currentTarget;
  const menu = el(`<div class="persona-menu" id="personaMenu"></div>`);
  Object.entries(PERSONAS).forEach(([k,p])=>{
    const it = el(`<button class="pm-item ${k===state.persona?'on':''}">${I.people}<div><b>${p.short}</b><small>${p.name}</small></div>${k===state.persona?I.check:''}</button>`);
    it.onclick = ()=>{ switchPersona(k); closePersonaMenu(); };
    menu.appendChild(it);
  });
  document.body.appendChild(menu);
  const r = anchor.getBoundingClientRect();
  menu.style.top = (r.bottom+8)+'px';
  menu.style.right = (window.innerWidth - r.right)+'px';
  setTimeout(()=>document.addEventListener('click', closePersonaMenu, {once:true}),0);
}
function closePersonaMenu(){ const m=$('#personaMenu'); if(m) m.remove(); }

/* switch the signed-in persona — refreshes the shell and, if the full-screen
   Copilot is already open, redraws it so the view matches whoever's now
   signed in (their pending approval, or a "not your turn" read-only view). */
function switchPersona(k){
  state.persona = k;
  renderShell();
  if(state.cpScreen) drawScreen(false);
}

/* ---- one Copilot button, everywhere. On the Project Library it opens the
   full-screen pipeline (intent → build). On other library pages it opens
   the docked side panel — but ONLY for the persona that actually owns that
   artifact (see STUDIO_ACCESS): Product owns VADs/data points, Solutions
   owns templates and build-screen edits. Anyone else — including Sales,
   who never creates individual artifacts — falls back to the full-screen
   Copilot, which is always safe to open: it's read-only for whoever it
   isn't currently waiting on. */
function copilotButton(scope){
  const mayCreate = scope!=='proj' && (STUDIO_ACCESS[state.persona]||[]).includes(scope);
  const wantsFull = !mayCreate;
  const b = el(`<button class="btn btn-cp"${wantsFull?' id="dealBtn"':''}><span style="width:18px;height:18px;display:inline-flex">${I.spark}</span> Copilot${wantsFull && hasPending()?'<span class="btn-dot"></span>':''}</button>`);
  b.onclick = wantsFull ? openDealCopilot : ()=>openStudioCopilot(scope);
  return b;
}
function libraryHeaderActions(scope){
  const wrap = el('<div class="head-actions"></div>');
  wrap.appendChild(copilotButton(scope));
  return wrap;
}

/* ==========================================================================
   PAGES
   ========================================================================== */
function renderPage(){
  const p = $('#page');
  p.innerHTML='';
  ({home:pgHome, vad:pgVad, data:pgData, tmpl:pgTmpl, proj:pgProj}[state.page])(p);
  if(window.__fresh.size) setTimeout(()=>window.__fresh.clear(), 1800);
}

/* ---------- HOME ---------- */
function pgHome(p){
  const feats = [
    {icon:I.chart, h:'Real-Time Value Articulation', d:'Leverage operational data to compute and showcase value to stakeholders.'},
    {icon:I.gov, h:'Clear Governance & Oversight', d:'Standardized value logic across the organization with centralized templates and secure access.'},
    {icon:I.screen, h:'Customizable Value Estimation Apps', d:'Rapidly build, preview & publish client-specific interactive apps using reusable templates.'},
    {icon:I.chart, h:'Frontline Enablement', d:'Provides sales and customer teams with ready-to-share impact insights.'},
  ];
  p.appendChild(el(`
    <div>
      <div style="display:flex;align-items:center;gap:10px;margin-bottom:24px">
        <span style="width:34px;height:34px;border-radius:50%;background:var(--gm-green-8);display:flex;align-items:center;justify-content:center">${I.building.replace(/currentColor/g,'#fff')}</span>
        <b style="font-size:18px">Acies Telecom</b>
      </div>
      <div class="hero-welcome">Welcome to <span class="g">greenmath</span> eVal</div>
      <div class="ask-row">
        <div class="ask-bot">${I.bot}</div>
        <div class="searchbar" style="max-width:none;flex:1"><input class="input" placeholder="Ask greenmath…">${I.search}</div>
      </div>
    </div>`));
  const hero = el(`<div class="hero"></div>`);
  hero.appendChild(el(`
    <div>
      <h1>Translate <span class="g">Sustainability Efforts</span> into Business Value</h1>
      <p class="lede">A unified engine to capture your IP, quantify intangible benefits, and articulate credible, bottom-line metrics to consumers and stakeholders.</p>
      <button class="btn btn-cp lg" id="homeStart" style="margin-top:8px"><span style="width:18px;height:18px;display:inline-flex">${I.spark}</span> Copilot</button>
    </div>`));
  const right = el('<div></div>');
  feats.forEach(f=>right.appendChild(el(`
    <div class="feature-card"><div class="fi">${f.icon.replace(/currentColor/g,'#fff')}</div>
      <div><h5>${f.h}</h5><p>${f.d}</p></div></div>`)));
  hero.appendChild(right);
  p.appendChild(hero);
  const hs = $('#homeStart'); if(hs) hs.onclick = openDealCopilot;
}

/* ---------- VAD ---------- */
function pgVad(p){
  const head = el(`<div class="page-head"><div><h1 class="page-title">Value Accrual Drivers Library</h1></div></div>`);
  head.appendChild(libraryHeaderActions('vad'));
  head.querySelector('.head-actions').appendChild(el(`<button class="btn btn-primary">${I.plus} Add Value Accrual Driver</button>`));
  p.appendChild(head);
  if(!DATA.vads.length){ p.appendChild(emptyState('vad', I.vad)); return; }
  p.appendChild(el(`<div class="toolbar"><div class="searchbar"><input class="input" placeholder="Search by Name …">${I.search}</div><button class="filterbtn">${I.filter}</button></div>`));
  const rows = DATA.vads.map(v=>`<tr class="${isFresh(v.name)?'fresh':''}">
      <td><span class="name-wrap">${originTag(v.origin)}<span class="nm">${v.name}</span></span></td>
      <td>${v.cat}</td><td>${v.dim}</td><td>${v.unit}</td>
      <td><button class="iconbtn">${I.eye}</button><button class="iconbtn">${I.edit}</button><button class="iconbtn">${I.trash}</button></td>
    </tr>`).join('');
  p.appendChild(el(`<table class="dt"><thead><tr><th>Name <span class="sortarrow">↕</span></th><th>Category <span class="sortarrow">↕</span></th><th>Dimension <span class="sortarrow">↕</span></th><th>Unit <span class="sortarrow">↕</span></th><th>Actions</th></tr></thead><tbody>${rows}</tbody></table>`));
}

/* ---------- DATA POINTS ---------- */
function pgData(p){
  const head = el(`<div class="page-head"><div><h1 class="page-title">Data Points</h1></div></div>`);
  head.appendChild(libraryHeaderActions('data'));
  head.querySelector('.head-actions').appendChild(el(`<button class="btn btn-primary">${I.plus} Add Data Point</button>`));
  p.appendChild(head);
  if(!DATA.datapoints.length){ p.appendChild(emptyState('data', I.data)); return; }
  p.appendChild(el(`<div class="toolbar"><div class="searchbar"><input class="input" placeholder="Search by name">${I.search}</div><button class="filterbtn">${I.filter}</button></div>`));
  const list = el('<div style="display:flex;flex-direction:column;gap:14px"></div>');
  DATA.datapoints.forEach(d=>list.appendChild(el(`
    <div class="dp-card ${isFresh(d.name)?'fresh':''}">
      <div class="dp-main"><div class="dp-name name-wrap">${originTag(d.origin)} ${d.name}</div>
        <div class="dp-type">${d.type==='Numeric Constant'?'123':'▦'} ${d.type}</div></div>
      <span class="type-badge">${d.kind}</span>
      <button class="iconbtn">${I.edit}</button><button class="iconbtn">${I.trash}</button></div>`)));
  p.appendChild(list);
}

/* ---------- TEMPLATES ---------- */
function pgTmpl(p){
  const head = el(`<div class="page-head"><div><h1 class="page-title">Template Library</h1></div></div>`);
  head.appendChild(libraryHeaderActions('tmpl'));
  head.querySelector('.head-actions').appendChild(el(`<button class="btn btn-primary">${I.plus} Add Template</button>`));
  p.appendChild(head);
  if(!DATA.templates.length){ p.appendChild(emptyState('tmpl', I.tmpl)); return; }
  p.appendChild(el(`<div class="toolbar"><div class="searchbar" style="max-width:520px"><input class="input" placeholder="Search by Template and Tags">${I.search}</div></div>`));
  const grid = el('<div class="grid3"></div>');
  DATA.templates.forEach(t=>{
    const tags = t.tags.map(x=>`<span class="tag-pill">${x}</span>`).join('') + (t.more?`<span class="st-muted" style="font-size:12px">+${t.more} more</span>`:'');
    grid.appendChild(el(`<div class="libcard ${isFresh(t.name)?'fresh':''}">
      <h4><span class="name-wrap">${originTag(t.origin)} ${t.name}</span></h4>
      <p>${t.desc}</p>
      <div class="tags"><span class="st-muted" style="font-weight:700;margin-right:4px">Tags:</span>${tags}</div></div>`));
  });
  p.appendChild(grid);
}

/* ---------- PROJECTS ---------- */
function pgProj(p){
  const head = el(`<div class="page-head"><div><h1 class="page-title">Project Library</h1><p class="page-sub">Select a design to start creating a project</p></div></div>`);
  head.appendChild(libraryHeaderActions('proj'));
  head.querySelector('.head-actions').appendChild(el(`<div class="searchbar"><input class="input" placeholder="Search by Project Name …">${I.search}</div>`));
  p.appendChild(head);
  const newCard = el(`<div style="width:300px;height:210px;border:1.5px dashed var(--gm-border-strong);border-radius:var(--gm-radius-lg);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;cursor:pointer;margin-bottom:32px;background:var(--gm-surface)"><span style="width:40px;height:40px;color:var(--gm-accent)">${I.plus}</span><b style="font-size:18px">New Project</b></div>`);
  p.appendChild(newCard);
  if(!DATA.projects.length){
    p.appendChild(el(`<div class="empty" style="padding:48px 24px"><div class="ei">${I.proj}</div><h4>No projects yet</h4><p>Start a project from the card above, or open Copilot to start a value case.</p><div class="hint-cp">${I.spark} Projects show whether they were created manually or by Copilot</div></div>`));
    return;
  }
  const rows = DATA.projects.map(pr=>`<tr class="${isFresh(pr.name)?'fresh':''}">
      <td><span class="name-wrap">${originTag(pr.origin)}<span class="nm">${pr.name}</span></span></td>
      <td>${pr.desc}</td><td>${pr.created}</td>
      <td>${pr.expire==='Expired'?'<span class="st-red">Expired</span>':pr.expire}</td>
      <td><button class="switch ${pr.pub?'on':''}"></button></td>
      <td>${pr.status==='Expired'?'<span class="st-red">Expired</span>':'<span class="st-muted">'+pr.status+'</span>'}</td>
      <td><button class="iconbtn">${I.edit}</button><button class="iconbtn" data-open-builder="${pr.name}" title="Open build screens">${I.wrench}</button><button class="iconbtn">${I.eye}</button><button class="iconbtn">${I.link}</button><button class="iconbtn">${I.trash}</button></td>
    </tr>`).join('');
  const table = el(`<table class="dt"><thead><tr><th>Project Name</th><th>Description</th><th>Created Date</th><th>Days to expire</th><th>Publish</th><th>Link Status</th><th>Actions</th></tr></thead><tbody>${rows}</tbody></table>`);
  p.appendChild(table);
  table.querySelectorAll('[data-open-builder]').forEach(b=>{ b.onclick = ()=>openBuilder(b.getAttribute('data-open-builder')); });
}

/* empty state */
function emptyState(scope, icon){
  const label = {vad:'Value Accrual Drivers',data:'Data Points',tmpl:'Templates',proj:'Projects'}[scope];
  const allowed = scope!=='proj' && (STUDIO_ACCESS[state.persona]||[]).includes(scope);
  const notMineText = {
    vad:'VADs come from Product — check back once a request reaches Value Modelling, or open Copilot to see where the pipeline is today.',
    data:'Data points come from Product alongside VADs. Open Copilot to see where the pipeline is today.',
    tmpl:'Templates come from Solutions\u2019 Template Builder — check back once a request reaches that stage, or open Copilot to see where the pipeline is today.',
  }[scope] || 'Projects come together once a request moves through the pipeline — open Copilot to start or check one.';
  const wrap = el(`<div class="empty"><div class="ei">${icon}</div><h4>No ${label.toLowerCase()} yet</h4>
    <p>${allowed?'Create your first '+label.replace(/s$/,'').toLowerCase()+' manually, or let Copilot generate it for you.':notMineText}</p>
    <div style="display:flex;gap:12px"></div>
    <div class="hint-cp" style="margin-top:18px">${I.spark} New records are tagged by how they were created</div></div>`);
  const cp = el(`<button class="btn btn-cp"><span style="width:18px;height:18px;display:inline-flex">${I.spark}</span> ${allowed?'Create with Copilot':'Open Copilot'}</button>`);
  cp.onclick = allowed ? (()=>openStudioCopilot(scope)) : openDealCopilot;
  wrap.querySelector('div[style*="gap:12px"]').appendChild(cp);
  return wrap;
}

/* ==========================================================================
   THE CO-PILOT — a single, full-screen experience (Zapier-style).
   Launcher (bottom-right) expands into a full screen: left conversation
   column + right visual canvas where the pipeline builds as connected nodes.
   One Copilot, persona-aware. Everything runs here — the Sales request flow
   AND the manual "Create with Copilot" from library pages.
   ========================================================================== */

/* node metadata for the canvas (icon + accent per stage/type) */
const NODE_META = {
  intent:   {icon:I.bot,    tint:'ai'},
  kpis:     {icon:I.chart,  tint:'ai'},
  value:    {icon:I.vad,    tint:'vad'},
  template: {icon:I.tmpl,   tint:'tmpl'},
  builder:  {icon:I.screen, tint:'proj'},
  app:      {icon:I.check,  tint:'proj'},
};

/* pending-approval badge on the header notification bell — targeted to
   whichever persona a stage is currently routed to, plus a completion
   notification back to Sales once the app is delivered. */
function refreshNotifBadge(){
  const on = hasPending();
  const dot = $('#notifDot'); if(dot) dot.style.display = on ? 'block' : 'none';
  const dealDot = $('#dealBtn .btn-dot');
  if(dealDot) dealDot.style.display = on ? 'inline-block' : 'none';
}
/* is there something routed to the CURRENT persona right now? */
function hasPending(){
  const r = state.activeRequest; if(!r) return false;
  if(r.pending && r.pending.persona===state.persona) return true;
  if(r.notifyDone && r.notifyDone===state.persona) return true;
  return false;
}

/* inline chat button that jumps to a library page — used after Copilot adds
   something to a library, so people can see it land in place. */
function goToButton(scope){
  const label = {vad:'VAD Library',data:'Data Points',tmpl:'Template Library',proj:'Project Library'}[scope];
  const b = el(`<button class="btn btn-cp-soft sm" style="margin-top:10px">${I.arrowr} Go to ${label}</button>`);
  b.onclick = ()=>{ closeDealCopilot(); closeStudioCopilot(); go(scope); };
  return b;
}

/* ================================================== DEAL COPILOT (full screen)
   Opened by: the header bell, the "Deal Copilot" button on any library page,
   or a handoff button in chat. One shared app — whoever opens it starts a
   new request, or sees exactly what needs attention on the one in flight:
   a pending approval, an in-progress build, or a delivered summary. This is
   the only place the pipeline is shown. */
function openDealCopilot(){
  state.cpScreen = true;
  closeStudioCopilot();          // never show both surfaces at once
  drawScreen(true);
}
function closeDealCopilot(){
  state.cpScreen = false;
  const scr = $('#cpScreen');
  if(scr){ scr.classList.remove('in'); setTimeout(()=>scr.remove(),340); }
  refreshNotifBadge();
}
// kept for backward-compat with any inline calls
function closeCopilot(){ closeDealCopilot(); }

function drawScreen(animateFrom){
  let scr = $('#cpScreen');
  if(!scr){
    scr = el(`<div class="cp-screen" id="cpScreen">
      <header class="cps-bar">
        <div class="cps-brand"><span class="cp-avatar lg">${I.flow}</span>
          <div><b>Copilot</b><span id="cpsSub"></span></div></div>
        <div class="cps-bar-r">
          <button class="btn btn-cp-ghost sm" id="cpsClose">${I.close} Close</button>
        </div>
      </header>
      <div class="cps-body">
        <div class="cps-chat-col">
          <div class="cps-chat" id="cpChat"></div>
          <div class="cps-inputwrap"><input class="input cps-input" id="cpInput" placeholder="Message Copilot…"><button class="cp-send" id="cpSend">${I.send}</button></div>
        </div>
        <div class="cps-canvas" id="cpCanvas">
          <div class="cps-canvas-head"><b id="canvasTitle">Canvas</b><span class="cps-legend" id="canvasLegend"></span></div>
          <div class="cps-canvas-scroll" id="canvasScroll"><div class="cps-canvas-empty" id="canvasEmpty">The build appears here as Copilot works.</div></div>
        </div>
      </div>
    </div>`);
    document.body.appendChild(scr);
    scr.querySelector('#cpsClose').onclick = closeDealCopilot;

    // expand-from-bell animation
    const bell = $('#notifBell');
    if(bell && animateFrom){
      const r = bell.getBoundingClientRect();
      scr.style.setProperty('--ox',(r.left+r.width/2)+'px');
      scr.style.setProperty('--oy',(r.top+r.height/2)+'px');
    }
    requestAnimationFrame(()=>scr.classList.add('in'));
  }
  const chat = $('#cpChat');
  chat.innerHTML='';
  flowDeal();
}

/* ---------------------------------------------------------------- chat helpers */
function chatBubbles(){
  const body = $('#cpChat');
  const bot=(h)=>{const b=el(`<div class="cp-msg bot"><span class="cp-mini">${I.spark}</span><div class="cp-bubble">${h}</div></div>`);body.appendChild(b);body.scrollTop=body.scrollHeight;return b;};
  const me=(t)=>{body.appendChild(el(`<div class="cp-msg me"><div class="cp-bubble">${t}</div></div>`));body.scrollTop=body.scrollHeight;};
  const typing=(cb,ms=650)=>{const t=el(`<div class="cp-msg bot"><span class="cp-mini">${I.spark}</span><div class="cp-bubble cp-typing"><i></i><i></i><i></i></div></div>`);body.appendChild(t);body.scrollTop=body.scrollHeight;setTimeout(()=>{t.remove();cb();},ms);};
  const chips=(list,onPick)=>{const c=el('<div class="cp-chips"></div>');list.forEach(x=>{const b=el(`<button class="cp-chip">${x}</button>`);b.onclick=()=>onPick(x,c);c.appendChild(b);});return c;};
  return {body,bot,me,typing,chips};
}
function wireInput(me){
  const input = $('#cpInput'); if(!input) return;
  const send = ()=>{ if(!input.value.trim())return; me(input.value.trim()); input.value=''; };
  $('#cpSend').onclick = send;
  input.onkeydown = e=>{ if(e.key==='Enter') send(); };
}

/* ==========================================================================
   THE CANVAS — visual node graph (Zapier-style), built as stages complete
   ========================================================================== */
function canvasReset(title){
  $('#canvasTitle').textContent = title || 'Canvas';
  const scroll = $('#canvasScroll');
  scroll.innerHTML = '';
  $('#canvasLegend').innerHTML = '';
}
function canvasLegend(pairs){
  $('#canvasLegend').innerHTML = pairs.map(([c,l])=>`<i class="lg-${c}"></i>${l}`).join('');
}
/* add a node to the canvas; state = 'todo'|'active'|'done'|'gate' */
function canvasNode(id, label, sub, meta, st){
  const scroll = $('#canvasScroll');
  const empty = $('#canvasEmpty'); if(empty) empty.remove();
  // connector from previous node
  if(scroll.querySelector('.cnode')) scroll.appendChild(el(`<div class="cconn" data-for="${id}"></div>`));
  const node = el(`<div class="cnode ${st} tint-${meta.tint}" id="cn-${id}">
      <span class="cnode-ico">${meta.icon}</span>
      <div class="cnode-tx"><b>${label}</b><small>${sub}</small></div>
      <span class="cnode-state"></span>
    </div>`);
  scroll.appendChild(node);
  paintNodeState(node, st);
  scroll.scrollTop = scroll.scrollHeight;
  return node;
}
function paintNodeState(node, st){
  node.className = node.className.replace(/\b(todo|active|done|gate)\b/g,'').trim()+' '+st;
  const badge = node.querySelector('.cnode-state');
  if(st==='active') badge.innerHTML = '<span class="pspin"></span>';
  else if(st==='done') badge.innerHTML = I.check;
  else if(st==='gate') badge.innerHTML = `<span class="gate-tag">approval</span>`;
  else badge.innerHTML = '';
  // connector leading into this node turns solid when done/active
  const conn = document.querySelector(`.cconn[data-for="${node.id.replace('cn-','')}"]`);
  if(conn && (st==='done'||st==='active'||st==='gate')) conn.classList.add('lit');
}
function setNode(id, st){ const n=$('#cn-'+id); if(n) paintNodeState(n, st); }

/* ==========================================================================
   FLOW A — SALES: capture intent → "Send request" → pipeline builds on canvas
   ========================================================================== */
/* ==========================================================================
   DEAL COPILOT — one flow, not two. If there's no request yet, it offers to
   start one. If a request is already in flight, it shows exactly what's
   happening: a pending approval to review, an in-progress build to watch,
   or a delivered summary. Nothing here depends on who opened it.
   ========================================================================== */
function flowDeal(){
  canvasReset('Value pipeline');
  canvasLegend([['ai','Discovery'],['vad','VADs'],['tmpl','Template'],['proj','App']]);
  const {bot,me,typing,chips} = chatBubbles();
  const r = state.activeRequest;

  if(!r){
    if(state.persona!=='sales'){
      $('#cpsSub').textContent = 'No active request';
      bot("New value cases are started by Sales. Switch persona to Sales to begin one — or sit tight, you'll see a notification here the moment a request is routed to you.");
      wireInput(me);
      return;
    }
    $('#cpsSub').textContent = 'Start a value case';
    startCapture();
    wireInput(me);
    return;
  }

  // a request already exists — show it and pick up wherever it's at
  $('#cpsSub').textContent = r.name;
  rebuildCanvas();
  if(r.pending){
    if(r.pending.persona===state.persona){
      bot(`This is waiting for your review at <b>${STAGES[r.stageIdx].label}</b>.`);
      renderApprovalCard();
    } else {
      bot(`This request is currently with <b>${TEAM_LABEL[r.pending.type]}</b> for review at <b>${STAGES[r.stageIdx].label}</b>. You'll see a notification here once it's routed to you.`);
    }
  } else if(r.stageIdx>=STAGES.length){
    if(r.notifyDone===state.persona){
      bot(`Your end-use app for <b>${r.name}</b> is ready — delivered and waiting in the Project Library.`);
      r.notifyDone = null; refreshNotifBadge();
    } else {
      bot(`This request is complete — the end-use app has been delivered.`);
    }
    renderDeliveredCard();
  } else {
    bot(`Picking up where we left off.`);
    runPipeline();
  }
  wireInput(me);

  /* ---- capture: only runs when there's no active request yet ---- */
  function startCapture(){
    const CAP = [
      {q:"What product or initiative is this for?", chips:['Logistics optimisation','HVAC efficiency suite','Waste-to-value platform']},
      {q:"Who's the end customer (brand)?", chips:['Maersk','Acies Telecom','New customer…']},
      {q:"What outcome does the deal hinge on?", chips:['Cut fuel spend','Reduce energy cost','Carbon-tax avoidance']},
    ];
    const answers=[]; let step=-1;
    function gate(){
      typing(()=>{
        const b = bot("Want me to build an end-to-end value case for a deal?");
        b.querySelector('.cp-bubble').appendChild(chips(['Yes, start a value case','Not now'],(v,c)=>{
          me(v); c.remove();
          if(v==='Not now'){ bot("No problem — I'll be here when you're ready to start one."); return; }
          typing(()=>{ bot("Tell me what you're about to negotiate and I'll take it from there."); ask(); },500);
        }));
      });
    }
    function ask(){
      step++;
      if(step<CAP.length){
        typing(()=>{ const s=CAP[step]; const b=bot(s.q);
          b.querySelector('.cp-bubble').appendChild(chips(s.chips,(v,c)=>{
            me(v);answers[step]=v;c.remove();
            if(step===1 && v==='New customer…') askNewCustomerDetails(); else ask();
          })); });
      } else {
        typing(()=>{
          bot("Here's what I understood — correct me before I send:");
          const extra = answers.brandName ? `<li><b>Branding</b> — ${answers.brandSetup}</li>` : '';
          const card = el(`<div class="cp-draft">
            <div class="cp-draft-h">${I.check} Request understood</div>
            <ul><li><b>Product</b> — ${answers[0]||'Logistics optimisation'}</li>
                <li><b>Brand</b> — ${answers.brandName || answers[1] || 'Maersk'}</li>${extra}
                <li><b>Use case</b> — ${answers[2]||'Cut fuel spend'}</li></ul>
            <div class="cp-draft-f"><button class="btn btn-cp-soft sm" id="capEdit">Edit</button>
              <button class="btn btn-cp sm" id="capSend">${I.send} Send request</button></div></div>`);
          $('#cpChat').appendChild(card); $('#cpChat').scrollTop=1e9;
          card.querySelector('#capEdit').onclick=()=>bot("Sure — tell me what to change.");
          card.querySelector('#capSend').onclick=()=>{
            state.activeRequest = {
              id:'PRJ-'+Math.floor(1000+Math.random()*9000),
              name:(answers.brandName||answers[1]||'Maersk')+' — '+(answers[2]||'Fuel spend'),
              product:answers[0]||'Logistics optimisation', brand:answers.brandName||answers[1]||'Maersk',
              brandName:answers.brandName||null, brandSetup:answers.brandSetup||null,
              useCase:answers[2]||'Cut fuel spend', stageIdx:0, pending:null
            };
            card.querySelector('.cp-draft-f').innerHTML=`<span class="cp-created">${I.check} Request sent · ${state.activeRequest.id}</span>`;
            typing(()=>{
              bot(`Request <b>${state.activeRequest.id}</b> created. Watch it build on the canvas — you'll get a notification here whenever it needs a review.`);
              canvasNode('intent','Intent', state.activeRequest.name, NODE_META.intent, 'done');
              state.activeRequest.stageIdx = 1;
              runPipeline();
            },700);
          };
        });
      }
    }
    function askNewCustomerDetails(){
      typing(()=>{
        const b = bot("Since they're new to us, I'll need a couple of quick details so Experience Builder can brand the app correctly.");
        b.querySelector('.cp-bubble').appendChild(chips(['Sure, ask away','Skip for now'],(v,c)=>{
          me(v); c.remove();
          if(v==='Skip for now'){ answers.brandName=answers[1]; answers.brandSetup='Not provided — Experience Builder will use platform defaults'; ask(); return; }
          askCompanyName();
        }));
      });
    }
    function askCompanyName(){
      typing(()=>{
        const b = bot("What's the company's name?");
        b.querySelector('.cp-bubble').appendChild(chips(['Nordic Freight Co.','Meridian Manufacturing','Same as brand name above'],(v,c)=>{
          me(v); c.remove();
          answers.brandName = v==='Same as brand name above' ? answers[1] : v;
          askBrandAssets();
        }));
      });
    }
    function askBrandAssets(){
      typing(()=>{
        const b = bot("Do you have their logo or brand colours, or should Experience Builder start from platform defaults?");
        b.querySelector('.cp-bubble').appendChild(chips(['Use platform defaults','Match their website','I\u2019ll share assets later'],(v,c)=>{
          me(v); c.remove(); answers.brandSetup = v; ask();
        }));
      });
    }
    gate();
  }
}

/* rebuild the whole canvas from current stageIdx (used whenever the screen
   (re)opens on an existing request) */
function rebuildCanvas(){
  const r = state.activeRequest;
  canvasReset('Value pipeline');
  canvasLegend([['ai','Discovery'],['vad','VADs'],['tmpl','Template'],['proj','App']]);
  STAGES.forEach((s,i)=>{
    let st = i<r.stageIdx?'done':(i===r.stageIdx? (s.approve?'gate':'active') :'todo');
    canvasNode(s.key, s.label, s.micro, NODE_META[s.key]||NODE_META.intent, st);
  });
}

/* drive stages automatically; stop and show an approval card at a gate */
function runPipeline(){
  const r = state.activeRequest;
  const {bot} = chatBubbles();
  function tick(){
    if(r.stageIdx>=STAGES.length){ finishRequest(); return; }
    const stage = STAGES[r.stageIdx];
    if(!$('#cn-'+stage.key)) canvasNode(stage.key, stage.label, stage.micro, NODE_META[stage.key]||NODE_META.intent, stage.approve?'gate':'active');
    else setNode(stage.key, stage.approve?'gate':'active');

    if(stage.approve){
      const gatePersona = GATE_PERSONA[stage.approve];
      r.pending = { type:stage.approve, persona:gatePersona };
      refreshNotifBadge();
      if(gatePersona===state.persona){
        bot(`Reached <b>${stage.label}</b> — this needs your review.`);
        renderApprovalCard();
      } else {
        bot(`Reached <b>${stage.label}</b> — routed to <b>${TEAM_LABEL[stage.approve]}</b> for review. They'll get a notification.`);
      }
      return;
    }
    setTimeout(()=>{ commitStageYield(stage); setNode(stage.key,'done'); r.stageIdx++; tick(); }, 1050);
  }
  setTimeout(tick, 700);
}

/* the neutral "view and approve" action card — shown the moment a gate is
   reached, and again if the screen is reopened while still pending */
function renderApprovalCard(){
  const r = state.activeRequest;
  const a = APPROVALS[r.pending.type];
  setNode(STAGES[r.stageIdx].key, 'gate');
  const card = el(`<div class="cp-action">
    <div class="cp-action-h">${I.spark} ${a.title}</div>
    <p>${a.line}</p>
    <div class="cp-review">${a.items.map(it=>`<label class="rev-row"><input type="checkbox" checked><span>${it}</span><span class="rev-badge">${a.kind}</span></label>`).join('')}</div>
    <div class="cp-action-f"><button class="btn btn-secondary sm" id="apChanges">Request changes</button>
      <button class="btn btn-cp sm" id="apApprove">${I.check} ${a.cta}</button></div></div>`);
  $('#cpChat').appendChild(card); $('#cpChat').scrollTop=1e9;
  const {bot} = chatBubbles();
  card.querySelector('#apChanges').onclick=()=>bot(`Noted — tell me what to change and I'll send it back for revision.`);
  card.querySelector('#apApprove').onclick=()=>{
    card.querySelector('.cp-action-f').innerHTML=`<span class="cp-created">${I.check} Approved</span>`;
    const approvedStage = STAGES[r.stageIdx];
    commitStageYield(approvedStage);
    setNode(approvedStage.key,'done');
    r.pending=null; r.stageIdx++;
    refreshNotifBadge();
    const tail = r.stageIdx>=STAGES.length ? '.' : ' — continuing to the next step.';
    const msg = bot(`Approved`+tail);
    if(approvedStage.yields) msg.querySelector('.cp-bubble').appendChild(goToButton(approvedStage.yields));
    setTimeout(()=>runPipeline(), 850);
  };
}

/* commit a stage's artifacts to the libraries (AI-tagged) */
function commitStageYield(stage){
  if(stage.yields==='vad'){
    addRecord('vad',{name:'Reduced Fuel Spend from Route Optimisation', cat:'Operational Efficiency', dim:'Annual Fuel Savings ($)', unit:'US Dollar ($)', origin:'copilot'});
    addRecord('vad',{name:'Avoided Carbon Tax / Credit Revenue', cat:'Environmental Impact', dim:'Avoided Carbon Tax ($)', unit:'US Dollar ($)', origin:'copilot'});
    addRecord('data',{name:'Baseline Fuel Cost', type:'End-customer Input', kind:'NUMBER', origin:'copilot'});
    addRecord('data',{name:'Optimisation Rate', type:'Numeric Constant', kind:'NUMBER', origin:'copilot'});
  }
  if(stage.yields==='tmpl'){
    addRecord('tmpl',{name:'Logistics Value Story — Fuel', desc:'Copilot-assembled template ordering fuel-savings and carbon-avoidance VADs for logistics negotiations.', tags:['Logistics','Commercial','Fuel'], more:0, origin:'copilot'});
  }
  if(stage.yields==='proj'){
    addRecord('proj',{name:state.activeRequest.name, desc:state.activeRequest.product, created:'August 16, 2026', expire:'30', pub:true, status:'Delivered', origin:'copilot'});
  }
}

function finishRequest(){
  const {bot} = chatBubbles();
  const r = state.activeRequest;
  setNode('app','done');
  if(state.persona==='sales'){
    bot(`Your end-use app for <b>${r.name}</b> is built and delivered — it's in the Project Library, ready to run with the customer.`);
    r.notifyDone = null;
  } else {
    bot(`The end-use app for <b>${r.name}</b> is delivered. Sales has been notified.`);
    r.notifyDone = 'sales';
  }
  renderDeliveredCard();
  refreshNotifBadge();
}
function renderDeliveredCard(){
  const r = state.activeRequest;
  const newBtn = state.persona==='sales' ? `<button class="btn btn-cp sm" id="frNew">${I.spark} New request</button>` : '';
  const card = el(`<div class="cp-draft success">
    <div class="cp-draft-h">${I.check} End-use app delivered</div>
    <ul><li><b>Home · Input · Results</b> screens built</li><li>Branded to ${r.brandName||r.brand}${r.brandSetup?` <span class="st-muted" style="font-weight:400">(${r.brandSetup})</span>`:''}</li><li>Status — Delivered</li></ul>
    <div class="cp-draft-f"><button class="btn btn-cp-soft sm" id="frOpen">Open project</button>${newBtn}</div></div>`);
  $('#cpChat').appendChild(card); $('#cpChat').scrollTop=1e9;
  card.querySelector('#frOpen').onclick=()=>{ closeCopilot(); go('proj'); };
  const nb = card.querySelector('#frNew'); if(nb) nb.onclick=()=>{ state.activeRequest=null; drawScreen(false); };
}

/* ================================================== STUDIO COPILOT (side panel)
   Opened by: the "Studio Copilot" button on a library page (Product on VAD /
   Data Points, Solutions on Templates), or from inside the build-screen
   overlay (Solutions editing Home/Input/Results). No pipeline here — it's a
   focused, single-artifact guided chat docked to the right. */
function openStudioCopilot(scope){
  state.cpPanelOpen = true;
  state.cpPanelScope = scope;
  closeDealCopilot();            // never show both surfaces at once
  drawStudioPanel();
}
function closeStudioCopilot(){
  state.cpPanelOpen = false;
  const scrim = $('#cpScrim'), panel = $('#cpPanel');
  if(panel){ panel.classList.remove('in'); if(scrim) scrim.classList.remove('in'); setTimeout(()=>{ panel.remove(); if(scrim) scrim.remove(); },260); }
}

function drawStudioPanel(){
  let panel = $('#cpPanel');
  const scope = state.cpPanelScope;
  const s = CP_SCRIPT[scope];
  if(!panel){
    const scrim = el(`<div class="cp-scrim" id="cpScrim"></div>`);
    scrim.onclick = closeStudioCopilot;
    document.body.appendChild(scrim);
    panel = el(`<aside class="cp-panel" id="cpPanel">
      <header class="cp-head">
        <div class="cp-head-l"><span class="cp-avatar">${I.spark}</span>
          <div><b>Copilot</b><span id="cpPanelSub">${s.title}</span></div></div>
        <div class="cp-head-r">
          <button class="iconbtn cp-pipe" id="cpPanelPipe" title="View full screen">${I.flow}</button>
          <button class="iconbtn cp-x" id="cpPanelClose">${I.close}</button>
        </div>
      </header>
      <div class="cp-body" id="cpChat"></div>
      <div class="cp-inputbar"><input class="input cp-input" id="cpInput" placeholder="Message Copilot…"><button class="cp-send" id="cpSend">${I.send}</button></div>
    </aside>`);
    document.body.appendChild(panel);
    panel.querySelector('#cpPanelClose').onclick = closeStudioCopilot;
    panel.querySelector('#cpPanelPipe').onclick = ()=>{ closeStudioCopilot(); openDealCopilot(); };
    requestAnimationFrame(()=>{ scrim.classList.add('in'); panel.classList.add('in'); });
  } else {
    $('#cpPanelSub').textContent = s.title;
  }
  $('#cpChat').innerHTML = '';
  flowStudioCreate(scope);
}

/* the guided Q&A for one artifact — no canvas, just chat + a draft card */
function flowStudioCreate(scope){
  const s = CP_SCRIPT[scope];
  const {bot,me,typing,chips} = chatBubbles();
  let step=-1;
  function ask(){
    step++;
    if(step<s.steps.length){
      typing(()=>{ const st=s.steps[step]; const b=bot(st.q);
        b.querySelector('.cp-bubble').appendChild(chips(st.chips,(v,c)=>{ me(v); c.remove(); ask(); })); });
    } else {
      typing(()=>{
        bot(s.done);
        const isEdit = scope==='builder';
        const card = el(`<div class="cp-draft"><div class="cp-draft-h">${I.check} ${isEdit?'Change ready':'Draft ready'}</div>
          <ul>${s.summary.map(x=>`<li>${x}</li>`).join('')}</ul>
          <div class="cp-draft-f"><button class="btn btn-cp-soft sm" id="mcRefine">Refine</button><button class="btn btn-cp sm" id="mcCreate">${s.cta}</button></div></div>`);
        $('#cpChat').appendChild(card); $('#cpChat').scrollTop=1e9;
        card.querySelector('#mcCreate').onclick=()=>{
          card.querySelector('.cp-draft-f').innerHTML=`<span class="cp-created">${I.check} ${isEdit?'Applied':'Added to library'}</span>`;
          if(isEdit){
            bot(`Applied to the ${state.builderTab} screen. You can keep editing here, or close the panel.`);
            flashBuilderTab();
          } else {
            addRecord(scope, buildRecordFor(scope));
            const msg = bot(`Added to your library, tagged as Copilot-created. You can keep chatting here, or jump straight to it.`);
            msg.querySelector('.cp-bubble').appendChild(goToButton(scope));
          }
        };
        card.querySelector('#mcRefine').onclick=()=>bot(`Sure — tell me what to adjust.`);
      });
    }
  }
  bot(s.intro); ask(); wireInput(me);
}

/* ================================================== BUILD-SCREEN OVERLAY
   Lightweight "Experience Builder" surface — opened from the wrench icon on
   a Project Library row. Tabs: Home / Input / Results. Solutions can open
   Studio Copilot from here to request edits (branding, layout, copy). */
function openBuilder(projectName){
  state.builderOpen = true;
  state.builderProject = projectName;
  state.builderTab = 'home';
  drawBuilder();
}
function closeBuilder(){
  state.builderOpen = false;
  const ov = $('#builderOverlay');
  if(ov){ ov.classList.remove('in'); setTimeout(()=>ov.remove(),260); }
}
function drawBuilder(){
  let ov = $('#builderOverlay');
  if(!ov){
    ov = el(`<div class="builder-overlay" id="builderOverlay">
      <header class="bld-bar">
        <div class="bld-brand"><span class="cp-avatar" style="background:linear-gradient(135deg,var(--gm-green-6),var(--gm-green-8))">${I.screen}</span>
          <div><b>${state.builderProject}</b><span>Experience Builder · Home · Input · Results</span></div></div>
        <div class="bld-bar-r">
          <div class="bld-tabs" id="bldTabs"></div>
          <button class="btn btn-cp-soft sm" id="bldStudio"><span style="width:16px;height:16px;display:inline-flex">${I.spark}</span> Copilot</button>
          <button class="btn btn-cp-ghost sm" id="bldClose">${I.close} Close</button>
        </div>
      </header>
      <div class="bld-body" id="bldBody"></div>
    </div>`);
    document.body.appendChild(ov);
    ov.querySelector('#bldClose').onclick = closeBuilder;
    const studioBtn = ov.querySelector('#bldStudio'); if(studioBtn) studioBtn.onclick = ()=> (STUDIO_ACCESS[state.persona]||[]).includes('builder') ? openStudioCopilot('builder') : openDealCopilot();
    requestAnimationFrame(()=>ov.classList.add('in'));
  }
  const tabs = ov.querySelector('#bldTabs'); tabs.innerHTML='';
  [['home','Home'],['input','Input'],['results','Results']].forEach(([k,l])=>{
    const t = el(`<button class="bld-tab ${state.builderTab===k?'on':''}">${l}</button>`);
    t.onclick = ()=>{ state.builderTab=k; drawBuilder(); };
    tabs.appendChild(t);
  });
  const body = ov.querySelector('#bldBody');
  const mock = {
    home:{h:'Landing screen', d:'Product, use case, and brand intro — the first thing the customer sees.'},
    input:{h:'Inputs screen', d:'VADs from the template, arranged in negotiation order, collecting end-user inputs.'},
    results:{h:'Results screen', d:'KPIs, metrics, and calculated VAD values — the payoff screen.'},
  }[state.builderTab];
  body.innerHTML = `<div class="bld-canvas" id="bldCanvas"><div class="bld-mock"><b>${mock.h}</b><p>${mock.d}</p></div></div>`;
}
function flashBuilderTab(){
  const c = $('#bldCanvas'); if(!c) return;
  c.classList.add('flash'); setTimeout(()=>c.classList.remove('flash'), 900);
}

/* ------------------------------------------------------------------ boot */
if(window.__DEBUG){ window.DATA=DATA; window.state=state; window.STAGES=STAGES; }
renderShell();
