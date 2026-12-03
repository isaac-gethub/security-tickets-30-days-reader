/* Batch 3: Résumé kit, Story bank, First-week playbook */
(function(){
var E=window.tkEsc,S=window.tkStore;
function cp(t,btn){var done=function(){var o=btn.textContent;btn.textContent='Copied';setTimeout(function(){btn.textContent=o},1200)};
  try{navigator.clipboard.writeText(t).then(done,function(){fb()})}catch(e){fb()}
  function fb(){var a=document.createElement('textarea');a.value=t;document.body.appendChild(a);a.select();try{document.execCommand('copy')}catch(e){}document.body.removeChild(a);done()}}
/* ---------- Résumé kit ---------- */
var RB=[
['Authorization troubleshooting','Diagnosed missing-authorization errors using SU53, ST01 and STAUTHTRACE in a hands-on SAP S/4HANA training lab, and corrected the cause in the role instead of widening access.'],
['Roles','Built and changed single, derived and composite roles in PFCG, maintaining SU24 proposals, in a 30-day hands-on lab on a live SAP system.'],
['Fiori','Configured Fiori launchpad access (catalogs, groups, spaces and pages) and traced app start failures to OData service activation and SICF nodes in a training lab.'],
['GRC Access Control','Worked access requests, risk analysis and emergency access (firefighter) scenarios in SAP GRC Access Control in a guided lab environment.'],
['Segregation of duties','Analysed segregation of duties conflicts and practised choosing between remediation and a documented mitigating control in lab scenarios.'],
['Audit support','Prepared access evidence and decision records for user access review and audit-style requests in practice scenarios.'],
['Production support','Worked 15 realistic support tickets against an SLA clock, writing resolution notes with evidence, root cause and escalation points.'],
['Incident handling','Practised read-only evidence collection from the security audit log and change documents, building a factual timeline for an incident lead.'],
['SSO and certificates','Practised diagnosing single sign-on failures caused by certificate expiry and the steps to renew trust safely.'],
['Change control','Practised role transports, import checks, go-live security sign-off criteria and hypercare triage.']
];
var LI=[
['Headline','SAP Security and GRC Support Consultant (S/4HANA, Fiori, GRC Access Control) | Completed 30-day hands-on lab training'],
['About, short','I support SAP security the way production teams need it done: find the missing authorization, fix it in the role, prove it worked and leave an audit trail. I completed a 30-day hands-on programme on a live SAP system covering PFCG roles, Fiori access, GRC Access Control, SoD, emergency access and support tickets. I am looking for a junior or mid-level SAP security or support role.'],
['Skills to add','SAP Security; SAP GRC Access Control; PFCG; SU24; SAP Fiori; Segregation of Duties; User Access Management; SAP S/4HANA; IT General Controls; Incident Support']
];
window.TKM.push({id:'cv',label:'Résumé kit',
 html:function(){
  var h='<div class="box"><h2>Résumé and LinkedIn kit</h2><p class="muted">Ready-to-use wording drawn from the course. Each line names the lab honestly, because interviewers ask about it and you must be able to explain every word.</p><div class="warn"><b>Honesty rules.</b> Say "in a hands-on lab" or "in a training lab". Do not claim client or employer experience you do not have. Do not add numbers you cannot defend. Be ready to walk through any line on your résumé step by step.</div></div>';
  h+='<div class="box"><h2>Résumé bullets</h2>';
  RB.forEach(function(b,i){h+='<h3>'+E(b[0])+'</h3><div class="ans" id="rb'+i+'">'+E(b[1])+'</div><button class="b alt" type="button" data-c="rb'+i+'">Copy</button>'});
  h+='<div><button class="b" type="button" data-all="1">Copy all bullets</button></div></div>';
  h+='<div class="box"><h2>LinkedIn</h2>';
  LI.forEach(function(b,i){h+='<h3>'+E(b[0])+'</h3><div class="ans" id="li'+i+'">'+E(b[1])+'</div><button class="b alt" type="button" data-c="li'+i+'">Copy</button>'});
  h+='</div><div class="box"><h2>Projects section</h2><div class="ans" id="pj">Thirty Days in the Trenches (TIB Systems LLC). A 30-day hands-on SAP security and GRC support programme on a live SAP system: 168 lab steps with evidence, 15 simulated support tickets with SLA clocks, and daily interview practice.</div><button class="b alt" type="button" data-c="pj">Copy</button></div>';
  return h},
 init:function(r){r.onclick=function(e){var b=e.target.closest('button');if(!b)return;
  if(b.getAttribute('data-c')){cp(r.querySelector('#'+b.getAttribute('data-c')).textContent,b)}
  else if(b.getAttribute('data-all')){cp(RB.map(function(x){return '• '+x[1]}).join('\n'),b)}}}});
/* ---------- Story bank ---------- */
var ST=[
['Pressure','Tell me about a time you worked under pressure.','Production goods receipts failed and a developer demanded SAP_ALL (lab ticket T03).','Keep the urgent fix safe and controlled.','I confirmed an incident reference, raised an emergency access request with a reason, and got the controller to approve a time-limited window. I did not share any password or grant SAP_ALL.','The fix happened inside the hour, the activity was logged and reviewed afterwards, and nothing had to be undone.'],
['Pushback','Tell me about a time you disagreed with a senior person.','A manager asked me to push through an access request with a segregation of duties conflict (T06).','Protect the control without blocking the business.','I explained the risk in plain words (one person could create and pay a fake vendor), and I offered three options: split the functions, give one function only, or use a mitigating control with the risk owner.','The manager chose to split the work, the request went through without a conflict, and the decision was recorded.'],
['Mistake or learning','Tell me about a time something went wrong, and what you did.','A fix I expected to work did not arrive in production because the transport was released but not imported (T12).','Find why the fix did not land.','I checked the import queue and log instead of editing the role in production, got the import scheduled through change control, and confirmed with a user.','The access worked the next morning and I added the missed step to the checklist so it would not happen again.'],
['Ownership','Tell me about a time you took ownership of a problem.','Nightly job ZFIN_CLOSE failed before month end close (T05).','Fix the cause before 08:00 without weakening security.','I read the job log, found the step user and missing authorization, fixed the role through the approved route, reran the job and told operations.','The job finished before the deadline, and I refused to run it under a personal ID, which would have hidden the problem.'],
['Communication','Tell me about a time you explained something technical to a non-technical person.','A user kept getting a no-authorization message and could not say what was wrong (T01).','Get a precise cause from a vague complaint.','I asked her to run SU53 right after the error and send a screenshot, and I explained in plain words what the screen showed.','We found the missing company code value in minutes and she could confirm the fix herself.'],
['Integrity','Tell me about a time you were tempted to take a shortcut.','A hypercare surge of 38 access-denied calls led to a request to hand out a temporary super role (T15).','Stop the calls without removing the control.','I grouped the calls, traced two users, and found one missing value in one role. I declined the blanket role and explained why.','One central fix stopped the calls and the lesson went on the post-go-live list.'],
['Teamwork','Tell me about a time you worked with other teams.','An SSO outage hit every user after a certificate expired (T08).','Restore sign-in safely with the identity team.','I scoped the impact, read the exact error, checked certificate validity, and worked with the identity team to exchange the certificate through an emergency change, with an admin logon path kept open.','A pilot user signed in first, then everyone, and we set expiry reminders so it would not repeat.'],
['Handling ambiguity','Tell me about a time you had to act with incomplete information.','A manager reported possible bank detail fraud and asked me to delete the change and lock the user (T09).','Find the facts without destroying evidence.','I worked read-only: vendor change documents and the audit log, saved extracts, built a timeline and sent it to the incident lead, who decided on the lock.','The facts were preserved for an investigation, and I did not claim to know who did it.']
];
window.TKM.push({id:'story',label:'Story bank',
 html:function(){
  var my=S.get('mystory',{s:'',t:'',a:'',r:''});
  var h='<div class="box"><h2>Interview stories (STAR)</h2><p class="muted">Behavioural questions ask for a story. Each one below uses a lab ticket from the Ticket simulator, so you can tell it truthfully as a training-lab story: start with "In my training lab...". Practise each aloud in about 90 seconds.</p></div>';
  ST.forEach(function(x,i){h+='<div class="box"><span class="chip">'+E(x[0])+'</span><h3>'+E(x[1])+'</h3><details><summary><b>Show the story</b></summary><p><b>Situation.</b> '+E(x[2])+'</p><p><b>Task.</b> '+E(x[3])+'</p><p><b>Action.</b> '+E(x[4])+'</p><p><b>Result.</b> '+E(x[5])+'</p></details></div>'});
  h+='<div class="box"><h2>Write your own</h2><p class="muted">Use a real experience from your past work or study. Saved on this device only.</p><label>Situation</label><textarea id="ms" style="min-height:70px">'+E(my.s)+'</textarea><label>Task</label><textarea id="mt" style="min-height:70px">'+E(my.t)+'</textarea><label>Action (what YOU did)</label><textarea id="ma" style="min-height:90px">'+E(my.a)+'</textarea><label>Result</label><textarea id="mr" style="min-height:70px">'+E(my.r)+'</textarea><div class="muted" id="sv"></div></div>';
  return h},
 init:function(r){var f=['ms','mt','ma','mr'],k=['s','t','a','r'];f.forEach(function(id,i){r.querySelector('#'+id).oninput=function(){var o=S.get('mystory',{});o[k[i]]=this.value;S.set('mystory',o);r.querySelector('#sv').textContent='Saved on this device'}})}});
/* ---------- First-week playbook ---------- */
var PB=[
['Before day 1',['Ask who your manager, your buddy and the escalation contact are','Ask for the list of systems you will support and your own user IDs','Ask how tickets arrive, the SLA times and who approves access']],
['Day 1',['Confirm you can log on to every system you were promised','Read the access request and emergency access procedures before touching anything','Write down the system IDs, clients and the transaction codes your team uses most','Ask to shadow a live ticket from start to finish']],
['Day 2',['Handle one small ticket with your buddy watching','Check your resolution note against the team template','Learn where change requests and transports are tracked']],
['Day 3',['Take two tickets alone and ask before any change you are unsure of','Find how emergency access is approved and who reviews it','Start a personal runbook of the fixes you used']],
['Day 4',['Learn the audit and review calendar (access reviews, SOX evidence)','Find the open incidents and what is waiting on you','Ask what a good week looks like to your manager']],
['Day 5',['Review your week with your manager: what went well, what to improve','Update your runbook and your list of questions','Check that every change you made has a ticket and a note']]
];
var ASK=['Who approves access requests for this area, and who is the backup?','What are the three most common tickets in this team?','Which changes need a transport and a change approval, and which do not?','What would make you say I did well after 30 days?'];
var SB='Situation: what happened, for whom and since when.\nBackground: what I checked and what I found (with evidence).\nAssessment: what I think the cause is and how sure I am.\nRecommendation: what I did or what I need from you, and by when.';
window.TKM.push({id:'pb',label:'First-week playbook',
 html:function(){
  var ck=S.get('pb',{});
  var h='<div class="box"><h2>Your first week on the job</h2><p class="muted">Tick items as you complete them. Saved on this device.</p></div>';
  PB.forEach(function(p,i){h+='<div class="box"><h3>'+E(p[0])+'</h3>'+p[1].map(function(t,j){var id=i+'_'+j;return '<label style="display:block;margin:6px 0"><input type="checkbox" data-k="'+id+'"'+(ck[id]?' checked':'')+'> '+E(t)+'</label>'}).join('')+'</div>'});
  h+='<div class="box"><h2>Questions to ask in the first month</h2><ul>'+ASK.map(function(a){return '<li>'+E(a)+'</li>'}).join('')+'</ul></div>';
  h+='<div class="box"><h2>Escalation message template</h2><p class="muted">Use this when you escalate. It keeps the message short and complete.</p><div class="ans" id="sb">'+E(SB)+'</div><button class="b alt" type="button" id="cs">Copy</button></div>';
  h+='<div class="box"><h2>Never do these</h2><ul><li>Never use SAP_ALL as a quick fix.</li><li>Never share or request a password in a ticket or email.</li><li>Never edit roles directly in production.</li><li>Never delete evidence during an incident.</li><li>Never act on an access change without an approver.</li></ul></div>';
  return h},
 init:function(r){r.onclick=function(e){var c=e.target.closest('input[data-k]');if(c){var o=S.get('pb',{});o[c.getAttribute('data-k')]=c.checked;S.set('pb',o);return}var b=e.target.closest('#cs');if(b)cp(SB,b)}}});
})();
