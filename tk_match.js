/* Job-ad matcher */
(function(){
var E=window.tkEsc;
var R=[
['Troubleshoot a missing authorization (SU53, STAUTHTRACE, ST01)','4, 9, 28',/su53|stauthtrace|st01|authori[sz]ation (error|failure|trace|issue)|missing auth|troubleshoot.*(auth|access)/i],
['Build and maintain roles in PFCG; SU24','4, 8, 23',/pfcg|su24|role (design|build|maint|redesign|creation)|composite role|derived role|single role|profile generator/i],
['Fiori catalogs, spaces and pages; launchpad role design','9, 10',/fiori|launchpad|catalog|spaces and pages|flp/i],
['OData services, SICF, IWFND, S_SERVICE','9, 10',/odata|sicf|iwfnd|gateway|s_service|maint_service/i],
['GRC Access Control: ARM, risk analysis, EAM, workflow','2, 3, 5, 11, 12, 19, 22',/\bgrc\b|access control|firefighter|emergency access|\bea?m\b|\barm\b|access request|msmp|brf\+?|risk analysis/i],
['SoD analysis, remediation, mitigating controls','5, 18, 24',/\bsod\b|segregation of dut|mitigat|conflict|ruleset|rule set/i],
['Audit and compliance support (SOX, evidence, recertification)','11, 12, 24, 29',/\bsox\b|audit|compliance|evidence|recertif|user access review|\buar\b|itgc/i],
['Production support: tickets, SLAs, jobs, locks, dumps','1, 6, 14, 27',/ticket|\bsla\b|incident|production support|day[- ]to[- ]day|operational support|servicenow|support (role|analyst|team)|\bsm37\b|\bsm12\b|\bst22\b|l[12] ?\/? ?l?[23]/i],
['Security incident handling and forensics (SM20, change documents)','15, 25',/\bsm20\b|security audit log|forensic|incident (response|handling)|change document|\bsuim\b|user (activity|history)/i],
['SSO, SAML2, certificates; BTP / IAS identity','16, 21',/\bsso\b|saml|single sign|certificate|\bbtp\b|\bias\b|\bips\b|identity (authentication|provision)|\bsm59\b/i],
['Change control, transports, go-live, hypercare, vendors','14, 17, 20, 27',/transport|\bstms\b|change (control|management)|go[- ]live|hypercare|cutover|vendor|release management/i],
['User administration (SU01, mass changes, lock/unlock, password resets)','1, 6, 7',/su01|user admin|user (creation|maintenance|management)|password reset|lock\/unlock|\bsu10\b|mass user/i]
];
var G=[
['ECC to S/4HANA migration',/migrat|conversion|brownfield|greenfield|ecc.{0,12}(to|->|→).{0,6}s\/?4|s\/?4.{0,12}migrat/i],
['BW/4HANA or BW analysis authorizations',/\bbw\b|bw\/4|analysis authori[sz]ation|rsecadmin|bex/i],
['SAP BusinessObjects security',/business ?objects|\bbobj\b|\bcmc\b|webi/i],
['FUE or licensing',/\bfue\b|licen[sc]/i],
['SAP GRC Process Control or other GRC modules',/process control|risk management|\bpc\b.*grc|grc.*\bpc\b/i],
['SuccessFactors, Ariba or other cloud security',/successfactors|ariba|concur|fieldglass/i]
];
function analyse(t){
  var cov=[],miss=[];R.forEach(function(r){(r[2].test(t)?cov:miss).push(r)});
  var gaps=G.filter(function(g){return g[1].test(t)}).map(function(g){return g[0]});
  var y=null,m,re=/(\d{1,2})\s*\+?\s*(?:-|to|–)?\s*(\d{1,2})?\s*\+?\s*(?:years|yrs)/gi;
  while((m=re.exec(t))){var v=+(m[2]||m[1]);if(v<=30&&(y===null||v>y))y=v}
  var days={};cov.forEach(function(r){r[1].split(',').forEach(function(d){days[+d]=1})});
  return {cov:cov,miss:miss,gaps:gaps,years:y,days:Object.keys(days).map(Number).sort(function(a,b){return a-b})};
}
function view(a){
  var n=a.cov.length,tot=R.length;
  var h='<div class="box"><div class="row"><div><div class="big">'+n+' of '+tot+'</div><div class="muted">course skill areas found in this ad</div></div>';
  h+='<div>'+(a.years?'<span class="chip '+(a.years>=8?'no':'')+'">Asks for up to '+a.years+' years</span>':'<span class="chip">No years stated</span>')+(a.gaps.length?'<span class="chip no">'+a.gaps.length+' topic'+(a.gaps.length>1?'s':'')+' beyond this course</span>':'<span class="chip ok">No known gaps</span>')+'</div></div></div>';
  if(!n)h+='<div class="warn">Nothing in this text matched a course skill area. Check that you pasted the full job description, and that it is an SAP security or support role.</div>';
  if(n){h+='<div class="box"><h2>Skills in this ad that the course trains</h2>';
    a.cov.forEach(function(r){h+='<h3>'+E(r[0])+'</h3><span class="chip">Revise Day '+E(r[1])+'</span>'});h+='</div>';
    h+='<div class="box"><h2>Your revision plan</h2><p>Review these days first, then run a mock interview on them: <b>Day '+a.days.join(', ')+'</b>.</p></div>'}
  if(a.gaps.length){h+='<div class="box"><h2>Not covered by this course</h2><p>The ad asks for:</p>';a.gaps.forEach(function(g){h+='<span class="chip no">'+E(g)+'</span>'});h+='<p class="muted">Be honest about these in the interview and describe how you would learn them. Do not claim experience you do not have.</p><p><a href="'+((window.D30L&&window.D30L.addon&&window.D30L.addon.url)||'#')+'" target="_blank" rel="noopener noreferrer">Study these topics in the S/4HANA Security Add-On course ›</a></p></div>'}
  if(a.years&&a.years>=8)h+='<div class="warn">This ad asks for '+a.years+' or more years of experience. The course builds the daily skills but does not replace that experience. Consider applying for the junior or mid-level versions of this role as well.</div>';
  if(a.miss.length&&n){h+='<div class="box"><h2>Skills the course covers that this ad did not mention</h2><p class="muted">Not a gap. Listing them keeps your interview answers broader than the ad.</p>';a.miss.forEach(function(r){h+='<span class="chip">'+E(r[0].split(':')[0].split('(')[0])+'</span>'});h+='</div>'}
  return h;
}
window.TKM.push({id:'match',label:'Job-ad matcher',
 html:function(){return '<div class="box"><h2>Paste a job ad</h2><p class="muted">Paste the full description of any SAP security or support role. The matcher checks it against what the course teaches and tells you which days to revise. The text is analysed on this device and not stored or sent anywhere.</p><textarea id="mj" placeholder="Paste the job description here"></textarea><button class="b" type="button" id="mgo">Check this job</button><button class="b alt" type="button" id="mcl">Clear</button></div><div id="mout"></div>'},
 init:function(r){
  r.querySelector('#mgo').onclick=function(){var t=r.querySelector('#mj').value;if(t.trim().length<40){r.querySelector('#mout').innerHTML='<div class="warn">Paste a longer job description first.</div>';return}r.querySelector('#mout').innerHTML=view(analyse(t))};
  r.querySelector('#mcl').onclick=function(){r.querySelector('#mj').value='';r.querySelector('#mout').innerHTML=''};
 }});
window.tkAnalyse=analyse;
})();
