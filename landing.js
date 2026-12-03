/* Landing page content. Edit this file to refresh the job list; index.html does not need to change. */
window.D30L={
asOf:'2 December 2026',
addon:{url:'https://s4hana-security-tickets-30days-read.vercel.app',label:'Open the S/4HANA Security Add-On course'},
jobs:[
{t:'Senior SAP Security Consultant',c:'USA · Adva IT Services, Inc.',l:'Carlsbad, California',m:'Hybrid (4 days on site) · 12+ month contract',p:'Posted 2 Dec 2026',u:'https://www.dice.com/job-detail/9582065c-1fbf-42a3-a677-0ef3615b90c2',s:'Runs SAP Security day to day, coordinates work across teams and handles escalations. Asks for GRC Access Control (risk analysis, access requests, role management, emergency access), S/4HANA security, SoD and mitigating controls, SOX compliance.',k:['GRC Access Control','S/4HANA security','SoD and SOX','Escalations']},
{t:'Senior SAP Security GRC Consultant',c:'USA · Rayven IT Solutions',l:'San Diego, California',m:'Hybrid (Mon to Thu on site) · 12 month contract',p:'Posted 2 Dec 2026',u:'https://www.dice.com/job-detail/6fdf9b1d-8f61-47b9-b818-a57969b83d1f',s:'Leads security operations across ECC and S/4HANA. Names PFCG, SU24, SUIM, ST01 and STAUTHTRACE, GRC Access Control 10.x/12.0, SoD and SOX compliance, audit support and role redesign.',k:['PFCG · SU24 · SUIM','STAUTHTRACE · ST01','GRC AC 12.0','Audit support']},
{t:'SAP S/4HANA Security Expert (Fiori, GRC)',c:'India · LTM',l:'Hyderabad, Telangana',m:'Full-time',p:'Posted 1 Dec 2026',u:'https://freehire.me/jobs/sap-s4hana-security-expert-fiori-grc-ltm-ja4zhafq',s:'Builds role-based access for the S/4HANA backend and Fiori apps. Manages launchpad catalogs, spaces and pages, activates OData services (/IWFND/MAINT_SERVICE, SICF), troubleshoots with STAUTHTRACE, SU53 and Gateway logs, and supports SoD analysis and IT audits.',k:['Fiori catalogs, spaces, pages','OData + SICF','SU53 · STAUTHTRACE','SoD + audits']},
{t:'Senior SAP Security Analyst (S/4, Fiori, GRC)',c:'USA · Gforce Life Sciences (Fortune 500 medical device client)',l:'Remote',m:'3-month contract (W2) · closing 31 Dec 2026',p:'Listing says closing 31 Dec 2026',u:'https://www.gforcelifesciences.com/jobs/sr-sap-security-analyst-10568/',s:'Half day-to-day operational support, half projects. Hands-on support across S/4, Fiori, GRC, BTP and SSO; configures Fiori catalogs, spaces and pages for Fiori-based roles.',k:['50% daily support','Fiori roles','GRC','SSO']}
],
map:[
['Troubleshoot a missing authorization (SU53, STAUTHTRACE, ST01)','4, 9, 28'],
['Build and maintain roles in PFCG: single, derived, composite; SU24','4, 8, 23'],
['Fiori catalogs, spaces and pages; launchpad role design','9, 10'],
['Activate and fix OData services (IWFND/MAINT_SERVICE), SICF nodes, S_SERVICE','9, 10'],
['GRC Access Control: access requests (ARM), risk analysis, emergency access (EAM), MSMP workflow','2, 3, 5, 11, 12, 19, 22'],
['SoD analysis, remediation versus mitigation, mitigating controls','5, 18, 24'],
['Ruleset maintenance for custom transactions','18'],
['Audit and compliance support, evidence, recertification','11, 12, 24, 29'],
['Production support: tickets, SLAs, jobs, locks, dumps, handoffs','1, 6, 14, 27'],
['Security incident handling and forensics (SM20, change documents)','15, 25'],
['SSO and certificate renewal (SAML2); BTP identity awareness','16, 21'],
['Working with vendors, change control, go-live gates and hypercare','14, 17, 20, 27']
],
gaps:'This course trains the day-to-day operational skills those postings list. Four topics that senior postings also mention are covered in a separate add-on course: ECC-to-S/4HANA migration, BW/4HANA analysis authorizations, SAP BusinessObjects security, and FUE and licensing basics. The add-on teaches the ideas, the vocabulary and the interview answers. It is not project experience. The senior roles above ask for 10 to 12 years of experience, and neither course replaces that. Neither guarantees a job offer.',
feats:[
['📘','Prerequisite notes on every day','Before touching a system, the trainee opens notes that explain what the process is, what they will do and why, every term in plain words, how they will know it worked, and the common mistakes. Nobody has to stop and research a word. This is the difference between following steps and understanding them, and understanding is what an interviewer tests.'],
['🛠','A real-server lab with safety gates','Each day is a numbered procedure on a live SAP landscape, with exact transaction codes and menu paths. Red safety gates keep trainees out of trouble in production. Employers hire people they can trust with production, and the gates teach exactly that habit.'],
['✅','Verification and assessment on every day','The trainee proves each result with evidence and screenshots, then compares their work with what senior-grade looks like. Evidence is what auditors, managers and interviewers ask for.'],
['❓','Self-test quizzes','Short questions with hidden answers check understanding at the end of the lab, while the steps are fresh.'],
['🎤','Interview practice, same day','Five interview questions per day, written around that day topic, each with a model answer. The trainee says the answer aloud, then compares. Skills are consolidated and rehearsed the day they are learned.'],
['✎','Notes that follow the trainee','A notes panel beside every day, with a pencil on every step. Notes save to the trainee account, so they become a personal runbook to take into interviews and the first week of a job.'],
['🧭','Day list, appendices and artifacts','A left menu to jump to any day, a transaction card, a people and landscape sheet, an escalation card and documentation standards. By Day 29 the trainee owns the same artifacts a senior consultant carries.'],
['🎓','A graduation shift','Day 30 is a retrospective, an incident write-up and a final board covering the whole course. It is the dress rehearsal for the real interview.']
],
flow:[['Read','Prerequisite notes give the what and the why.'],['Do','The lab steps on a real server.'],['Prove','Verification with evidence.'],['Test','Quiz checks understanding.'],['Say it','Interview questions, answered aloud.']]
};

window.landLoad=async function(sb,done){
  try{var r=await sb.rpc('d30_landing_jobs');var rows=r&&r.data;
    if(rows&&rows.length>=3){
      function fd(x){try{return new Date(x+'T12:00:00').toLocaleDateString('en-GB',{day:'numeric',month:'short',year:'numeric'})}catch(e){return ''}}
      var seen='';rows.forEach(function(x){if(x.seen&&x.seen>seen)seen=x.seen});
      window.D30LIVE={asOf:seen?fd(seen):window.D30L.asOf,jobs:rows.slice(0,6).map(function(x){
        var sk=(x.skills||[]);
        return {t:x.title,c:(x.country?x.country+' · ':'')+x.advertiser,l:x.location||'',m:'Found on '+(x.source_site||'a job site'),p:x.posted_date?'Posted '+fd(x.posted_date):'Seen '+fd(x.seen),u:x.source_url,
          s:sk.length?'The advert mentions: '+sk.join(', ')+'. Compare these with the skills table below to see which days train them.':'Open the posting to read the full requirements.',k:sk.slice(0,4)}})};
      if(done)done()}
  }catch(e){}
};
window.landHtml=function(){
var L=window.D30L,LV=window.D30LIVE,D=window.D30||{days:[]},P=window.D30P||{},Q=window.D30Q||{};
function E(t){return String(t==null?'':t).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;')}
var steps=0,quiz=0,terms=0,iq=0,n;
D.days.forEach(function(d){quiz+=(d.quiz||[]).length;(d.proc||[]).forEach(function(x){if(x.k==='step')steps++})});
Object.keys(P).forEach(function(k){if(+k>=1&&+k<=30)terms+=(P[k].terms||[]).length});
Object.keys(Q).forEach(function(k){iq+=Q[k].length});
var h='<div class="land">';
h+='<header class="hero"><div class="eyebrow">TIB Systems LLC · SAP Security, GRC and Fiori support</div><h1>Thirty days on a real SAP system. Ready for the interview and the first week on the job.</h1><p class="lead">Employers hiring for SAP S/4HANA security and support roles ask for the same daily skills: fix a failed authorization, run an access request, control emergency access, support Fiori, and leave an audit trail. This course trains each of them hands-on, then drills the interview questions the same day.</p><div class="ctas"><button type="button" class="btn" data-land="signin">'+(window.D30HASSES?'Continue my course':'Sign in and start')+'</button><a class="btn alt" href="#jobs" data-land="jobs">See the live jobs</a></div></header>';
h+='<div class="stats"><div><b>30</b><span>days of lab work</span></div><div><b>'+steps+'</b><span>hands-on steps</span></div><div><b>'+terms+'</b><span>terms explained</span></div><div><b>'+(quiz+iq)+'</b><span>quiz and interview questions</span></div></div>';
h+='<section class="ls" id="jobs"><h2>What employers are hiring for right now</h2><p class="sub">'+(LV?'Recent SAP security and support postings from our job-advert database. Latest capture: '+E(LV.asOf)+'. ':'Live SAP security and support postings found on '+E(L.asOf)+'. ')+'Each one lists skills this course teaches. Postings close, so follow the link for the current status.</p><div class="jobs">';
(LV?LV.jobs:L.jobs).forEach(function(j){h+='<article class="jb"><div class="jc">'+E(j.c)+'</div><h3>'+E(j.t)+'</h3><div class="jm">'+E(j.l)+' · '+E(j.m)+'</div><p>'+E(j.s)+'</p><div class="kk">'+j.k.map(function(x){return '<span>'+E(x)+'</span>'}).join('')+'</div><div class="jf"><span>'+E(j.p)+'</span><a href="'+E(j.u)+'" target="_blank" rel="noopener noreferrer">View posting ›</a></div></article>'});
h+='</div></section>';
h+='<section class="ls"><h2>The skills in those job ads, and where this course trains them</h2><p class="sub">Each row is a requirement that appears across the postings above. The right column shows the days where the trainee practises it on a real server.</p><div class="mt"><div class="mr mh"><span>Requirement in the job ads</span><span>Course days</span></div>';
L.map.forEach(function(r){h+='<div class="mr"><span>'+E(r[0])+'</span><span class="dy">Day '+E(r[1])+'</span></div>'});
h+='</div><p class="honest">'+E(L.gaps)+'</p><div class="ctas"><a class="btn alt" href="'+E(L.addon.url)+'" target="_blank" rel="noopener noreferrer">'+E(L.addon.label)+' ›</a></div><p class="sub">The add-on opens in its own tab. Sign in with the same email and password.</p></section>';
h+='<section class="ls"><h2>One day, five moves</h2><p class="sub">Every day follows the same loop, so skills are learned, practised, proven and rehearsed before the trainee moves on.</p><ol class="flow">';
L.flow.forEach(function(f,i){h+='<li><b>'+(i+1)+'. '+E(f[0])+'</b><span>'+E(f[1])+'</span></li>'});
h+='</ol></section>';
h+='<section class="ls"><h2>How every feature builds interview readiness</h2><p class="sub">Nothing here is decoration. Each part of the app exists to close a gap that makes candidates fail interviews: not understanding the terms, not having done the task, not being able to prove it, and not being able to say it clearly.</p><div class="feats">';
L.feats.forEach(function(f){h+='<div class="ft"><div class="fi">'+f[0]+'</div><div><h3>'+E(f[1])+'</h3><p>'+E(f[2])+'</p></div></div>'});
h+='</div></section>';
var q=(Q[4]||[])[0];
if(q)h+='<section class="ls"><h2>A taste of the interview practice</h2><p class="sub">From Day 4, The Authorization Detective. Try answering aloud before you open the model answer.</p><div class="sample"><p class="qq">'+E(q.q)+'</p><details><summary>Show a model answer</summary><p>'+E(q.a)+'</p></details></div></section>';
h+='<section class="ls end"><h2>Do the work once on a real system. Answer with confidence every time after.</h2><p class="sub">Interviewers can tell the difference between someone who has read about SAP security and someone who has done it. This course is built to put the trainee in the second group. It does not guarantee a job offer, but it does give the trainee the evidence, the vocabulary and the practice that interviews reward.</p><div class="ctas"><button type="button" class="btn" data-land="signin">'+(window.D30HASSES?'Continue my course':'Sign in and start Day 1')+'</button></div></section>';
h+='</div>';return h};
