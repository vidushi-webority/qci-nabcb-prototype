/* ============================================================
   NABCB Portal Prototype — application logic
   ============================================================ */
const S = { role:'do', route:'dashboard', chatGroup:CHAT_GROUPS[0] };

const ROUTE_TITLE = {
  dashboard:'Dashboard', accredited:'Accredited List', applications:'Applications',
  'application':'Application Details', 'cab-profile':'CAB Profile', 'create-process':'Create Accreditation Process',
  'assessment-team':'Assessment Team & Man-Days', findings:'Findings · NC · Concern · Observation',
  recommendation:'Recommendation', agenda:'Agenda · ACM · MOM', finance:'Finance Console — Invoices & Payments',
  ledger:'CAB Ledger', certificate:'Certificate', 'chatbot-page':'Internal Discussions',
  roles:'Roles & Workflow Configuration', users:'User Management', audit:'Audit Log',
  notifications:'Notifications', 'payment-tracker':'Payment Tracker', profile:'My Profile',
};

/* ---------- helpers ---------- */
const $ = s => document.querySelector(s);
const el = (id) => document.getElementById(id);
function scheme(code){const s=SCHEMES.find(x=>x.code===code)||{code,color:'#888'};return `<span class="scheme-tag"><span class="scheme-dot" style="background:${s.color}"></span>${code}</span>`;}
function statusBadge(st){
  const m={'In Progress':'b-blue','With NO':'b-amber','Approved':'b-green','With CEO':'b-amber','NC Raised':'b-red','Unassigned':'b-grey',
    'Draft':'b-grey','Sent to NO':'b-blue','Mapped to Agenda':'b-purple','Pending':'b-amber','Paid':'b-green','Short-Paid':'b-red',
    'Bank Bypass':'b-purple','Bypassed':'b-purple','Selected':'b-blue','Partial':'b-amber','Open':'b-red','Responded':'b-blue','Noted':'b-grey'};
  return `<span class="badge2 ${m[st]||'b-grey'}">${st}</span>`;
}
function payBadge(p){const m={Paid:'b-green',Pending:'b-amber',Bypassed:'b-purple','Short-Paid':'b-red','Bank Bypass':'b-purple'};return `<span class="badge2 ${m[p]||'b-grey'}">${p}</span>`;}
function money(n){return '₹'+n.toLocaleString('en-IN');}
function toast(msg,ic='checkc'){const t=document.createElement('div');t.className='toast';t.innerHTML=icon(ic)+`<span>${msg}</span>`;el('toasts').appendChild(t);setTimeout(()=>{t.style.opacity='0';t.style.transition='.4s';setTimeout(()=>t.remove(),400);},2600);}
function closeModal(){el('modalRoot').innerHTML='';}
function modal(title,body,footer='',lg=false){
  el('modalRoot').innerHTML=`<div class="modal-bg" data-close="1"><div class="modal ${lg?'lg':''}">
    <div class="mh"><h3>${title}</h3><span class="x" data-close="1">${icon('x')}</span></div>
    <div class="mb">${body}</div>${footer?`<div class="mf">${footer}</div>`:''}</div></div>`;
}
function closeDrop(){el('dropRoot').innerHTML='';}

/* ============================================================
   INIT
   ============================================================ */
function init(){
  // inject icons into static shell tokens
  const app=el('app'); app.innerHTML=app.innerHTML.replace(/__IC_(\w+)__/g,(m,n)=>icon(n));
  // login features
  el('loginFeats').innerHTML=[
    ['layers','5 scheme-wise dashboard counters & pending-by-role counts'],
    ['switch','Multi-role users with role-switching & role-based access control'],
    ['invoice','In-portal Finance console: fees, invoices, short-payment, ledger'],
    ['gavel','Recommendation → Agenda → ACM → MOM → decision workflow'],
  ].map(([i,t])=>`<div class="feat">${icon(i,'sm')}<span>${t}</span></div>`).join('');
  // role picker
  el('rolePick').innerHTML=Object.entries(ROLES).map(([k,r])=>
    `<button data-login="${k}"><span class="chip">${r.short}</span><span class="rn">${r.name}</span><span class="rd">${r.desc}</span></button>`).join('');

  document.addEventListener('click',onClick);
  window.addEventListener('hashchange',router);
}

function login(role){
  S.role=role;
  el('login').classList.add('hidden'); el('app').classList.remove('hidden');
  renderNav(); setUser();
  location.hash='#/dashboard'; router();
  buildChat();
}
function logout(){
  closeDrop();
  el('app').classList.add('hidden'); el('login').classList.remove('hidden');
  location.hash='';
}
function setUser(){
  const r=ROLES[S.role]; const p=PROFILE[S.role]||{};
  el('avatar').textContent=r.short;
  el('whoName').textContent=p.name||r.name;
  el('whoRole').textContent=r.name;
}

/* ---------- nav ---------- */
function renderNav(){
  const groups=NAV[S.role]||[];
  el('nav').innerHTML=groups.map(([g,items])=>
    `<div class="grp">${g}</div>`+items.map(([route,label,ic,badge])=>
      `<a data-nav="${route}">${icon(ic)}<span>${label}</span>${badge?`<span class="badge">${badge}</span>`:''}</a>`).join('')
  ).join('');
}
function setActiveNav(){
  document.querySelectorAll('#nav a').forEach(a=>a.classList.toggle('active',a.dataset.nav===S.route));
}

/* ---------- router ---------- */
function router(){
  const h=location.hash.replace(/^#\//,'')||'dashboard';
  const [route,arg]=h.split('/');
  S.route=route;
  setActiveNav();
  const fn=VIEWS[route]||VIEWS.dashboard;
  el('view').innerHTML=fn(arg);
  // crumbs
  const title=ROUTE_TITLE[route]||'Dashboard';
  el('crumbs').innerHTML=`<a data-nav="dashboard">${icon('home','sm')} Home</a>`+
    (route!=='dashboard'?`<span class="sep">${icon('chev','sm')}</span><span class="cur">${title}</span>`:`<span class="sep">${icon('chev','sm')}</span><span class="cur">Dashboard</span>`);
  el('view').scrollTo?.(0,0); window.scrollTo(0,0);
  if(VIEW_AFTER[route]) VIEW_AFTER[route](arg);
}

/* ============================================================
   GLOBAL CLICK HANDLER
   ============================================================ */
function onClick(e){
  const t=e.target.closest('[data-login],[data-nav],[data-action],[data-close],[data-tab],[data-vp],[data-cg]');
  // close dropdowns when clicking outside
  if(!e.target.closest('#dropRoot,#userMenu,#notifBtn')) closeDrop();
  if(!t) return;

  if(t.dataset.close){closeModal();return;}
  if(t.dataset.login){login(t.dataset.login);return;}
  if(t.dataset.nav){location.hash='#/'+t.dataset.nav;return;}
  if(t.dataset.tab!==undefined){switchTab(t);return;}
  if(t.dataset.vp!==undefined){financeTab(t.dataset.vp);return;}
  if(t.dataset.cg!==undefined){S.chatGroup=t.dataset.cg;buildChat();return;}

  const a=t.dataset.action;
  if(!a) return;
  ACTIONS[a]?.(t,e);
}

/* ============================================================
   ACTIONS
   ============================================================ */
const ACTIONS={
  'toggle-user':()=>{
    const r=el('dropRoot');
    if(r.innerHTML){closeDrop();return;}
    const p=PROFILE[S.role]||{}; const ro=ROLES[S.role];
    r.innerHTML=`<div class="dropdown">
      <div class="usercard"><div class="avatar">${ro.short}</div><div><div class="ti" style="font-weight:700">${p.name||ro.name}</div><div class="tt">${p.desig||ro.name}</div></div></div>
      <div class="di" data-action="go-profile"><div class="ico">${icon('user','sm')}</div><div><div class="ti">My Profile</div><div class="tt">View & edit your details</div></div></div>
      <div class="di" data-action="switch-role-menu"><div class="ico">${icon('switch','sm')}</div><div><div class="ti">Switch Role</div><div class="tt">Change your active role view</div></div></div>
      <div class="di danger" data-action="logout"><div class="ico">${icon('logout','sm')}</div><div><div class="ti">Log out</div><div class="tt">End this session</div></div></div>
    </div>`;
  },
  'go-profile':()=>{closeDrop();location.hash='#/profile';},
  'switch-role-menu':()=>{
    const r=el('dropRoot');
    r.innerHTML=`<div class="dropdown"><div class="dh">Switch active role ${icon('switch','sm')}</div>`+
      Object.entries(ROLES).map(([k,ro])=>`<div class="di ${k===S.role?'':''}" data-action="switch-role" data-role="${k}">
        <div class="ico">${icon('user','sm')}</div><div><div class="ti">${ro.name}</div><div class="tt">${ro.desc}</div></div>
        ${k===S.role?icon('check','sm'):''}</div>`).join('')+`</div>`;
  },
  'switch-role':(t)=>{const k=t.dataset.role;closeDrop();if(k===S.role)return;
    S.role=k;renderNav();setUser();location.hash='#/dashboard';router();
    toast('Active role switched to '+ROLES[k].name,'switch');},
  'logout':()=>{logout();},
  'toggle-notifs':()=>{
    const r=el('dropRoot');if(r.innerHTML){closeDrop();return;}
    r.innerHTML=`<div class="dropdown"><div class="dh">Notifications <span class="linklike" data-nav="notifications">View all</span></div>`+
      NOTIFS.slice(0,4).map(n=>`<div class="di"><div class="ico">${icon(n.icon,'sm')}</div><div><div class="ti">${n.ti}</div><div class="tt">${n.tt}</div><div class="tt" style="margin-top:2px">${n.t}</div></div></div>`).join('')+`</div>`;
  },
  'search':()=>toast('Global search — type a CAB, application no. or invoice','search'),
  'view-app':(t)=>{location.hash='#/application/'+t.dataset.id;},
  'mark-complete':(t)=>{toast('Application '+t.dataset.id+' marked Completed · removed from active queues','checkc');},
  'bypass-pay':(t)=>{
    modal('Mark payment bypass',
      `<p>Mark <b>${t.dataset.id}</b> for payment bypass so DO scrutiny / registration is not blocked. Payment status stays visible for tracking.</p>
       <div class="form-row"><label>Reason</label><input class="f" placeholder="e.g. paid via bank transfer, awaiting reconciliation"></div>`,
      `<button class="btn" data-close="1">Cancel</button><button class="btn saffron" data-action="confirm-bypass" data-close="1">Confirm bypass</button>`);
  },
  'confirm-bypass':()=>toast('Payment bypass recorded · audit logged','shield'),
  'create-invoice':()=>{
    modal('Generate / edit draft invoice',
      `<div class="form-row"><label>CAB</label><select class="f"><option>Acme Certification Pvt Ltd</option><option>PowerCert India</option><option>GreenAudit LLP</option></select></div>
       <div class="form-row"><label>Fee Type</label><select class="f"><option>Application Fee</option><option>Assessment Fee</option><option>Scheme Review Fee</option><option>Findings Review Fee</option><option>Annual Fee</option></select></div>
       <div class="form-row"><label>CAB Category</label><select class="f"><option>IB — Inspection Body</option><option>CB — Certification Body</option><option>VVB — Validation/Verification</option></select></div>
       <div class="form-row"><label>Amount (excl. GST)</label><input class="f" value="50,000"></div>
       <div class="form-row"><label>GST</label><input class="f" value="18%"></div>
       <div class="form-row"><label>Invoice kind</label><select class="f"><option>Proforma Invoice</option><option>Tax Invoice</option></select></div>
       <div class="note">${icon('info','sm')} Total payable auto-calculated: <b>₹59,000</b>. Trigger is disabled once payment is completed.</div>`,
      `<button class="btn" data-close="1">Save draft</button><button class="btn primary" data-action="confirm-invoice" data-close="1">Generate invoice</button>`,true);
  },
  'confirm-invoice':()=>toast('Invoice generated & queued under Pending Invoices · audit logged','invoice'),
  'short-pay':()=>{
    modal('Short-payment demand',
      `<div class="form-row"><label>Fee Type</label><input class="f" value="Scheme Review Fee"></div>
       <div class="form-row"><label>Fee Amount (excl. GST)</label><input class="f" value="11,300"></div>
       <div class="form-row"><label>Invoice number</label><select class="f"><option>Use same invoice (PI-2026-0090)</option><option>Generate new invoice number</option></select></div>
       <div class="form-row"><label>Remarks</label><input class="f" placeholder="Balance against part payment received"></div>`,
      `<button class="btn" data-close="1">Cancel</button><button class="btn saffron" data-action="confirm-short" data-close="1">Raise demand</button>`);
  },
  'confirm-short':()=>toast('Short-payment demand added to Pending Invoices · audit logged','money'),
  'bank-bypass':()=>{
    modal('Bank-transfer bypass',
      `<p>Record an off-portal bank transfer against an invoice. Transaction details are stored in the payment tracker & ledger.</p>
       <div class="form-row"><label>Invoice</label><input class="f" value="TI-2026-0085"></div>
       <div class="form-row"><label>UTR / Ref no.</label><input class="f" placeholder="e.g. AXISR52026..."></div>
       <div class="form-row"><label>Amount received</label><input class="f" value="94,400"></div>`,
      `<button class="btn" data-close="1">Cancel</button><button class="btn primary" data-action="confirm-bank" data-close="1">Record transfer</button>`);
  },
  'confirm-bank':()=>toast('Bank transfer recorded & payment marked · audit logged','checkc'),
  'pay-now':()=>{modal('Pay via approved gateway',
     `<div class="center" style="padding:8px 0 4px">${icon('money','lg')}</div>
      <p class="center">You are paying <b>₹59,000</b> for <b>Application Fee (PI-2026-0091)</b> via the approved payment gateway.</p>
      <div class="note">${icon('info','sm')} Foreign CABs cannot pay without a system-generated invoice. Proforma invoice is downloadable before payment.</div>`,
     `<button class="btn" data-close="1">Cancel</button><button class="btn success" data-action="confirm-pay" data-close="1">Proceed to pay</button>`);},
  'confirm-pay':()=>toast('Payment successful · receipt generated · ledger updated','checkc'),
  'send-rec':(t)=>{toast('Recommendation '+(t.dataset.id||'')+' sent · routed per DO/NO rule · status updated','send');},
  'approve-mom':(t)=>{toast('MOM '+(t.dataset.id||'')+' approved · email with attachment sent to mapped recipients','gavel');},
  'reject-agenda':()=>{modal('Reject agenda item',`<div class="form-row"><label>Reason</label><textarea class="f" rows="3" placeholder="Capture rejection reason / comment"></textarea></div>`,`<button class="btn" data-close="1">Cancel</button><button class="btn danger" data-action="confirm-reject" data-close="1">Reject with reason</button>`);},
  'confirm-reject':()=>toast('Agenda item rejected with reason · captured & logged','x'),
  'announce':()=>toast('Decision announcement sent to CAB','send'),
  'add-finding':()=>{modal('Add finding',
     `<div class="form-row"><label>Type</label><select class="f"><option>NC</option><option>Concern</option><option>Observation</option></select></div>
      <div class="form-row"><label>Clause</label><input class="f" placeholder="e.g. 7.1.5"></div>
      <div class="form-row"><label>NC Raised</label><input class="f" placeholder="Statement"></div>
      <div class="note">${icon('info','sm')} Duplicate check runs across <b>Clause + NC Raised + Reference</b>, not reference number alone.</div>`,
     `<button class="btn" data-close="1">Cancel</button><button class="btn primary" data-action="confirm-finding" data-close="1">Save finding</button>`);},
  'confirm-finding':()=>toast('Finding saved · creator name recorded · reference is unique & non-editable','flag'),
  'withdraw-finding':(t)=>{modal('Withdraw / delete finding',`<p>Withdraw <b>${t.dataset.ref}</b>? This is permission-controlled and audit logged.</p><div class="form-row"><label>Reason</label><input class="f" placeholder="Reason for withdrawal"></div>`,`<button class="btn" data-close="1">Cancel</button><button class="btn danger" data-action="confirm-withdraw" data-close="1">Withdraw</button>`);},
  'confirm-withdraw':()=>toast('Finding withdrawn · reason & user captured in history','trash'),
  'toggle-chat':()=>{el('chatPanel').classList.toggle('hidden');if(!el('chatPanel').classList.contains('hidden'))buildChat();},
  'send-chat':()=>sendChat(),
  'save-generic':()=>toast('Changes saved','checkc'),
  'calc-manday':()=>toast('Man-days auto-calculated from assessor dates · total updated','clock'),
  'download':(t)=>toast('Downloading '+(t.dataset.name||'document')+' …','download'),
  'add-attendee':()=>toast('Recipient added to mapping (TO/CC configurable)','users'),
  // ---- User Management (System Admin only) ----
  'add-user':()=>{
    modal('Add user',
      `<div class="form-row"><label>Full name</label><input class="f" placeholder="e.g. R. Sinha"></div>
       <div class="form-row"><label>Email</label><input class="f" placeholder="name@qcin.org"></div>
       <div class="form-row"><label>Role group</label><select class="f"><option>CAB</option><option>Official</option><option>Committee</option><option>Assessor</option></select></div>
       <div class="form-row"><label>Assign role(s)</label><select class="f"><option>CAB User</option><option>Dealing Officer</option><option>Nodal Officer / PR</option><option>CEO / Convenor</option><option>Assessor (TL/TM)</option><option>ACM Chair / Member</option><option>Finance / Accounts</option></select></div>
       <div class="note">${icon('shield','sm')} Role-based access is applied on every screen, list & API. User creation is audit-logged.</div>`,
      `<button class="btn" data-close="1">Cancel</button><button class="btn primary" data-action="confirm-user" data-close="1">Create user</button>`);
  },
  'confirm-user':()=>toast('User created & invite email sent · audit logged','users'),
  'edit-user':(t)=>{
    modal('Edit user — '+(t.dataset.name||''),
      `<div class="form-row"><label>Full name</label><input class="f" value="${t.dataset.name||''}"></div>
       <div class="form-row"><label>Assigned roles</label><input class="f" value="${t.dataset.roles||''}"></div>
       <div class="form-row"><label>Status</label><select class="f"><option>Active</option><option>Inactive</option></select></div>`,
      `<button class="btn" data-close="1">Cancel</button><button class="btn primary" data-action="save-generic" data-close="1">Save changes</button>`);
  },
  'toggle-user-status':(t)=>toast('User "'+(t.dataset.name||'')+'" status updated · audit logged','checkc'),
  'reset-pw-user':(t)=>toast('Password reset link sent to '+(t.dataset.name||'the user'),'shield'),
  // ---- Profile ----
  'edit-profile':()=>{
    const p=PROFILE[S.role]||{};
    modal('Edit profile',
      `<div class="form-row"><label>Full name</label><input class="f" value="${p.name||''}"></div>
       <div class="form-row"><label>Email</label><input class="f" value="${p.email||''}"></div>
       <div class="form-row"><label>Phone</label><input class="f" value="${p.phone||''}"></div>
       <div class="form-row"><label>Designation</label><input class="f" value="${p.desig||''}"></div>
       <div class="form-row"><label>Location</label><input class="f" value="${p.loc||''}"></div>`,
      `<button class="btn" data-close="1">Cancel</button><button class="btn primary" data-action="save-generic" data-close="1">Save profile</button>`);
  },
  'change-pw':()=>{
    modal('Change password',
      `<div class="form-row"><label>Current password</label><input class="f" type="password" placeholder="••••••••"></div>
       <div class="form-row"><label>New password</label><input class="f" type="password" placeholder="••••••••"></div>
       <div class="form-row"><label>Confirm new password</label><input class="f" type="password" placeholder="••••••••"></div>
       <div class="note">${icon('shield','sm')} Sessions follow the existing portal login, logout & timeout policy.</div>`,
      `<button class="btn" data-close="1">Cancel</button><button class="btn primary" data-action="confirm-pw" data-close="1">Update password</button>`);
  },
  'confirm-pw':()=>toast('Password updated successfully','checkc'),
  'upload-avatar':()=>toast('Profile photo upload — choose an image','user'),
};

/* topbar buttons wiring (search/notif/roleswitch) handled via data-action added post-init */
function wireTopbar(){
  el('searchBtn').setAttribute('data-action','search');
  el('notifBtn').setAttribute('data-action','toggle-notifs');
  el('userMenu').setAttribute('data-action','toggle-user');
  el('logoutBtn').setAttribute('data-action','logout');
  el('chatFab').setAttribute('data-action','toggle-chat');
}

/* ============================================================
   VIEWS
   ============================================================ */
const VIEWS={};

VIEWS.dashboard=()=>DASH[S.role]?DASH[S.role]():DASH.generic();

/* ----- shared dashboard pieces ----- */
function counters(){
  return `<div class="grid g-5">`+SCHEMES.map(s=>`<div class="counter ${s.cls}"><div class="ico">${icon('award','lg')}</div><div class="v">${s.count.toLocaleString('en-IN')}</div><div class="l">${s.code} Accreditations</div></div>`).join('')+`</div>`;
}
function pendingRow(){
  return `<div class="card mt16"><div class="ch"><h3>Pending applications — grouped by current role</h3><span class="linklike" data-nav="applications">Open queue</span></div>
   <div class="cb"><div class="grid g-5">`+PENDING_BY_ROLE.map(p=>`<div class="pend"><div class="n">${String(p.n).padStart(2,'0')}</div><div class="t">${p.t}</div></div>`).join('')+`</div></div></div>`;
}
function appsTable(rows,opts={}){
  return `<div class="table-wrap"><table class="tbl"><thead><tr>
    <th>Application No.</th><th>CAB</th><th>Scheme</th><th>Type</th><th>Stage</th><th>Status</th><th>Payment</th><th>Actions</th></tr></thead><tbody>`+
    rows.map(a=>`<tr>
      <td class="mono"><span class="linklike" data-action="view-app" data-id="${a.id}">${a.id}</span></td>
      <td>${a.cab}</td><td>${scheme(a.scheme)}</td><td>${a.type}</td><td>${a.stage}</td>
      <td>${statusBadge(a.status)}</td><td>${payBadge(a.pay)}</td>
      <td><div class="actions">
        <button class="btn sm" data-action="view-app" data-id="${a.id}">${icon('eye','sm')}View</button>
        ${opts.bypass?`<button class="btn sm" data-action="bypass-pay" data-id="${a.id}">Bypass</button>`:''}
        ${opts.complete?`<button class="btn sm" data-action="mark-complete" data-id="${a.id}">Complete</button>`:''}
      </div></td></tr>`).join('')+`</tbody></table></div>`;
}

const DASH={};
DASH.admin=()=>`
  ${pageHead('Super Admin Dashboard','Accredited list, pending counts, users & audit at a glance')}
  ${counters()}
  ${pendingRow()}
  <div class="grid g-3 mt16">
    ${kpi('users','#143A6B','#eef3fb','248','Active portal users')}
    ${kpi('shield','#2e9e6b','#e7f5ee','1,932','Audit events (30d)')}
    ${kpi('award','#E8923B','#fdf0e0','3,015','Total live certificates')}
  </div>
  <div class="card mt16"><div class="ch"><h3>Recent applications</h3><span class="linklike" data-nav="accredited">Accredited list</span></div>
   <div class="cb flush">${appsTable(APPS.slice(0,5),{bypass:true,complete:true})}</div></div>`;

DASH.cab=()=>`
  ${pageHead('Welcome, Acme Certification Pvt Ltd','Your applications, payments and certificate')}
  <div class="grid g-4">
    ${kpi('file','#143A6B','#eef3fb','3','Active applications')}
    ${kpi('money','#E8923B','#fdf0e0','₹59,000','Outstanding')}
    ${kpi('award','#2e9e6b','#e7f5ee','2','Live certificates')}
    ${kpi('flag','#d8453b','#fdebe9','1','Open NC')}
  </div>
  <div class="grid g-2 mt16">
    <div class="card"><div class="ch"><h3>My applications</h3><button class="btn sm primary" data-action="save-generic">${icon('plus','sm')}New application</button></div>
     <div class="cb flush">${appsTable(APPS.filter(a=>a.cab.includes('Acme')||a.scheme==='QMS').slice(0,3))}</div></div>
    <div class="card"><div class="ch"><h3>Payment tracker</h3><span class="linklike" data-nav="payment-tracker">Open</span></div>
     <div class="cb">
       <div class="flex between aic" style="padding:6px 0;border-bottom:1px solid var(--line)"><span>PI-2026-0091 · Application Fee</span>${payBadge('Pending')}</div>
       <div class="flex between aic" style="padding:6px 0;border-bottom:1px solid var(--line)"><span>TI-2026-0088 · Assessment Fee</span>${payBadge('Paid')}</div>
       <div class="flex between aic" style="padding:6px 0"><span>Proforma invoice available</span><button class="btn sm" data-action="download" data-name="Proforma PI-2026-0091">${icon('download','sm')}Download</button></div>
       <button class="btn success mt16" style="width:100%" data-action="pay-now">${icon('money','sm')}Pay ₹59,000 via gateway</button>
     </div></div>
  </div>`;

DASH.do=()=>`
  ${pageHead('Dealing Officer Workspace','Pick from common pool, scrutinise, process findings & recommendations')}
  <div class="grid g-4">
    ${kpi('file','#143A6B','#eef3fb','8','In my queue')}
    ${kpi('flag','#d8453b','#fdebe9','5','Open findings')}
    ${kpi('clipboard','#3478c2','#e6f0fb','3','Recommendations')}
    ${kpi('clock','#E8923B','#fdf0e0','2','Awaiting man-days')}
  </div>
  ${pendingRow()}
  <div class="card mt16"><div class="ch"><h3>Application pool & my queue</h3>
     <div class="flex gap8"><button class="btn sm" data-action="save-generic">${icon('switch','sm')}Pick from pool</button><span class="linklike" data-nav="applications">Open all</span></div></div>
   <div class="cb flush">${appsTable(APPS.filter(a=>a.withRole==='do'||a.withRole==='pool'),{bypass:true,complete:true})}</div></div>`;

DASH.no=()=>`
  ${pageHead('Nodal Officer / PR','Review and forward recommendations to CEO / Convenor')}
  <div class="grid g-3">
    ${kpi('clipboard','#143A6B','#eef3fb','4','To review')}
    ${kpi('check','#2e9e6b','#e7f5ee','21','Forwarded (30d)')}
    ${kpi('file','#3478c2','#e6f0fb','12','In scheme')}
  </div>
  <div class="card mt16"><div class="ch"><h3>Recommendations awaiting your review</h3><span class="linklike" data-nav="recommendation">Open</span></div>
   <div class="cb flush">${recTable(RECS.filter(r=>r.status!=='Draft'))}</div></div>`;

DASH.ceo=()=>`
  ${pageHead('CEO / Convenor Dashboard','Recommendation routing, agenda, ACM & MOM')}
  ${counters()}
  ${pendingRow()}
  <div class="grid g-2 mt16">
    <div class="card"><div class="ch"><h3>Recommendations to route</h3><span class="linklike" data-nav="recommendation">Open</span></div><div class="cb flush">${recTable(RECS.filter(r=>r.owner==='ceo'))}</div></div>
    <div class="card"><div class="ch"><h3>Upcoming ACM — 24 Jun 2026</h3><span class="linklike" data-nav="agenda">Agenda</span></div>
     <div class="cb"><ul style="margin:0;padding-left:18px;line-height:1.9">${AGENDA.map(a=>`<li>${a.item} — ${statusBadge(a.status)}</li>`).join('')}</ul></div></div>
  </div>`;

DASH.assessor=()=>`
  ${pageHead('Assessor Workspace','Assignments, availability, man-days & team collaboration')}
  <div class="grid g-4">
    ${kpi('users','#143A6B','#eef3fb','2','Active assignments')}
    ${kpi('clock','#E8923B','#fdf0e0','8','Man-days (June)')}
    ${kpi('award','#2e9e6b','#e7f5ee','42','Events handled')}
    ${kpi('flag','#3478c2','#e6f0fb','3','Findings raised')}
  </div>
  <div class="card mt16"><div class="ch"><h3>My assessment assignments</h3><span class="linklike" data-nav="assessment-team">Team & man-days</span></div>
   <div class="cb flush">${appsTable(APPS.filter(a=>['QMS','FSMS'].includes(a.scheme)).slice(0,3))}</div></div>
  <div class="note mt16">${icon('msg','sm')} Team discussion is available for each assessment via the chatbot (bottom-right) — messages are role-restricted and history is preserved.</div>`;

DASH.acm=()=>`
  ${pageHead('Accreditation Committee','Agenda selection, approvals & MOM')}
  <div class="grid g-3">
    ${kpi('gavel','#143A6B','#eef3fb','4','Agenda items')}
    ${kpi('check','#2e9e6b','#e7f5ee','2','MOM approved')}
    ${kpi('clock','#E8923B','#fdf0e0','1','Partial / pending')}
  </div>
  <div class="card mt16"><div class="ch"><h3>ACM 24 Jun 2026 — agenda & MOM</h3><span class="linklike" data-nav="agenda">Open</span></div>
   <div class="cb flush">${agendaTable()}</div></div>`;

DASH.finance=()=>`
  ${pageHead('Finance / Accounts Console','Fees, invoices, payments, short-payment & CAB ledger')}
  <div class="grid g-4">
    ${kpiBig('₹8.4 L','Outstanding','enms')}
    ${kpiBig('₹62.1 L','Collected (FY)','fsms')}
    ${kpiBig('23','Pending invoices','ems')}
    ${kpiBig('06','Short-payments','qms')}
  </div>
  <div class="card mt16"><div class="ch"><h3>Recent invoices</h3><div class="flex gap8"><button class="btn sm primary" data-action="create-invoice">${icon('plus','sm')}New invoice</button><span class="linklike" data-nav="finance">Console</span></div></div>
   <div class="cb flush">${invoiceTable(INVOICES.slice(0,5))}</div></div>`;

DASH.generic=()=>`${pageHead('Dashboard','')}${counters()}`;

/* ----- Accredited List ----- */
VIEWS.accredited=()=>`
  ${pageHead('Accredited List','Five scheme-wise counters · history & role-based actions')}
  ${counters()}
  <div class="card mt16"><div class="ch"><h3>Accredited certificates & applications</h3>
    <div class="flex gap8"><input class="f" style="width:200px" placeholder="Search CAB / No."><button class="btn sm">${icon('search','sm')}</button></div></div>
   <div class="cb flush">${appsTable(APPS,{complete:true})}</div></div>
  <div class="note mt16">${icon('info','sm')} A <b>common unique CAB identifier</b> links all certificates of a CAB (e.g. NABCB-CAB-001248). Completed/closed applications are excluded from active queues; history remains viewable.</div>`;

/* ----- Applications ----- */
VIEWS.applications=()=>{
  const bypass=['admin','do'].includes(S.role);
  return `${pageHead('Applications','Pickup, scrutiny, registration — not blocked by pending payment')}
   <div class="card"><div class="ch"><h3>${S.role==='do'?'Common pool & my queue':'All applications'}</h3>
     <div class="flex gap8">${S.role==='do'?`<button class="btn sm primary" data-action="save-generic">${icon('plus','sm')}Pick from pool</button>`:''}<input class="f" style="width:180px" placeholder="Filter…"></div></div>
    <div class="cb flush">${appsTable(APPS,{bypass,complete:bypass})}</div></div>
   <div class="note mt16">${icon('shield','sm')} Payment is <b>not mandatory</b> to pick, scrutinise, validate or register an application where approved. Admin can mark <b>payment bypass</b>; status stays visible & every bypass is audit logged.</div>`;
};

/* ----- Application detail ----- */
VIEWS.application=(id)=>{
  const a=APPS.find(x=>x.id===id)||APPS[0];
  return `${pageHead('Application '+a.id,a.cab+' · '+a.type)}
   <div class="grid g-3">
     <div style="grid-column:span 2" class="card"><div class="ch"><h3>Application summary</h3>
        <div class="flex gap8">${['admin','do'].includes(S.role)?`<button class="btn sm" data-action="bypass-pay" data-id="${a.id}">Payment bypass</button><button class="btn sm" data-action="mark-complete" data-id="${a.id}">Mark complete</button>`:''}</div></div>
       <div class="cb">
         <div class="grid g-2">
           ${kv('CAB',a.cab)}${kv('Common CAB ID','NABCB-CAB-00'+a.id.split('-')[2])}
           ${kv('Scheme',scheme(a.scheme))}${kv('Process type',a.type)}
           ${kv('Current stage',a.stage)}${kv('Status',statusBadge(a.status))}
           ${kv('Currently with',a.with)}${kv('Payment',payBadge(a.pay))}
           ${kv('Submitted',a.submitted)}${kv('Assessment dates','Optional at creation')}
         </div>
       </div></div>
     <div class="card"><div class="ch"><h3>Workflow history</h3></div><div class="cb">
       <div class="tl">
         <div class="ev done"><div class="et">Submitted</div><div class="em">${a.submitted} · by CAB</div></div>
         <div class="ev done"><div class="et">Picked from pool</div><div class="em">by Dealing Officer</div></div>
         <div class="ev done"><div class="et">Scrutiny & registration</div><div class="em">payment pending — not blocked</div></div>
         <div class="ev"><div class="et">${a.stage}</div><div class="em">current stage</div></div>
       </div>
     </div></div>
   </div>
   <div class="tabs mt16"><div class="tab active" data-tab="t-form">Application Form</div><div class="tab" data-tab="t-annex">Annexures</div><div class="tab" data-tab="t-find">Findings</div><div class="tab" data-tab="t-pay">Payment</div></div>
   <div id="t-form" class="tabpane">${appFormPreview()}</div>
   <div id="t-annex" class="tabpane hidden">${annexPreview()}</div>
   <div id="t-find" class="tabpane hidden"><div class="card"><div class="cb flush">${findingsTable()}</div></div></div>
   <div id="t-pay" class="tabpane hidden">${payPreview(a)}</div>`;
};
function kv(k,v){return `<div style="padding:8px 0;border-bottom:1px solid var(--line)"><div class="muted" style="font-size:12px">${k}</div><div style="font-weight:600;margin-top:2px">${v}</div></div>`;}
function appFormPreview(){return `<div class="card"><div class="ch"><h3>Application form (simplified)</h3><span class="badge2 b-green">Auto-filled from CAB profile</span></div><div class="cb">
  <fieldset class="box"><legend>CAB details</legend>
    <div class="form-row"><label>Legal name</label><input class="f" value="Acme Certification Pvt Ltd"></div>
    <div class="form-row"><label>Common CAB ID</label><input class="f" value="NABCB-CAB-001248" readonly></div>
    <div class="form-row"><label>Client branch office <span class="hint">(new section)</span></label><input class="f" value="Pune, Bengaluru"></div></fieldset>
  <fieldset class="box"><legend>Scheme</legend>
    <div class="form-row"><label>Scheme <span class="hint">(NABCB-approved term)</span></label><input class="f" value="Quality Management Systems (QMS)"></div>
    <div class="form-row"><label>Sub-scheme</label><input class="f" value="ISO 9001:2015"></div></fieldset>
  <div class="note">${icon('info','sm')} Mandatory fields reduced; non-critical details moved to <b>Annexures</b>. Existing submitted data & history are preserved.</div>
  <div class="right mt16"><button class="btn primary" data-action="save-generic">${icon('check','sm')}Save</button></div></div></div>`;}
function annexPreview(){return `<div class="card"><div class="cb">
  <div class="flex between aic" style="padding:9px 0;border-bottom:1px solid var(--line)"><span>Annexure A — Scope details</span><button class="btn sm" data-action="download" data-name="Annexure A">${icon('download','sm')}</button></div>
  <div class="flex between aic" style="padding:9px 0;border-bottom:1px solid var(--line)"><span>Annexure B — Technical experts</span><button class="btn sm" data-action="download" data-name="Annexure B">${icon('download','sm')}</button></div>
  <div class="flex between aic" style="padding:9px 0"><span>Annexure C — Financial documents</span><button class="btn sm" data-action="download" data-name="Annexure C">${icon('download','sm')}</button></div></div></div>`;}
function payPreview(a){return `<div class="card"><div class="ch"><h3>Payment status</h3>${payBadge(a.pay)}</div><div class="cb">
  ${kv('Proforma invoice','PI-2026-0091 · ₹59,000')}${kv('Gateway','Approved payment gateway')}
  <div class="note mt16">${icon('shield','sm')} Operational processing continues regardless of pending payment; traceability is retained.</div></div></div>`;}

/* ----- CAB Profile ----- */
VIEWS['cab-profile']=()=>`
  ${pageHead('CAB Profile','Reusable profile & financial information for fee calculation')}
  <div class="tabs"><div class="tab active" data-tab="p-org">Organisation</div><div class="tab" data-tab="p-fin">Financials</div><div class="tab" data-tab="p-doc">Documents</div></div>
  <div id="p-org" class="tabpane"><div class="card"><div class="cb">
    <fieldset class="box"><legend>Organisation</legend>
      <div class="form-row"><label>Legal name</label><input class="f" value="Acme Certification Pvt Ltd"></div>
      <div class="form-row"><label>Common CAB ID</label><input class="f" value="NABCB-CAB-001248" readonly></div>
      <div class="form-row"><label>CAB category</label><select class="f"><option>CB — Certification Body</option><option>IB — Inspection Body</option><option>VVB — Validation/Verification</option></select></div>
      <div class="form-row"><label>SAARC country?</label><div class="switchbox"><div class="switch" id="sw-saarc"></div><span class="muted">Used for assessor man-day rate</span></div></div></fieldset>
    <div class="right"><button class="btn primary" data-action="save-generic">${icon('check','sm')}Save profile</button></div></div></div></div>
  <div id="p-fin" class="tabpane hidden"><div class="card"><div class="cb">
    <fieldset class="box"><legend>Financial information</legend>
      <div class="form-row"><label>Financial year</label><select class="f"><option>2025-26</option><option>2024-25</option><option>2023-24</option></select></div>
      <div class="form-row"><label>Turnover slab</label><select class="f"><option>₹2–10 Cr</option><option>&lt; ₹2 Cr</option><option>&gt; ₹10 Cr</option></select></div>
      <div class="form-row"><label>Income / Expenditure / Net</label><div class="flex gap8"><input class="f" placeholder="Income"><input class="f" placeholder="Expenditure"><input class="f" placeholder="Net profit"></div></div>
      <div class="form-row"><label>Currency</label><select class="f"><option>INR ₹</option><option>USD $</option></select></div></fieldset>
    <div class="note">${icon('info','sm')} Latest financial year appears first. If updated financials increase applicable fee, the system computes the difference and triggers Accounts for invoice generation.</div>
    <div class="right mt16"><button class="btn primary" data-action="save-generic">${icon('check','sm')}Update financials</button></div></div></div></div>
  <div id="p-doc" class="tabpane hidden"><div class="card"><div class="cb">
    <div class="flex between aic" style="padding:9px 0;border-bottom:1px solid var(--line)"><span>Audited financials 2024-25.pdf</span><span class="badge2 b-green">Verified</span></div>
    <div class="flex between aic" style="padding:9px 0"><span>GST certificate.pdf</span><span class="badge2 b-blue">Uploaded</span></div>
    <button class="btn mt16" data-action="save-generic">${icon('paperclip','sm')}Upload supporting document</button></div></div></div>`;

/* ----- Create Accreditation Process ----- */
VIEWS['create-process']=()=>`
  ${pageHead('Create Accreditation Process','Renamed from “Create Event” · breadcrumb-enabled')}
  <div class="card"><div class="cb">
    <fieldset class="box"><legend>Process details</legend>
      <div class="form-row"><label>Scheme</label><select class="f"><option>QMS</option><option>EMS</option><option>FSMS</option><option>EnMS</option><option>PCB</option></select></div>
      <div class="form-row"><label>Sub-scheme</label><select class="f"><option>ISO 9001</option><option>ISO 14001</option></select></div>
      <div class="form-row"><label>Accreditation Process Mode <span class="hint">(was “Event Mode”)</span></label><select class="f"><option>Initial</option><option>Reaccreditation</option><option>Scope Extension</option><option>TR</option></select></div>
      <div class="form-row"><label>CAB</label><select class="f"><option>Acme Certification Pvt Ltd</option><option>PowerCert India</option></select></div>
      <div class="form-row"><label>Assessment Start Date <span class="hint">(optional at this stage)</span></label><input class="f opt" type="text" placeholder="dd-mmm-yyyy"></div>
      <div class="form-row"><label>Assessment End Date <span class="hint">(optional at this stage)</span></label><input class="f opt" type="text" placeholder="dd-mmm-yyyy"></div>
      <div class="form-row"><label>Team Leader</label><select class="f"><option>Pre-designated TL only — Dr. R. Menon</option><option>A. Banerjee</option></select></div></fieldset>
    <div class="note">${icon('info','sm')} Event ID references removed; an alternative identifier preserves tracking. Process can be forwarded even with no data changes.</div>
    <div class="right mt16"><button class="btn" data-action="save-generic">Save draft</button> <button class="btn saffron" data-action="save-generic">${icon('send','sm')}Save &amp; Forward</button></div>
  </div></div>`;

/* ----- Assessment Team & Man-Days ----- */
VIEWS['assessment-team']=()=>`
  ${pageHead('Assessment Team & Man-Days','Availability, role hierarchy, auto man-day calculation & monitoring')}
  <div class="card"><div class="ch"><h3>Select assessors — Acme QMS Initial</h3><button class="btn sm primary" data-action="calc-manday">${icon('clock','sm')}Auto-calc man-days</button></div>
   <div class="cb flush"><div class="table-wrap"><table class="tbl"><thead><tr>
     <th>Assessor</th><th>Display role</th><th>Working role</th><th>Availability</th><th>Events handled</th><th>SAARC</th><th>Rate</th><th>Dates / man-days</th></tr></thead><tbody>`+
     ASSESSORS.map(a=>`<tr><td><b>${a.name}</b></td><td>${a.disp}</td><td><span class="badge2 b-blue">${a.work}</span></td>
       <td>${a.avail.includes('Available')?'<span class="badge2 b-green">'+a.avail+'</span>':'<span class="badge2 b-amber">'+a.avail+'</span>'}</td>
       <td class="mono">${a.events}</td><td>${a.saarc?'Yes':'No'}</td><td class="mono">${a.rate}</td>
       <td><input class="f" style="width:150px" placeholder="03–05 Jun · 3 MD"></td></tr>`).join('')+
     `</tbody></table></div></div></div>
  <div class="grid g-2 mt16">
    <div class="note">${icon('info','sm')} A TL may be downgraded to Assessor; an Assessor can’t be upgraded to TL unless pre-designated. Overlaps & availability conflicts are validated. Total man-days = sum of per-assessor allocations.</div>
    <div class="card"><div class="ch"><h3>Assessment Monitoring</h3><span class="badge2 b-purple">View-only role</span></div><div class="cb">
      <div class="tl"><div class="ev done"><div class="et">Team assigned</div><div class="em">8 man-days total</div></div>
      <div class="ev done"><div class="et">On-site assessment</div><div class="em">03–05 Jun 2026</div></div>
      <div class="ev"><div class="et">Findings & NC</div><div class="em">in progress · decline logs maintained</div></div></div></div></div>
  </div>`;

/* ----- Findings ----- */
VIEWS.findings=()=>`
  ${pageHead('Findings · NC · Concern · Observation','Unified flow with duplicate checks, creator visibility & audit')}
  <div class="card"><div class="ch"><h3>Findings — Acme QMS (App NABCB-QMS-1248)</h3><button class="btn sm primary" data-action="add-finding">${icon('plus','sm')}Add finding</button></div>
   <div class="cb flush">${findingsTable()}</div></div>
  <div class="legend mt16">
    <span>${icon('info','sm')} Duplicate check spans Clause + NC Raised + Reference</span>
    <span><span class="badge2 b-red">Major</span> upgrade/downgrade tracked</span>
    <span>Creator name shown in View & Download</span>
    <span>Reference number non-editable</span>
  </div>`;
function findingsTable(){
  const canEdit=['do','admin'].includes(S.role);
  return `<div class="table-wrap"><table class="tbl"><thead><tr><th>Reference</th><th>Type</th><th>Clause</th><th>Category</th><th>Status</th><th>Up/Downgrade</th><th>Created by</th><th>Actions</th></tr></thead><tbody>`+
    FINDINGS.map(f=>`<tr><td class="mono">${f.ref}</td>
      <td>${f.type==='NC'?'<span class="badge2 b-red">NC</span>':f.type==='Concern'?'<span class="badge2 b-amber">Concern</span>':'<span class="badge2 b-grey">Observation</span>'}</td>
      <td class="mono">${f.clause}</td><td>${f.cat}</td><td>${statusBadge(f.status)}</td><td>${f.state}</td><td>${f.creator}</td>
      <td><div class="actions"><button class="btn sm" data-action="download" data-name="${f.ref}">${icon('eye','sm')}View</button>
      ${canEdit?`<button class="btn sm danger" data-action="withdraw-finding" data-ref="${f.ref}">Withdraw</button>`:''}</div></td></tr>`).join('')+
    `</tbody></table></div>`;
}

/* ----- Recommendation ----- */
VIEWS.recommendation=()=>`
  ${pageHead('Recommendation','Draft → route (DO/NO rule) → CEO/Convenor · Initial / RA / Scope-Extension formats')}
  <div class="card"><div class="ch"><h3>Recommendations</h3>${['do','admin'].includes(S.role)?`<button class="btn sm primary" data-action="save-generic">${icon('plus','sm')}New (Draft)</button>`:''}</div>
   <div class="cb flush">${recTable(RECS)}</div></div>
  <div class="grid g-2 mt16">
    <div class="card"><div class="ch"><h3>Recommendation preview — REC-1248 (Initial)</h3><span class="badge2 b-grey">Times New Roman · 11 / 14</span></div>
     <div class="cb"><div style="font-family:'Times New Roman',serif;border:1px solid var(--line);border-radius:8px;padding:16px">
       <div style="font-size:14px;font-weight:700;text-align:center">RECOMMENDATION FOR ACCREDITATION</div>
       <p style="font-size:11px">Application No.: <b>NABCB-QMS-1248</b> &nbsp; Date: <b>20-Jun-2026</b></p>
       <p style="font-size:11px">Remark: The CAB <b>Acme Certification Pvt Ltd</b> is recommended for accreditation under QMS (ISO 9001:2015) subject to closure of NC-1248-01.</p></div></div></div>
    <div class="card"><div class="ch"><h3>Required fields by case</h3></div><div class="cb">
      ${kv('Initial','Application No. · Date · Remark')}
      ${kv('Reaccreditation (RA) / Scope Ext.','Application No. · Accreditation No. · Date · Remark')}
      <div class="note mt8">${icon('info','sm')} Routing: if DO = NO → forward to CEO/Convenor; else via NO. Mapped-to-Agenda status reflected automatically. Bold-only formatting in text areas.</div></div></div>
  </div>`;
function recTable(rows){
  const canRoute=['do','no','admin'].includes(S.role);
  return `<div class="table-wrap"><table class="tbl"><thead><tr><th>Rec No.</th><th>CAB</th><th>Scheme</th><th>Case type</th><th>Status</th><th>AC Date</th><th>Actions</th></tr></thead><tbody>`+
   rows.map(r=>`<tr><td class="mono">${r.id}</td><td>${r.cab}</td><td>${scheme(r.scheme)}</td><td>${r.type}</td><td>${statusBadge(r.status)}</td><td>${r.acDate}</td>
     <td><div class="actions"><button class="btn sm" data-action="download" data-name="${r.id}">${icon('eye','sm')}Preview</button>
     ${canRoute&&r.status==='Draft'?`<button class="btn sm primary" data-action="send-rec" data-id="${r.id}">${icon('send','sm')}Send</button>`:''}
     ${canRoute&&r.status==='Sent to NO'?`<button class="btn sm primary" data-action="send-rec" data-id="${r.id}">Forward to CEO</button>`:''}</div></td></tr>`).join('')+
   `</tbody></table></div>`;
}

/* ----- Agenda / ACM / MOM ----- */
VIEWS.agenda=()=>`
  ${pageHead('Agenda · ACM · MOM','Agenda selection, approval, MOM (full/partial) & decision announcement')}
  <div class="card"><div class="ch"><h3>ACM 24 Jun 2026 — Agenda</h3>
    <div class="flex gap8">${S.role==='acm'?`<button class="btn sm" data-action="reject-agenda">${icon('x','sm')}Reject item</button>`:''}<button class="btn sm primary" data-action="save-generic">${icon('plus','sm')}Add agenda</button></div></div>
   <div class="cb flush">${agendaTable()}</div></div>
  <div class="grid g-2 mt16">
    <div class="card"><div class="ch"><h3>MOM approval</h3><span class="badge2 b-amber">Full / partial</span></div><div class="cb">
      <div class="form-row"><label>Meeting Details <span class="hint">(was “Meeting Description”)</span></label><input class="f" value="ACM — 24 Jun 2026, 11:00 AM"></div>
      <div class="form-row"><label>Approval mode</label><select class="f"><option>Full approval (all items)</option><option>Partial approval (selected items)</option></select></div>
      <div class="note">${icon('info','sm')} If all items selected → comment optional. Partial → comment captured. Chair approval without team approval treats all member approvals per approved rule.</div>
      <div class="right mt16">${S.role==='acm'?`<button class="btn success" data-action="approve-mom" data-id="MOM-24JUN">${icon('gavel','sm')}Approve MOM</button>`:`<button class="btn primary" data-action="announce">${icon('send','sm')}Send decision to CAB</button>`}</div></div></div>
    <div class="card"><div class="ch"><h3>MOM recipient mapping</h3><button class="btn sm" data-action="add-attendee">${icon('plus','sm')}Add</button></div><div class="cb">
      <div class="flex wrap gap8">
        <span class="pill-input">Convener</span><span class="pill-input">ACM Members</span><span class="pill-input">DOs</span><span class="pill-input">PRs</span></div>
      <div class="note mt16">${icon('info','sm')} MOM approval email includes the MOM attachment. TO/CC mapping is configurable per workflow stage, role & scheme.</div></div></div>
  </div>`;
function agendaTable(){
  const isChair=S.role==='acm';
  return `<div class="table-wrap"><table class="tbl"><thead><tr><th>Agenda ID</th><th>Item</th><th>Recommendation</th><th>Selection</th><th>MOM</th><th>Actions</th></tr></thead><tbody>`+
   AGENDA.map(a=>`<tr><td class="mono">${a.id}</td><td>${a.item}</td><td class="mono">${a.rec}</td><td>${statusBadge(a.status)}</td><td>${statusBadge(a.mom)}</td>
     <td><div class="actions"><button class="btn sm" data-action="download" data-name="${a.id}">${icon('eye','sm')}View</button>
     ${isChair?`<button class="btn sm success" data-action="approve-mom" data-id="${a.id}">Approve</button><button class="btn sm danger" data-action="reject-agenda">Reject</button>`:''}</div></td></tr>`).join('')+
   `</tbody></table></div>`;
}

/* ----- Finance Console ----- */
VIEWS.finance=()=>`
  ${pageHead('Finance Console','Pending & completed invoices, payment tracker, short-payment, bank bypass')}
  <div class="grid" style="grid-template-columns:230px 1fr;align-items:start">
    <div class="vmenu" id="fin-menu">
      <div class="vp active" data-vp="pending">${icon('invoice','sm')}Pending Invoices<span class="badge">3</span></div>
      <div class="vp" data-vp="completed">${icon('check','sm')}Completed Invoices<span class="badge">2</span></div>
      <div class="vp" data-vp="tracker">${icon('money','sm')}Payment Tracker</div>
      <div class="vp" data-vp="short">${icon('alert','sm')}Short-Payment<span class="badge">1</span></div>
      <div class="vp" data-vp="bank">${icon('switch','sm')}Bank-Transfer Bypass</div>
      <div class="vp" data-vp="fees">${icon('layers','sm')}Fee Tables</div>
    </div>
    <div id="fin-body">${finPanel('pending')}</div>
  </div>`;
function financeTab(which){
  document.querySelectorAll('#fin-menu .vp').forEach(v=>v.classList.toggle('active',v.dataset.vp===which));
  el('fin-body').innerHTML=finPanel(which);
}
function finPanel(which){
  if(which==='pending') return `<div class="card"><div class="ch"><h3>Pending invoices</h3><button class="btn sm primary" data-action="create-invoice">${icon('plus','sm')}New invoice</button></div><div class="cb flush">${invoiceTable(INVOICES.filter(i=>i.status==='Pending'||i.status==='Short-Paid'),true)}</div></div>`;
  if(which==='completed') return `<div class="card"><div class="ch"><h3>Completed invoices</h3></div><div class="cb flush">${invoiceTable(INVOICES.filter(i=>i.status==='Paid'||i.status==='Bank Bypass'))}</div></div>`;
  if(which==='tracker') return `<div class="card"><div class="ch"><h3>Payment tracker — CAB-wise</h3><span class="linklike" data-nav="ledger">Open ledger</span></div><div class="cb flush">${invoiceTable(INVOICES)}</div>
     <div class="cb"><div class="note">${icon('info','sm')} Every invoice edit, payment trigger, short-payment, bank bypass & status change is audit logged. ERP touchpoints supported for invoice, receipt & ledger visibility where approved.</div></div></div>`;
  if(which==='short') return `<div class="card"><div class="ch"><h3>Short-payment handling</h3><button class="btn sm saffron" data-action="short-pay">${icon('plus','sm')}Raise demand</button></div><div class="cb">
     <p>Where payment received is less than invoice amount, capture <b>Fee Type, Amount (excl. GST), Invoice Type, Invoice Number</b> & Remarks. Choose to reuse the same invoice number or generate a new one. Short-payment entries appear under Pending Invoices.</p>
     ${invoiceTable(INVOICES.filter(i=>i.status==='Short-Paid'),true)}</div></div>`;
  if(which==='bank') return `<div class="card"><div class="ch"><h3>Bank-transfer bypass</h3><button class="btn sm primary" data-action="bank-bypass">${icon('plus','sm')}Record transfer</button></div><div class="cb">
     <p>Where a CAB has paid by bank transfer, Finance can bypass portal payment. Transaction details (UTR, amount, date) are stored in the payment tracker & ledger.</p>
     ${invoiceTable(INVOICES.filter(i=>i.status==='Bank Bypass'))}</div></div>`;
  if(which==='fees') return `<div class="card"><div class="ch"><h3>Approved fee tables — IB / CB / VVB</h3></div><div class="cb flush"><div class="table-wrap"><table class="tbl"><thead><tr><th>Category</th><th>Slab</th><th>Application</th><th>Assessment</th><th>Annual</th></tr></thead><tbody>`+
     FEE_TABLE.map(f=>`<tr><td>${f.cat}</td><td>${f.slab}</td><td class="mono">${f.app}</td><td class="mono">${f.assess}</td><td class="mono">${f.annual}</td></tr>`).join('')+`</tbody></table></div></div>
     <div class="cb"><div class="note">${icon('info','sm')} Fees auto-calculated for IB, CB & VVB by Indian turnover slabs & foreign CAB slabs. Supports Application, Assessment, Scheme Review, Findings Review (after iteration limit) & Annual fees.</div></div></div>`;
  return '';
}
function invoiceTable(rows,actions=false){
  const fin=S.role==='finance';
  return `<div class="table-wrap"><table class="tbl"><thead><tr><th>Invoice</th><th>CAB</th><th>Fee Type</th><th>Cat.</th><th>Amount</th><th>GST</th><th>Total</th><th>Kind</th><th>Status</th>${actions?'<th>Actions</th>':''}</tr></thead><tbody>`+
   rows.map(i=>{const tot=Math.round(i.amt*(1+i.gst/100));return `<tr><td class="mono">${i.no}</td><td>${i.cab}</td><td>${i.feeType}</td><td>${i.cat}</td><td class="mono">${money(i.amt)}</td><td>${i.gst}%</td><td class="mono"><b>${money(tot)}</b></td><td>${i.kind}</td><td>${statusBadge(i.status)}</td>
     ${actions?`<td><div class="actions"><button class="btn sm" data-action="create-invoice">${icon('edit','sm')}Edit</button>${fin?`<button class="btn sm primary" data-action="confirm-invoice">Collect</button>`:''}</div></td>`:''}</tr>`;}).join('')+
   `</tbody></table></div>`;
}

/* ----- CAB Ledger ----- */
VIEWS.ledger=()=>`
  ${pageHead('CAB Ledger','Proforma / Tax invoice, receipts & ledger — ERP-ready')}
  <div class="card"><div class="ch"><h3>Acme Certification Pvt Ltd — ledger</h3><div class="flex gap8"><button class="btn sm" data-action="download" data-name="Ledger statement">${icon('download','sm')}Statement</button></div></div>
   <div class="cb flush"><div class="table-wrap"><table class="tbl"><thead><tr><th>Date</th><th>Reference</th><th>Description</th><th>Debit</th><th>Credit</th><th>Balance</th></tr></thead><tbody>`+
   LEDGER.map(l=>`<tr><td>${l.date}</td><td class="mono">${l.ref}</td><td>${l.desc}</td><td class="mono">${l.dr?money(l.dr):'—'}</td><td class="mono">${l.cr?money(l.cr):'—'}</td><td class="mono"><b>${money(l.bal)}</b></td></tr>`).join('')+
   `</tbody></table></div></div></div>`;

/* ----- Payment Tracker (CAB view) ----- */
VIEWS['payment-tracker']=()=>`
  ${pageHead('Payment Tracker','Pending & outstanding payments, invoices & ledger')}
  <div class="grid g-4">
    ${kpiBig('₹59,000','Outstanding','enms')}${kpiBig('₹1.4 L','Paid (FY)','fsms')}${kpiBig('2','Pending invoices','ems')}${kpiBig('1','Proforma available','qms')}</div>
  <div class="card mt16"><div class="ch"><h3>My invoices</h3><button class="btn sm success" data-action="pay-now">${icon('money','sm')}Pay outstanding</button></div>
   <div class="cb flush">${invoiceTable(INVOICES.filter(i=>i.cab.includes('Acme')||i.no.includes('0091')))}</div></div>
  <div class="card mt16"><div class="ch"><h3>Ledger</h3><span class="linklike" data-nav="ledger">Full statement</span></div><div class="cb flush"><div class="table-wrap"><table class="tbl"><thead><tr><th>Date</th><th>Reference</th><th>Description</th><th>Debit</th><th>Credit</th><th>Balance</th></tr></thead><tbody>`+
   LEDGER.slice(0,4).map(l=>`<tr><td>${l.date}</td><td class="mono">${l.ref}</td><td>${l.desc}</td><td class="mono">${l.dr?money(l.dr):'—'}</td><td class="mono">${l.cr?money(l.cr):'—'}</td><td class="mono">${money(l.bal)}</td></tr>`).join('')+`</tbody></table></div></div></div>`;

/* ----- Certificate ----- */
VIEWS.certificate=()=>`
  ${pageHead('Certificate of Accreditation','Redesigned NABCB layout · common CAB identifier')}
  <div class="flex between aic" style="margin-bottom:14px"><div class="legend"><span>${icon('info','sm')} Updated layout, format & branding per NABCB-approved certificate</span></div>
    <button class="btn primary" data-action="download" data-name="Certificate QMS-001248">${icon('download','sm')}Download PDF</button></div>
  <div class="cert">
    <div class="inner">
      <div class="seal-lg">QCI</div>
      <h2>QUALITY COUNCIL OF INDIA</h2>
      <div class="org">National Accreditation Board for Certification Bodies (NABCB)</div>
      <div class="ct">CERTIFICATE OF ACCREDITATION</div>
      <div class="muted">This is to certify that</div>
      <div class="nm">Acme Certification Pvt. Ltd.</div>
      <div class="muted">is accredited for <b>Quality Management Systems (QMS)</b> — ISO/IEC 17021-1:2015</div>
      <div class="meta"><span>Unique CAB ID: NABCB-CAB-001248</span><span>Certificate No.: QMS-001248-2026</span></div>
      <div class="sign"><div>CEO, NABCB</div><div class="right">Valid up to: 31-Mar-2029</div></div>
    </div>
  </div>`;

/* ----- Roles & Workflow ----- */
VIEWS.roles=()=>`
  ${pageHead('Roles & Workflow Configuration','DO/NO/PR consolidation, multi-role & role-switching')}
  <div class="grid g-2">
    <div class="card"><div class="ch"><h3>Role matrix</h3></div><div class="cb">
      ${[['DO can pick from common pool',true],['DO = NO (same user) allowed',true],['PR role active',false],['NO approval required before CEO',true],['One user may hold multiple roles',true],['Role-switching enabled',true]].map(([t,on])=>
        `<div class="flex between aic" style="padding:9px 0;border-bottom:1px solid var(--outline)"><span>${t}</span><div class="switch ${on?'on':''}" data-action="save-generic"></div></div>`).join('')}
    </div></div>
    <div class="card"><div class="ch"><h3>Official users vs committee members</h3></div><div class="cb">
      <p class="muted">Maintained as separate role groups with independently configured access, responsibilities & workflow actions.</p>
      <div class="note">${icon('shield','sm')} Role-level access is enforced on all screens, buttons, lists, APIs, reports & workflow actions.</div>
      <button class="btn primary mt16" data-nav="users">${icon('users','sm')}Open User Management</button>
    </div></div>
  </div>`;

/* ----- User Management (System Admin only) ----- */
VIEWS.users=()=>{
  if(S.role!=='admin') return `${pageHead('User Management','Restricted')}
    <div class="card"><div class="cb center" style="padding:50px">
      <div style="width:60px;height:60px;border-radius:50%;background:var(--error-lt);color:var(--error);display:grid;place-items:center;margin:0 auto 16px">${icon('shield','lg')}</div>
      <h3>Restricted to System Administrator</h3>
      <p class="muted mt8">User management — creating users, assigning roles and activating/deactivating accounts — is available only to the System Administrator role.</p>
    </div></div>`;
  return `${pageHead('User Management','Create users, assign roles & control access — System Administrator only')}
   <div class="grid g-4" style="margin-bottom:16px">
     ${kpi('users','#1B84FF','#ECF3FF',String(MANAGED_USERS.length),'Total users')}
     ${kpi('check','#17C653','#EAFFF1',String(MANAGED_USERS.filter(u=>u.status==='Active').length),'Active')}
     ${kpi('shield','#F6B100','#FFF8DD','7','Role groups')}
     ${kpi('switch','#7239EA','#F1ECFD','3','Multi-role users')}
   </div>
   <div class="card"><div class="ch"><h3>Portal users</h3>
     <div class="flex gap8"><input class="f" style="width:200px" placeholder="Search user / role"><button class="btn sm primary" data-action="add-user">${icon('plus','sm')}Add user</button></div></div>
    <div class="cb flush"><div class="table-wrap"><table class="tbl"><thead><tr><th>User</th><th>Role group</th><th>Assigned role(s)</th><th>Status</th><th>Actions</th></tr></thead><tbody>`+
    MANAGED_USERS.map(u=>`<tr>
      <td><div class="flex aic gap8"><span class="initial-badge">${u.init}</span><b>${u.name}</b></div></td>
      <td>${u.group}</td><td>${u.roles}</td>
      <td>${u.status==='Active'?'<span class="badge2 b-green">Active</span>':'<span class="badge2 b-red">Inactive</span>'}</td>
      <td><div class="actions">
        <button class="btn sm" data-action="edit-user" data-name="${u.name}" data-roles="${u.roles}">${icon('edit','sm')}Edit</button>
        <button class="btn sm" data-action="reset-pw-user" data-name="${u.name}">${icon('shield','sm')}Reset PW</button>
        <button class="btn sm ${u.status==='Active'?'danger':'success'}" data-action="toggle-user-status" data-name="${u.name}">${u.status==='Active'?'Deactivate':'Activate'}</button>
      </div></td></tr>`).join('')+
    `</tbody></table></div></div></div>
   <div class="note mt16">${icon('shield','sm')} Every user create, role assignment and activate/deactivate action is <b>audit-logged</b>. Role-based access control governs all screens, buttons, lists & APIs.</div>`;
};

/* ----- Profile ----- */
VIEWS.profile=()=>{
  const p=PROFILE[S.role]||{}; const ro=ROLES[S.role];
  return `${pageHead('My Profile','Your account details, security & preferences')}
   <div class="profile-hero">
     <div class="avatar">${ro.short}</div>
     <div>
       <div class="pn">${p.name||ro.name}</div>
       <div class="pr">${p.desig||ro.name} · ${p.dept||''}</div>
       <div class="pmeta">
         <span>${icon('file','sm')} ${p.emp||'—'}</span>
         <span>${icon('bell','sm')} ${p.email||'—'}</span>
         <span>${icon('users','sm')} ${p.phone||'—'}</span>
         <span>${icon('home','sm')} ${p.loc||'—'}</span>
       </div>
     </div>
     <div style="margin-left:auto;position:relative;z-index:2" class="flex gap8">
       <button class="btn" style="background:rgba(255,255,255,.15);border-color:rgba(255,255,255,.3);color:#fff" data-action="upload-avatar">${icon('user','sm')}Photo</button>
       <button class="btn" style="background:#fff;border-color:#fff;color:var(--sidebar)" data-action="edit-profile">${icon('edit','sm')}Edit profile</button>
     </div>
   </div>
   <div class="tabs mt24"><div class="tab active" data-tab="pr-details">Details</div><div class="tab" data-tab="pr-security">Security</div><div class="tab" data-tab="pr-prefs">Preferences</div><div class="tab" data-tab="pr-activity">Activity</div></div>
   <div id="pr-details" class="tabpane">
     <div class="grid g-2">
       <div class="card"><div class="ch"><h3>Personal information</h3></div><div class="cb">
         <div class="detail-row"><span class="k">Full name</span><span class="v">${p.name||ro.name}</span></div>
         <div class="detail-row"><span class="k">Designation</span><span class="v">${p.desig||ro.name}</span></div>
         <div class="detail-row"><span class="k">Employee / Reg. ID</span><span class="v mono">${p.emp||'—'}</span></div>
         <div class="detail-row"><span class="k">Email</span><span class="v">${p.email||'—'}</span></div>
         <div class="detail-row"><span class="k">Phone</span><span class="v">${p.phone||'—'}</span></div>
       </div></div>
       <div class="card"><div class="ch"><h3>Organisation & role</h3></div><div class="cb">
         <div class="detail-row"><span class="k">Department</span><span class="v">${p.dept||'—'}</span></div>
         <div class="detail-row"><span class="k">Active role</span><span class="v"><span class="badge2 b-blue">${ro.name}</span></span></div>
         <div class="detail-row"><span class="k">Reports to</span><span class="v">${p.reports||'—'}</span></div>
         <div class="detail-row"><span class="k">Location</span><span class="v">${p.loc||'—'}</span></div>
         <div class="detail-row"><span class="k">Member since</span><span class="v">${p.joined||'—'}</span></div>
       </div></div>
     </div>
   </div>
   <div id="pr-security" class="tabpane hidden">
     <div class="grid g-2">
       <div class="card"><div class="ch"><h3>Password</h3></div><div class="cb">
         <p class="muted">Keep your account secure with a strong password. Sessions follow the portal login, logout & timeout policy.</p>
         <div class="detail-row"><span class="k">Password last changed</span><span class="v">14-May-2026</span></div>
         <button class="btn primary mt16" data-action="change-pw">${icon('shield','sm')}Change password</button>
       </div></div>
       <div class="card"><div class="ch"><h3>Sessions & access</h3></div><div class="cb">
         <div class="detail-row"><span class="k">Two-factor (OTP)</span><span class="v"><div class="switch on" data-action="save-generic"></div></span></div>
         <div class="detail-row"><span class="k">Session timeout</span><span class="v">30 minutes</span></div>
         <div class="detail-row"><span class="k">Last login</span><span class="v">Today · 09:42 · New Delhi</span></div>
         <div class="note mt16">${icon('shield','sm')} Critical actions on your account are audit-logged.</div>
       </div></div>
     </div>
   </div>
   <div id="pr-prefs" class="tabpane hidden">
     <div class="card"><div class="ch"><h3>Notification preferences</h3></div><div class="cb">
       ${[['Email notifications',true],['In-portal alerts',true],['MOM & decision announcements',true],['Payment & invoice reminders',S.role==='cab'||S.role==='finance'],['Weekly summary digest',false]].map(([t,on])=>
         `<div class="detail-row"><span class="k">${t}</span><span class="v"><div class="switch ${on?'on':''}" data-action="save-generic"></div></span></div>`).join('')}
       <div class="right mt16"><button class="btn primary" data-action="save-generic">${icon('check','sm')}Save preferences</button></div>
     </div></div>
   </div>
   <div id="pr-activity" class="tabpane hidden">
     <div class="card"><div class="ch"><h3>Recent activity</h3></div><div class="cb">
       ${[['Signed in','Today · 09:42'],['Updated notification preferences','Yesterday · 17:10'],['Viewed application NABCB-QMS-1248','Yesterday · 14:22'],['Changed password','14-May-2026 · 11:05'],['Profile details updated','02-May-2026 · 10:30']].map(a=>
         `<div class="flex between aic" style="padding:11px 0;border-bottom:1px solid var(--outline)"><span>${a[0]}</span><span class="muted">${a[1]}</span></div>`).join('')}
     </div></div>
   </div>`;
};

/* ----- Audit ----- */
VIEWS.audit=()=>`
  ${pageHead('Audit Log','Role-switch, user management, payment bypass, findings delete/withdraw, man-day & approvals')}
  <div class="card"><div class="ch"><h3>Critical actions</h3><div class="flex gap8"><input class="f" style="width:180px" placeholder="Filter action…"><button class="btn sm" data-action="download" data-name="Audit log">${icon('download','sm')}Export</button></div></div>
   <div class="cb">${AUDIT.map(a=>`<div class="audit-row"><span class="tag">${a.tag}</span><div><div style="font-weight:600">${a.who}</div><div class="muted">${a.d}</div></div><div class="muted" style="margin-left:auto;white-space:nowrap">${a.t}</div></div>`).join('')}</div></div>`;

/* ----- Notifications ----- */
VIEWS.notifications=()=>`
  ${pageHead('Notifications','Configurable templates & recipient mapping by stage, role, action & scheme')}
  <div class="card"><div class="cb">${NOTIFS.map(n=>`<div class="di" style="display:flex;gap:12px;padding:12px 0;border-bottom:1px solid var(--line)"><div class="ico" style="width:38px;height:38px;border-radius:9px;background:#eef3fb;color:var(--navy);display:grid;place-items:center;flex:none">${icon(n.icon)}</div><div><div style="font-weight:700">${n.ti}</div><div class="muted">${n.tt}</div></div><div class="muted" style="margin-left:auto">${n.t}</div></div>`).join('')}</div></div>
  <div class="note mt16">${icon('info','sm')} Templates revised per approved content; TO/CC logic configurable; mapping covers MOM approval, decision announcement & findings actions. Testable in non-production before go-live.</div>`;

/* ----- chatbot full page ----- */
VIEWS['chatbot-page']=()=>`
  ${pageHead('Internal Team Discussion Chatbot','Group & project discussions, document sharing, full history')}
  <div class="grid" style="grid-template-columns:240px 1fr;align-items:start">
    <div class="card"><div class="ch"><h3>Groups</h3></div><div class="cb" style="padding:8px">
      ${CHAT_GROUPS.map(g=>`<div class="vp ${g===S.chatGroup?'active':''}" data-cg="${g}" style="margin:4px 0;cursor:pointer">${icon('users','sm')}${g}</div>`).join('')}
      <button class="btn sm mt8" data-action="save-generic" style="width:100%">${icon('plus','sm')}New group</button></div></div>
    <div class="card"><div class="ch"><h3>${S.chatGroup}</h3><span class="badge2 b-green">Role-restricted · history preserved</span></div>
     <div class="cb" id="page-chat" style="max-height:440px;overflow:auto;display:flex;flex-direction:column;gap:10px;background:#f7f9fd"></div>
     <div class="chat-input" style="border-top:1px solid var(--line)"><input id="pageChatInput" placeholder="Message ${S.chatGroup}…"><button data-action="send-chat">${icon('send','sm')}</button></div></div>
  </div>`;

/* ============================================================
   AFTER-RENDER HOOKS
   ============================================================ */
const VIEW_AFTER={
  finance:()=>{},
  'chatbot-page':()=>renderChatInto('page-chat'),
  'cab-profile':()=>{const sw=el('sw-saarc');if(sw)sw.addEventListener('click',()=>sw.classList.toggle('on'));},
};

/* tabs */
function switchTab(t){
  const pane=t.dataset.tab;
  t.parentElement.querySelectorAll('.tab').forEach(x=>x.classList.toggle('active',x===t));
  // toggle panes that are siblings after the tabs bar
  document.querySelectorAll('.tabpane').forEach(p=>p.classList.add('hidden'));
  const target=el(pane); if(target)target.classList.remove('hidden');
}

/* ============================================================
   CHATBOT
   ============================================================ */
function buildChat(){
  const p=el('chatPanel');
  p.innerHTML=`<div class="ph"><span class="st"></span><b style="flex:1">Team Discussion</b><span class="x" data-action="toggle-chat" style="color:#fff">${icon('x','sm')}</span></div>
   <div class="chat-groups">${CHAT_GROUPS.map(g=>`<div class="cg ${g===S.chatGroup?'active':''}" data-cg="${g}">${g}</div>`).join('')}</div>
   <div class="chat-msgs" id="fab-chat"></div>
   <div class="chat-input"><input id="fabChatInput" placeholder="Message…"><button data-action="send-chat">${icon('send','sm')}</button></div>`;
  renderChatInto('fab-chat');
}
function renderChatInto(id){
  const box=el(id); if(!box) return;
  box.innerHTML=(CHAT[S.chatGroup]||[]).map(m=>`<div class="msg ${m.me?'me':'them'}">${m.me?'':`<div class="who">${m.who}</div>`}<div>${m.txt}</div>${m.att?`<div class="att">${icon('paperclip','sm')}${m.att}</div>`:''}</div>`).join('');
  box.scrollTop=box.scrollHeight;
}
function sendChat(){
  const inp=el('fabChatInput')||el('pageChatInput'); if(!inp||!inp.value.trim())return;
  (CHAT[S.chatGroup]=CHAT[S.chatGroup]||[]).push({who:'You',me:true,txt:inp.value.trim()});
  inp.value='';
  renderChatInto('fab-chat'); renderChatInto('page-chat');
  setTimeout(()=>{CHAT[S.chatGroup].push({who:ROLES[S.role].name,me:false,txt:'Noted — recorded in discussion history.'});renderChatInto('fab-chat');renderChatInto('page-chat');},700);
}

/* ============================================================
   small builders
   ============================================================ */
function pageHead(title,sub){return `<div class="page-head"><div><h1>${title}</h1>${sub?`<div class="sub">${sub}</div>`:''}</div></div>`;}
function kpi(ic,col,bg,v,l){return `<div class="kpi"><div class="ico" style="background:${bg};color:${col}">${icon(ic)}</div><div><div class="v">${v}</div><div class="l">${l}</div></div></div>`;}
function kpiBig(v,l,cls){return `<div class="counter ${cls}"><div class="v">${v}</div><div class="l">${l}</div></div>`;}

/* boot */
init();
wireTopbar();
/* deep-link: index.html?role=finance#/finance opens straight into a role */
(function(){
  const p=new URLSearchParams(location.search).get('role');
  const wanted=location.hash;
  if(p&&ROLES[p]){ login(p); if(wanted&&wanted!=='#/dashboard'){ location.hash=wanted; router(); } }
})();
