/* ============================================================
   NABCB Portal Prototype — mock data + icon set
   ============================================================ */

/* ---- inline SVG icons (Feather-style) ---- */
const ICONS = {
  grid:'<path d="M3 3h7v7H3zM14 3h7v7h-7zM14 14h7v7h-7zM3 14h7v7H3z"/>',
  list:'<path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/>',
  file:'<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6"/>',
  users:'<path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/>',
  user:'<path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>',
  cog:'<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/>',
  award:'<circle cx="12" cy="8" r="6"/><path d="M15.5 13.5L17 22l-5-3-5 3 1.5-8.5"/>',
  clipboard:'<path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><rect x="8" y="2" width="8" height="4" rx="1"/>',
  search:'<circle cx="11" cy="11" r="8"/><path d="M21 21l-4.35-4.35"/>',
  bell:'<path d="M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/>',
  msg:'<path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8z"/>',
  money:'<line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/>',
  invoice:'<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6M9 13h6M9 17h6M9 9h1"/>',
  shield:'<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>',
  alert:'<path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/>',
  check:'<path d="M20 6L9 17l-5-5"/>',
  checkc:'<path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><path d="M22 4L12 14.01l-3-3"/>',
  x:'<line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>',
  chev:'<path d="M9 18l6-6-6-6"/>',
  home:'<path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><path d="M9 22V12h6v10"/>',
  send:'<line x1="22" y1="2" x2="11" y2="13"/><path d="M22 2L15 22l-4-9-9-4z"/>',
  switch:'<path d="M17 1l4 4-4 4"/><path d="M3 11V9a4 4 0 0 1 4-4h14M7 23l-4-4 4-4"/><path d="M21 13v2a4 4 0 0 1-4 4H3"/>',
  eye:'<path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/>',
  edit:'<path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.12 2.12 0 0 1 3 3L12 15l-4 1 1-4z"/>',
  trash:'<path d="M3 6h18M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>',
  download:'<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="M7 10l5 5 5-5M12 15V3"/>',
  plus:'<line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>',
  info:'<circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/>',
  cal:'<rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/>',
  clock:'<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>',
  paperclip:'<path d="M21.44 11.05l-9.19 9.19a6 6 0 0 1-8.49-8.49l9.19-9.19a4 4 0 0 1 5.66 5.66l-9.2 9.19a2 2 0 0 1-2.83-2.83l8.49-8.48"/>',
  logout:'<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><path d="M16 17l5-5-5-5M21 12H9"/>',
  flag:'<path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z"/><line x1="4" y1="22" x2="4" y2="15"/>',
  layers:'<path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/>',
  gavel:'<path d="M14 13l-7 7M2 19l4 4M9 9l6 6M11 4l9 9-3 3-9-9z"/>',
  building:'<rect x="4" y="2" width="16" height="20" rx="1"/><path d="M9 22v-4h6v4M8 6h.01M12 6h.01M16 6h.01M8 10h.01M12 10h.01M16 10h.01M8 14h.01M12 14h.01M16 14h.01"/>',
};
function icon(name,cls=''){return `<svg class="ic ${cls}" viewBox="0 0 24 24">${ICONS[name]||''}</svg>`;}

/* ---- schemes ---- */
const SCHEMES = [
  {code:'QMS', name:'Quality MS',  color:'var(--qms)',  cls:'qms',  count:1248},
  {code:'EMS', name:'Environment MS',color:'var(--ems)',cls:'ems',  count:742},
  {code:'FSMS',name:'Food Safety MS',color:'var(--fsms)',cls:'fsms',count:531},
  {code:'EnMS',name:'Energy MS',  color:'var(--enms)', cls:'enms', count:318},
  {code:'PCB', name:'Product Cert',color:'var(--pcb)', cls:'pcb',  count:176},
];

/* ---- roles ---- */
const ROLES = {
  admin:   {name:'System Administrator', short:'SA', desc:'User management, accredited list, audit'},
  cab:     {name:'CAB User',          short:'CB', desc:'Applications, annexures, payments, certificates'},
  do:      {name:'Dealing Officer',   short:'DO', desc:'Pickup, scrutiny, findings, recommendation'},
  no:      {name:'Nodal Officer / PR',short:'NO', desc:'Review & forward recommendations'},
  ceo:     {name:'CEO / Convenor',    short:'CV', desc:'Approvals, agenda routing, MOM'},
  assessor:{name:'Assessor (TL/TM)',  short:'AS', desc:'Assessment, man-days, collaboration'},
  acm:     {name:'ACM Chair / Member',short:'AC', desc:'Agenda selection, MOM approval'},
  finance: {name:'Finance / Accounts',short:'FN', desc:'Fees, invoices, payment tracker, ledger'},
};

/* nav per role: [section,[items]] ; item=[route,label,icon,badge?] */
const NAV = {
  admin:[
    ['Overview',[['dashboard','Dashboard','grid'],['accredited','Accredited List','award'],['applications','Applications','file',12]]],
    ['Administration',[['roles','Roles & Workflow','switch'],['users','User Management','users'],['audit','Audit Log','shield']]],
    ['Records',[['certificate','Certificates','award'],['notifications','Notifications','bell',4]]],
  ],
  cab:[
    ['My Accreditation',[['dashboard','Dashboard','grid'],['applications','My Applications','file',3],['cab-profile','CAB Profile','building']]],
    ['Finance',[['payment-tracker','Payment Tracker','money',2],['certificate','My Certificate','award']]],
    ['Support',[['chatbot-page','Discussions','msg'],['notifications','Notifications','bell',2]]],
  ],
  do:[
    ['Workspace',[['dashboard','Dashboard','grid'],['applications','Application Pool','file',8],['create-process','Create Accreditation Process','layers']]],
    ['Processing',[['assessment-team','Assessment Team','users'],['findings','Findings / NC','flag',5],['recommendation','Recommendation','clipboard']]],
    ['More',[['payment-tracker','Payment Tracker','money'],['chatbot-page','Discussions','msg'],['notifications','Notifications','bell',6]]],
  ],
  no:[
    ['Workspace',[['dashboard','Dashboard','grid'],['recommendation','Recommendations','clipboard',4],['applications','Applications','file']]],
    ['More',[['audit','Audit Log','shield'],['notifications','Notifications','bell',3]]],
  ],
  ceo:[
    ['Overview',[['dashboard','Dashboard','grid'],['recommendation','Recommendation Routing','clipboard',5]]],
    ['Meetings',[['agenda','Agenda / ACM / MOM','gavel',3],['applications','Applications','file']]],
    ['More',[['notifications','Notifications','bell',7]]],
  ],
  assessor:[
    ['Assessment',[['dashboard','Dashboard','grid'],['assessment-team','My Assignments','users',2],['findings','Findings','flag']]],
    ['Collaborate',[['chatbot-page','Team Discussions','msg'],['notifications','Notifications','bell',1]]],
  ],
  acm:[
    ['Committee',[['dashboard','Dashboard','grid'],['agenda','Agenda & MOM','gavel',4]]],
    ['More',[['notifications','Notifications','bell',2]]],
  ],
  finance:[
    ['Finance Console',[['dashboard','Dashboard','grid'],['finance','Invoices & Payments','invoice',6]]],
    ['Records',[['ledger','CAB Ledger','money'],['audit','Audit Log','shield'],['notifications','Notifications','bell',3]]],
  ],
};

/* ---- applications ---- */
const APPS = [
  {id:'NABCB-QMS-1248',cab:'Acme Certification Pvt Ltd',scheme:'QMS',type:'Initial',stage:'Assessment',status:'In Progress',withRole:'do',with:'DO',pay:'Pending',submitted:'12-Mar-2026'},
  {id:'NABCB-EMS-0742',cab:'GreenAudit LLP',scheme:'EMS',type:'Reaccreditation',stage:'Recommendation',status:'With NO',withRole:'no',with:'NO / PR',pay:'Paid',submitted:'02-Feb-2026'},
  {id:'NABCB-FSMS-0531',cab:'SafeFood Assurance',scheme:'FSMS',type:'Initial',stage:'Scrutiny',status:'In Progress',withRole:'do',with:'DO',pay:'Bypassed',submitted:'21-Apr-2026'},
  {id:'NABCB-PCB-0176',cab:'EnviroTest Labs',scheme:'PCB',type:'Scope Extension',stage:'ACM / MOM',status:'Approved',withRole:'ceo',with:'Convenor',pay:'Paid',submitted:'08-Jan-2026'},
  {id:'NABCB-EnMS-0318',cab:'PowerCert India',scheme:'EnMS',type:'Initial',stage:'Registration',status:'In Progress',withRole:'do',with:'DO',pay:'Pending',submitted:'30-Apr-2026'},
  {id:'NABCB-QMS-1247',cab:'QualScore Pvt Ltd',scheme:'QMS',type:'Reaccreditation',stage:'Agenda',status:'With CEO',withRole:'ceo',with:'CEO',pay:'Paid',submitted:'15-Mar-2026'},
  {id:'NABCB-QMS-1240',cab:'TrustMark Bureau',scheme:'QMS',type:'Initial',stage:'Findings',status:'NC Raised',withRole:'do',with:'DO',pay:'Paid',submitted:'19-Feb-2026'},
  {id:'NABCB-EMS-0738',cab:'EcoVerify Services',scheme:'EMS',type:'Initial',stage:'Pickup',status:'Unassigned',withRole:'pool',with:'Common Pool',pay:'Pending',submitted:'05-May-2026'},
];

const PENDING_BY_ROLE = [
  {n:34,t:'With DO'},{n:12,t:'With NO / PR'},{n:8,t:'With CEO / Conv.'},{n:5,t:'With ACM'},{n:19,t:'With Finance'},
];

/* ---- assessors ---- */
const ASSESSORS = [
  {name:'Dr. R. Menon',disp:'Team Leader',work:'TL',avail:'Available',events:42,saarc:false,rate:'₹18,000/day'},
  {name:'S. Kulkarni',disp:'Assessor',work:'TM',avail:'On Assignment',events:31,saarc:false,rate:'₹14,000/day'},
  {name:'A. Banerjee',disp:'Team Leader',work:'TL',avail:'Available',events:55,saarc:false,rate:'₹18,000/day'},
  {name:'M. Iqbal',disp:'Assessor',work:'TM',avail:'Leave (3–6 May)',events:12,saarc:true,rate:'$220/day'},
  {name:'P. Sharma',disp:'Technical Expert',work:'TM',avail:'Available',events:8,saarc:false,rate:'₹12,000/day'},
];

/* ---- findings ---- */
const FINDINGS = [
  {ref:'NC-1248-01',type:'NC',clause:'7.1.5',status:'Open',creator:'Dr. R. Menon',cat:'Major',state:'—'},
  {ref:'NC-1248-02',type:'NC',clause:'8.5.1',status:'Responded',creator:'S. Kulkarni',cat:'Minor',state:'Downgraded'},
  {ref:'CN-1248-03',type:'Concern',clause:'9.2.2',status:'Open',creator:'Dr. R. Menon',cat:'—',state:'—'},
  {ref:'OB-1248-04',type:'Observation',clause:'6.1',status:'Noted',creator:'P. Sharma',cat:'—',state:'New'},
];

/* ---- recommendations ---- */
const RECS = [
  {id:'REC-1248',cab:'Acme Certification Pvt Ltd',scheme:'QMS',type:'Initial',status:'Draft',acDate:'—',owner:'do'},
  {id:'REC-0742',cab:'GreenAudit LLP',scheme:'EMS',type:'Reaccreditation',status:'Sent to NO',acDate:'18-Jun-2026',owner:'no'},
  {id:'REC-0176',cab:'EnviroTest Labs',scheme:'PCB',type:'Scope Extension',status:'Mapped to Agenda',acDate:'24-Jun-2026',owner:'ceo'},
  {id:'REC-1247',cab:'QualScore Pvt Ltd',scheme:'QMS',type:'Reaccreditation',status:'With CEO',acDate:'24-Jun-2026',owner:'ceo'},
];

/* ---- agenda / ACM / MOM ---- */
const AGENDA = [
  {id:'AG-24JUN-01',item:'Acme Certification — QMS Initial',rec:'REC-1248',status:'Selected',mom:'Pending'},
  {id:'AG-24JUN-02',item:'EnviroTest Labs — PCB Scope Ext.',rec:'REC-0176',status:'Approved',mom:'Approved'},
  {id:'AG-24JUN-03',item:'QualScore — QMS Reaccreditation',rec:'REC-1247',status:'Selected',mom:'Partial'},
];

/* ---- finance: invoices ---- */
const INVOICES = [
  {no:'PI-2026-0091',cab:'Acme Certification Pvt Ltd',feeType:'Application Fee',amt:50000,gst:18,status:'Pending',kind:'Proforma',cat:'IB'},
  {no:'TI-2026-0088',cab:'GreenAudit LLP',feeType:'Assessment Fee',amt:120000,gst:18,status:'Paid',kind:'Tax',cat:'CB'},
  {no:'PI-2026-0090',cab:'EnviroTest Labs',feeType:'Scheme Review Fee',amt:35000,gst:18,status:'Short-Paid',kind:'Proforma',cat:'VVB'},
  {no:'TI-2026-0085',cab:'QualScore Pvt Ltd',feeType:'Annual Fee',amt:80000,gst:18,status:'Bank Bypass',kind:'Tax',cat:'CB'},
  {no:'PI-2026-0092',cab:'PowerCert India',feeType:'Findings Review Fee',amt:25000,gst:18,status:'Pending',kind:'Proforma',cat:'IB'},
];

const FEE_TABLE = [
  {cat:'IB — Inspection Body',slab:'Turnover < ₹2 Cr',app:'₹25,000',assess:'₹14,000/man-day',annual:'₹40,000'},
  {cat:'CB — Certification Body',slab:'Turnover ₹2–10 Cr',app:'₹50,000',assess:'₹18,000/man-day',annual:'₹80,000'},
  {cat:'CB — Certification Body',slab:'Turnover > ₹10 Cr',app:'₹75,000',assess:'₹22,000/man-day',annual:'₹1,20,000'},
  {cat:'VVB — Validation/Verification',slab:'Foreign CAB',app:'$1,500',assess:'$220/man-day',annual:'$2,000'},
];

const LEDGER = [
  {date:'12-Mar-2026',ref:'PI-2026-0091',desc:'Application Fee — QMS Initial',dr:59000,cr:0,bal:59000},
  {date:'18-Mar-2026',ref:'RC-2026-0044',desc:'Payment received (Gateway)',dr:0,cr:59000,bal:0},
  {date:'02-Apr-2026',ref:'TI-2026-0088',desc:'Assessment Fee — 8 man-days',dr:141600,cr:0,bal:141600},
  {date:'09-Apr-2026',ref:'RC-2026-0051',desc:'Bank transfer (bypass)',dr:0,cr:141600,bal:0},
  {date:'21-Apr-2026',ref:'PI-2026-0090',desc:'Scheme Review Fee',dr:41300,cr:0,bal:41300},
  {date:'24-Apr-2026',ref:'RC-2026-0058',desc:'Part payment received',dr:0,cr:30000,bal:11300},
];

/* ---- notifications ---- */
const NOTIFS = [
  {icon:'gavel',ti:'MOM approved — ACM 24-Jun',tt:'EnviroTest Labs (PCB) decision ready to announce',t:'2h ago'},
  {icon:'invoice',ti:'Proforma invoice generated',tt:'PI-2026-0091 · Acme Certification · ₹59,000',t:'5h ago'},
  {icon:'flag',ti:'NC responded by CAB',tt:'NC-1248-02 downgraded to Minor',t:'1d ago'},
  {icon:'money',ti:'Short payment detected',tt:'EnviroTest Labs paid ₹30,000 of ₹41,300',t:'1d ago'},
  {icon:'users',ti:'Assessor declined assignment',tt:'M. Iqbal unavailable 3–6 May (logged)',t:'2d ago'},
];

/* ---- audit log ---- */
const AUDIT = [
  {tag:'USER-CREATED',who:'System Admin',t:'30-Jun 10:42',d:'New Official user "R. Sinha" created · role Dealing Officer assigned'},
  {tag:'PAYMENT-BYPASS',who:'Admin',t:'30-Jun 10:05',d:'SafeFood Assurance marked payment bypass for scrutiny'},
  {tag:'ROLE-SWITCH',who:'R. Menon',t:'29-Jun 17:20',d:'Switched active role Assessor → Team Leader'},
  {tag:'FINDING-WITHDRAW',who:'DO',t:'29-Jun 14:11',d:'Withdrew CN-1240-05 (duplicate clause) · reason captured'},
  {tag:'MAN-DAY-CHANGE',who:'DO',t:'28-Jun 12:00',d:'Acme QMS: man-days 6 → 8 (assessor dates revised)'},
  {tag:'BANK-BYPASS',who:'Finance',t:'28-Jun 11:30',d:'QualScore TI-2026-0085 marked bank-transfer received'},
  {tag:'APPROVAL',who:'ACM Chair',t:'24-Jun 16:00',d:'MOM partial approval — QualScore reaccreditation'},
];

/* ---- chat ---- */
const CHAT_GROUPS = ['ACM 24-Jun Team','Acme — QMS AT','Finance Desk','NABCB Officials'];
const CHAT = {
  'ACM 24-Jun Team':[
    {who:'A. Banerjee (Chair)',me:false,txt:'Agenda finalized. Please review item 2 before the meeting.'},
    {who:'DO Desk',me:false,txt:'MOM draft attached.',att:'MOM_24Jun_draft.pdf'},
    {who:'You',me:true,txt:'Reviewed. Approving item 2, partial on item 3.'},
  ],
  'Acme — QMS AT':[
    {who:'Dr. R. Menon (TL)',me:false,txt:'Closing NC-1248-01 once evidence is uploaded.'},
    {who:'You',me:true,txt:'CAB has responded — downgrading NC-1248-02 to minor.'},
  ],
  'Finance Desk':[
    {who:'Accounts',me:false,txt:'Short payment on PI-2026-0090. Raise demand or new invoice?'},
    {who:'You',me:true,txt:'Use same invoice number, capture remarks.'},
  ],
  'NABCB Officials':[
    {who:'Secretariat',me:false,txt:'Reminder: financial-year update window opens 1 Apr.'},
  ],
};

/* ---- per-role current-user profile ---- */
const PROFILE = {
  admin:   {name:'Rahul Verma',      email:'admin@qcin.org',        phone:'+91 98110 45231', desig:'System Administrator', dept:'NABCB IT',        emp:'QCI-IT-0012', loc:'QCI HQ, New Delhi', joined:'12-Mar-2021', reports:'Head of IT'},
  cab:     {name:'Acme Certification',email:'contact@acmecert.in',   phone:'+91 22 4512 8890', desig:'CAB Authorised Signatory', dept:'Acme Certification Pvt Ltd', emp:'NABCB-CAB-001248', loc:'Pune, Maharashtra', joined:'08-Jan-2020', reports:'—'},
  do:      {name:'R. Sinha',         email:'r.sinha@qcin.org',      phone:'+91 98188 22140', desig:'Dealing Officer', dept:'NABCB Operations', emp:'QCI-OPS-0245', loc:'QCI HQ, New Delhi', joined:'19-Jul-2022', reports:'Nodal Officer'},
  no:      {name:'A. Krishnan',      email:'a.krishnan@qcin.org',   phone:'+91 98110 77821', desig:'Nodal Officer / PR', dept:'NABCB Operations', emp:'QCI-OPS-0102', loc:'QCI HQ, New Delhi', joined:'02-Feb-2019', reports:'CEO / Convenor'},
  ceo:     {name:'Dr. S. Rao',       email:'ceo@qcin.org',          phone:'+91 98110 10001', desig:'CEO / Convenor', dept:'NABCB Secretariat', emp:'QCI-SEC-0001', loc:'QCI HQ, New Delhi', joined:'01-Apr-2017', reports:'Board'},
  assessor:{name:'Dr. R. Menon',     email:'r.menon@assessors.qcin.org', phone:'+91 99400 33120', desig:'Lead Assessor (TL)', dept:'Empanelled Assessors', emp:'NABCB-AS-0442', loc:'Chennai, Tamil Nadu', joined:'15-Sep-2018', reports:'Assessment Monitoring'},
  acm:     {name:'A. Banerjee',      email:'a.banerjee@acm.qcin.org', phone:'+91 98300 55471', desig:'ACM Chairperson', dept:'Accreditation Committee', emp:'NABCB-ACM-0071', loc:'Kolkata, West Bengal', joined:'22-Nov-2020', reports:'Convenor'},
  finance: {name:'Finance Desk',     email:'accounts@qcin.org',     phone:'+91 11 2337 8056', desig:'Finance / Accounts Officer', dept:'Finance & Accounts', emp:'QCI-FIN-0088', loc:'QCI HQ, New Delhi', joined:'10-Jun-2021', reports:'Deputy Director (F&A)'},
};

/* ---- managed users (System Admin only) ---- */
const MANAGED_USERS = [
  {name:'Acme Certification',   group:'CAB',        roles:'CAB User',            status:'Active',  key:'cab',     init:'AC'},
  {name:'R. Sinha',             group:'Official',   roles:'Dealing Officer',     status:'Active',  key:'do',      init:'RS'},
  {name:'A. Krishnan',          group:'Official',   roles:'Nodal Officer / PR',  status:'Active',  key:'no',      init:'AK'},
  {name:'Dr. S. Rao',           group:'Official',   roles:'CEO / Convenor',      status:'Active',  key:'ceo',     init:'SR'},
  {name:'Dr. R. Menon',         group:'Assessor',   roles:'Assessor (TL)',       status:'Active',  key:'assessor',init:'RM'},
  {name:'A. Banerjee',          group:'Committee',  roles:'ACM Chair · TL',      status:'Active',  key:'acm',     init:'AB'},
  {name:'Finance Desk',         group:'Official',   roles:'Finance / Accounts',  status:'Active',  key:'finance', init:'FD'},
  {name:'GreenAudit LLP',       group:'CAB',        roles:'CAB User',            status:'Inactive',key:'cab',     init:'GA'},
];
