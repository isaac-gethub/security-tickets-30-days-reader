/* Batch 4: sync, proof pack, certificate, instructor panel, public verification */
(function(){
var E=window.tkEsc,S=window.tkStore;
function sb(){return window.D30SB}
function me(){return window.D30USER||{}}
function dt(x){try{return new Date(x).toLocaleDateString('en-GB',{day:'numeric',month:'long',year:'numeric'})}catch(e){return ''}}
function openDoc(html,name){
  var b=new Blob([html],{type:'text/html'}),u=URL.createObjectURL(b),w=null;
  try{w=window.open(u,'_blank')}catch(e){}
  if(!w){var a=document.createElement('a');a.href=u;a.download=name;document.body.appendChild(a);a.click();document.body.removeChild(a)}
}
/* ---- sync (toolkit scores, stories, ticks) ---- */
var KEYS=['mock','tix','pb','mystory'],pt=null,pulled=false;
function readLocal(){var v={};KEYS.forEach(function(k){var x=S.get(k,null);if(x!==null)v[k]=x});var t={};try{t=JSON.parse(localStorage.getItem('d30tk__ts')||'{}')}catch(e){}return {v:v,t:t}}
window.tkPush=function(){if(!pulled||!me().id||!sb())return;clearTimeout(pt);pt=setTimeout(function(){try{var l=readLocal();sb().from('d30_toolkit_state').upsert({user_id:me().id,state:l,updated_at:new Date().toISOString()}).then(function(){},function(){})}catch(e){}},1500)};
window.tkPull=async function(){
  try{var r=await sb().from('d30_toolkit_state').select('state').eq('user_id',me().id);
    var row=r&&r.data&&r.data[0];
    if(row&&row.state&&row.state.v){var l=readLocal(),ts={};try{ts=JSON.parse(localStorage.getItem('d30tk__ts')||'{}')}catch(e){}
      Object.keys(row.state.v).forEach(function(k){var st=(row.state.t||{})[k]||0;if(!(ts[k]>st)){try{localStorage.setItem('d30tk_'+k,JSON.stringify(row.state.v[k]));ts[k]=st}catch(e){}}});
      try{localStorage.setItem('d30tk__ts',JSON.stringify(ts))}catch(e){}}
  }catch(e){}
  pulled=true;
};
/* ---- proof pack ---- */
async function getNotes(){var r=await sb().from('d30_reader_notes').select('day,note,steps,done,updated_at').eq('user_id',me().id);return (r&&r.data)||[]}
async function getCert(){try{var r=await sb().from('d30_certificates').select('cert_no,full_name,issued_at,revoked').eq('email',me().email);return r&&r.data&&r.data[0]}catch(e){return null}}
function packHtml(notes,cert){
  var tix=S.get('tix',{}),mock=S.get('mock',{}),T=window.D30T||[],D=window.D30.days||[];
  notes.sort(function(a,b){return a.day-b.day});
  var done=notes.filter(function(n){return n.done}).map(function(n){return n.day});
  var mk=Object.keys(mock),solid=mk.filter(function(k){return mock[k].s===2}).length;
  var h='<!DOCTYPE html><html><head><meta charset="utf-8"><title>Proof-of-work pack</title><style>body{font:14px/1.45 Arial,sans-serif;max-width:820px;margin:20px auto;padding:0 14px;color:#1c2430}h1{color:#1f3864;margin:0 0 4px}h2{color:#1f3864;border-bottom:2px solid #1f3864;padding-bottom:3px;margin:22px 0 8px}h3{margin:12px 0 3px;font-size:15px}table{border-collapse:collapse;width:100%}td,th{border:1px solid #bbb;padding:5px 8px;text-align:left;vertical-align:top}th{background:#1f3864;color:#fff}.n{white-space:pre-wrap;background:#f4f6f9;padding:8px;border-radius:6px}.w{background:#fff6e8;border-left:5px solid #b45309;padding:8px 12px;margin:10px 0}@media print{.np{display:none}}</style></head><body>';
  h+='<div class="np"><button onclick="window.print()">Print or save as PDF</button></div><div style="color:#666">TIB Systems LLC</div><h1>Proof-of-work pack</h1><div>Thirty Days in the Trenches · SAP security and GRC support programme<br>Prepared '+dt(Date.now())+' for '+E(me().email)+'</div>';
  h+='<div class="w"><b>Before you share this.</b> Remove any real client or employer names, system IDs, user names or screenshots that you are not allowed to share. This pack should describe lab work only.</div>';
  h+='<h2>Summary</h2><table><tr><th>Days marked complete</th><td>'+done.length+' of 30'+(done.length?' (Days '+done.join(', ')+')':'')+'</td></tr><tr><th>Support tickets worked</th><td>'+Object.keys(tix).length+' of '+T.length+'</td></tr><tr><th>Interview questions answered</th><td>'+mk.length+' answered, '+solid+' scored Solid</td></tr><tr><th>Certificate</th><td>'+(cert&&!cert.revoked?E(cert.cert_no)+' issued '+dt(cert.issued_at):'Not yet issued')+'</td></tr></table>';
  h+='<h2>Support ticket results</h2><table><tr><th>Ticket</th><th>Title</th><th>Score</th></tr>';
  T.forEach(function(t){var r=tix[t.id];h+='<tr><td>'+E(t.id)+'</td><td>'+E(t.title)+'</td><td>'+(r?r.score+' / '+r.max:'Not attempted')+'</td></tr>'});h+='</table>';
  h+='<h2>My day notes (my runbook)</h2>';
  var any=false;notes.forEach(function(n){if(!n.note||!n.note.trim())return;any=true;var d=D.filter(function(x){return x.n===n.day||x.day===n.day})[0];h+='<h3>Day '+n.day+(d&&d.title?' · '+E(d.title):'')+(n.done?' (complete)':'')+'</h3><div class="n">'+E(n.note)+'</div>'});
  if(!any)h+='<p>No day notes written yet.</p>';
  var ms=S.get('mystory',null);if(ms&&(ms.s||ms.a)){h+='<h2>My interview story</h2><p><b>Situation.</b> '+E(ms.s)+'</p><p><b>Task.</b> '+E(ms.t)+'</p><p><b>Action.</b> '+E(ms.a)+'</p><p><b>Result.</b> '+E(ms.r)+'</p>'}
  return h+'</body></html>';
}
window.TKM.push({id:'pack',label:'Proof pack',
 html:function(){return '<div class="box"><h2>Proof-of-work pack</h2><p class="muted">Builds a printable document from your own progress: days completed, ticket scores, interview practice results, your day notes and your certificate number. Open it, then print or save it as a PDF to take to interviews.</p><div class="warn">Remove anything confidential before sharing: client names, system IDs, user names and screenshots you are not allowed to share. Keep the pack about lab work.</div><button class="b" type="button" id="pk">Build my pack</button><div id="pkm" class="muted"></div></div>'},
 init:function(r){r.querySelector('#pk').onclick=async function(){var m=r.querySelector('#pkm');m.textContent='Building...';try{var n=await getNotes(),c=await getCert();openDoc(packHtml(n,c),'proof-of-work-pack.html');m.textContent='Done. If nothing opened, check your downloads.'}catch(e){m.textContent='Could not build the pack. Check your connection and try again.'}}}});
/* ---- certificate ---- */
function certHtml(c){
  var url=location.origin+location.pathname+'?verify='+encodeURIComponent(c.cert_no);
  return '<!DOCTYPE html><html><head><meta charset="utf-8"><title>Certificate '+E(c.cert_no)+'</title><style>@page{size:A4 landscape;margin:0}body{margin:0;font-family:Georgia,serif;color:#1c2430}.c{width:297mm;height:210mm;box-sizing:border-box;padding:16mm;position:relative}.b{border:3mm double #1f3864;height:100%;box-sizing:border-box;text-align:center;padding:12mm 18mm}h1{font-size:40px;color:#1f3864;margin:6mm 0 2mm;letter-spacing:.06em}.nm{font-size:38px;border-bottom:1px solid #999;display:inline-block;padding:0 12mm 2mm;margin:6mm 0}p{font-size:17px;line-height:1.5;margin:3mm 0}.s{font-size:13px;color:#555}.np{position:fixed;top:8px;left:8px}@media print{.np{display:none}}</style></head><body><div class="np"><button onclick="window.print()">Print or save as PDF</button></div><div class="c"><div class="b"><div class="s">TIB SYSTEMS LLC</div><h1>CERTIFICATE OF COMPLETION</h1><p>This certifies that</p><div class="nm">'+E(c.full_name)+'</div><p>has completed the 30-day hands-on programme<br><b>Thirty Days in the Trenches</b><br>SAP security and GRC support on a live SAP system,<br>and has passed the instructor-assessed final review.</p><p class="s">Issued '+dt(c.issued_at)+' · Certificate no. '+E(c.cert_no)+'<br>Verify this certificate at '+E(url)+'</p><p class="s" style="margin-top:8mm">This certificate confirms completion of a training programme. It is not a guarantee of employment.</p></div></div></body></html>';
}
window.TKM.push({id:'cert',label:'Certificate',
 html:function(){return '<div class="box"><h2>Your certificate</h2><div id="cs" class="muted">Checking...</div></div>'},
 init:async function(r){var el=r.querySelector('#cs');
  try{var c=await getCert(),s=await sb().from('d30_signoff').select('day,result,feedback,signed_at').eq('email',me().email);
    var d30=((s&&s.data)||[]).filter(function(x){return x.day===30})[0];
    if(c&&!c.revoked){el.innerHTML='<p><b>Certificate '+E(c.cert_no)+'</b> issued to '+E(c.full_name)+' on '+dt(c.issued_at)+'.</p><button class="b" type="button" id="pc">Open certificate to print</button>';el.className='';el.querySelector('#pc').onclick=function(){openDoc(certHtml(c),'certificate-'+c.cert_no+'.html')}}
    else if(d30&&d30.result==='pass'){el.innerHTML='Your Day 30 review is passed. Your instructor will issue the certificate shortly.'}
    else if(d30&&d30.result==='repeat'){el.innerHTML='Your instructor asked you to repeat part of the work.'+(d30.feedback?'<div class="ans">'+E(d30.feedback)+'</div>':'')}
    else{el.innerHTML='<p>The certificate is issued by your instructor after your <b>Day 30 final review</b>. Before that, aim for:</p><ul><li>All 30 days marked complete</li><li>Most of the 15 support tickets worked, with notes written</li><li>Mock interview rounds scoring 70 percent or more</li></ul><p>Your instructor makes the final decision.</p>'}
  }catch(e){el.textContent='Could not check your certificate right now.'}}});
/* ---- instructor panel ---- */
window.TKM.push({id:'inst',label:'Instructor',
 show:function(){return !!window.TKSTAFF},
 html:function(){return '<div class="box"><h2>Instructor panel</h2><p class="muted">Staff only. Look up a trainee by the email they sign in with.</p><input type="text" id="te" placeholder="trainee@email.com"><button class="b" type="button" id="tl">Look up</button></div><div id="tr"></div>'},
 init:function(r){
  var out=r.querySelector('#tr');
  r.querySelector('#tl').onclick=async function(){
    var em=r.querySelector('#te').value.trim().toLowerCase();if(!em)return;out.innerHTML='<div class="box muted">Looking up...</div>';
    try{
      var q=await sb().rpc('d30_staff_trainee',{p_email:em});if(q.error)throw q.error;
      var t=q.data&&q.data[0];if(!t){out.innerHTML='<div class="warn">No trainee found with that email. They must have signed in at least once.</div>';return}
      var so=await sb().from('d30_signoff').select('day,result,feedback,signed_at').eq('email',em);
      var d30=((so&&so.data)||[]).filter(function(x){return x.day===30})[0];
      var ce=await sb().from('d30_certificates').select('cert_no,full_name,issued_at,revoked').eq('email',em);var cert=ce&&ce.data&&ce.data[0];
      var st=(t.state&&t.state.v)||{},tix=st.tix||{},mock=st.mock||{},mk=Object.keys(mock),solid=mk.filter(function(k){return mock[k].s===2}).length;
      var tn=Object.keys(tix).length,pct=mk.length?Math.round(100*solid/mk.length):0;
      var ok1=t.days_done>=30,ok2=tn>=12,ok3=mk.length>=10&&pct>=70;
      var h='<div class="box"><h2>'+E(em)+'</h2><p class="muted">Last active '+(t.last_active?dt(t.last_active):'never')+'</p><div class="row"><div><div class="big">'+t.days_done+' / 30</div><div class="muted">days marked complete</div></div><div><div class="big">'+tn+' / 15</div><div class="muted">tickets worked</div></div></div><p>Interview practice: '+mk.length+' answered, '+solid+' Solid ('+pct+'%).</p>'
      +'<h3>Suggested checks (advisory)</h3><span class="chip '+(ok1?'ok':'no')+'">All 30 days complete</span><span class="chip '+(ok2?'ok':'no')+'">12+ tickets worked</span><span class="chip '+(ok3?'ok':'no')+'">10+ questions, 70%+ Solid</span></div>';
      h+='<div class="box"><h2>Day 30 final review</h2>'+(d30?'<p>Recorded: <b>'+E(d30.result)+'</b> on '+dt(d30.signed_at)+'. '+E(d30.feedback||'')+'</p>':'<p class="muted">Not recorded yet.</p>')
      +'<label>Result</label><select id="rs"><option value="pass">Pass</option><option value="repeat">Repeat</option></select><label>Feedback to the trainee</label><textarea id="fb" style="min-height:90px"></textarea><button class="b" type="button" id="so">Record Day 30 result</button><div id="sm" class="muted"></div></div>';
      h+='<div class="box"><h2>Certificate</h2>'+(cert?'<p><b>'+E(cert.cert_no)+'</b> issued to '+E(cert.full_name)+' on '+dt(cert.issued_at)+(cert.revoked?' (REVOKED)':'')+'</p><button class="b alt" type="button" id="rv">'+(cert.revoked?'Reinstate':'Revoke')+'</button>':'<p class="muted">A certificate can be issued only after a Day 30 Pass is recorded.</p><label>Name as it should appear</label><input type="text" id="cn"><button class="b" type="button" id="ci">Issue certificate</button>')+'<div id="cm" class="muted"></div></div>';
      out.innerHTML=h;
      var me2=me().email;
      var b=out.querySelector('#so');if(b)b.onclick=async function(){var res=out.querySelector('#rs').value,fb=out.querySelector('#fb').value;
        var rr=await sb().from('d30_signoff').upsert({email:em,day:30,signed_by_email:me2,result:res,feedback:fb,quiz_correct:solid,quiz_total:mk.length,evidence_note:'Reader toolkit: '+t.days_done+'/30 days, '+tn+'/15 tickets, '+pct+'% Solid',signed_at:new Date().toISOString()});
        out.querySelector('#sm').textContent=rr.error?'Could not save: '+rr.error.message:'Saved. Look the trainee up again to refresh.'};
      var c=out.querySelector('#ci');if(c)c.onclick=async function(){var nm=out.querySelector('#cn').value.trim();if(!nm){out.querySelector('#cm').textContent='Enter the name first.';return}
        var rr=await sb().from('d30_certificates').insert({email:em,full_name:nm,issued_by_email:me2});
        out.querySelector('#cm').textContent=rr.error?'Could not issue: '+(rr.error.message||'a Day 30 Pass is required first.'):'Certificate issued. Look the trainee up again to see the number.'};
      var v=out.querySelector('#rv');if(v)v.onclick=async function(){var rr=await sb().from('d30_certificates').update({revoked:!cert.revoked}).eq('email',em);out.querySelector('#cm').textContent=rr.error?'Could not update.':'Updated. Look the trainee up again.'};
    }catch(e){out.innerHTML='<div class="warn">Lookup failed: '+E(e.message||e)+'</div>'}
  }}});
/* ---- public verification ---- */
window.tkVerify=async function(no,el){
  el.innerHTML='<div class="tk"><h1>Certificate check</h1><div class="box muted">Checking...</div></div>';
  var h='';
  try{var r=await sb().rpc('d30_verify_cert',{p_no:no}),row=r&&r.data&&r.data[0];
    if(row&&row.valid)h='<div class="box"><span class="chip ok">Valid certificate</span><h2>'+E(row.full_name)+'</h2><p>Completed the 30-day hands-on programme <b>Thirty Days in the Trenches</b> (TIB Systems LLC), issued '+dt(row.issued_at)+'.</p><p class="muted">Certificate no. '+E(no.toUpperCase())+'. This confirms completion of training, not employment.</p></div>';
    else if(row)h='<div class="box"><span class="chip no">Revoked</span><p>This certificate number exists but has been withdrawn by TIB Systems LLC.</p></div>';
    else h='<div class="box"><span class="chip no">Not found</span><p>No certificate matches <b>'+E(no)+'</b>. Check the number and try again.</p></div>';
  }catch(e){h='<div class="box"><p>Could not check right now. Try again later.</p></div>'}
  el.innerHTML='<div class="tk"><h1>Certificate check</h1>'+h+'<p class="muted">TIB Systems LLC</p></div>';
};
})();
