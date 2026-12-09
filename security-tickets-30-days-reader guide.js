(function(){
function E(s){return String(s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
var RG=[
['Signing in','Use your enrolled TIB email and password. The same account works in the Add-On. Notes and Toolkit progress are saved to your account, so you can continue on any device.'],
['A working day','Read the Day Prerequisite Notes first. Do the numbered steps on a real SAP server and tick each one. Run the verification, answer the quiz, then say each interview answer aloud before opening the model answer. The pencil beside a step starts a note.'],
['Day list and text size','Days opens the day list, appendices and artifacts. A− and A+ change the text size. Day 30 is the graduation shift.'],
['Toolkit: Job-ad matcher','Paste a real advert. It shows which course days train each skill, warns when the advert asks for 8 or more years, and lists what the course does not cover, with a link to the Add-On.'],
['Toolkit: Mock interview','Choose 5, 8 or 10 questions from Days 1 to 30 or a block. Two minutes each. Score yourself 0, 1 or 2. Weak or old questions come back first.'],
['Toolkit: Ticket simulator','Fifteen support tickets. Choose the best first action, read why, and compare your plan with the checklist.'],
['Toolkit: Résumé kit, Story bank, Playbook','Honest wording for your résumé and LinkedIn, eight STAR stories plus your own, and a first-week checklist. Use only what is true for you.'],
['Toolkit: Proof pack and Certificate','The proof pack is a printable page of your evidence. Your certificate appears after your instructor records a pass at the Day 30 final review and issues it. Anyone can check it with its number.'],
['If something looks wrong','Reload the page once. If it persists, tell your instructor which step you were on.']];
var AG=[
['What it is','Four short modules (45 to 60 minutes each) for skills job adverts ask for that the thirty days do not teach.'],
['The modules','1. ECC to S/4HANA security migration. 2. BW/4HANA analysis authorizations. 3. SAP BusinessObjects security. 4. FUE and SAP licensing basics for security teams.'],
['How to use a module','Learn, then Terms (14 key terms), then Interview questions (6, answer aloud first), then Quiz (6 questions; Try again to repeat).'],
['Which to take','Run the Reader\'s job-ad matcher on real adverts first and take only the modules that match your gaps.'],
['What it is not','Study material, not project experience. Do not claim you have done a migration, BW or BusinessObjects build, or licensing audit unless you have. Neither course guarantees a job.'],
['Sign-in','Same email and password as the Reader. Quiz results are kept on the device you used.']];
function css(){if(document.getElementById('hpcss'))return;var s=document.createElement('style');s.id='hpcss';
s.textContent='.hp{padding:10px 12px;max-width:820px;margin:0 auto}.hp h2{font-size:18px;margin:2px 0 6px}.hp .tabs{display:flex;gap:6px;flex-wrap:wrap;margin:6px 0 8px}.hp .tabs button{background:var(--soft);color:var(--ink);border:1px solid var(--line);border-radius:8px;padding:6px 10px;font-size:13px;font-weight:700}.hp .tabs button.on{background:var(--blue);color:#fff;border-color:var(--blue)}.hp details{border:1px solid var(--line);border-radius:8px;margin:5px 0;background:var(--panel)}.hp summary{cursor:pointer;padding:7px 10px;font-weight:700;font-size:14px;list-style:none;display:flex;gap:8px;align-items:center}.hp summary::-webkit-details-marker{display:none}.hp details p{margin:0;padding:0 10px 9px;font-size:14px;line-height:1.45}.hp .app{color:var(--muted,#667);font-size:12px;padding:0 10px 2px}.hp .n{background:var(--blue);color:#fff;border-radius:50%;min-width:22px;height:22px;display:inline-flex;align-items:center;justify-content:center;font-size:12px}.hp .done .n{background:var(--ok,#2e7d32)}.hp .sm{background:var(--blue);color:#fff;border:0;border-radius:7px;padding:6px 11px;font-size:13px;font-weight:700;margin:2px 0 6px 10px;display:inline-block;text-decoration:none}.hp .tip{font-size:13px;margin:3px 0}.hp .lead{font-size:14px;margin:0 0 6px}.hp .prog{font-size:13px;margin:0 0 6px;color:var(--muted,#667)}';
document.head.appendChild(s)}
function rd(){try{return JSON.parse(localStorage.getItem('d30_rm')||'{}')}catch(e){return{}}}
function wr(o){try{localStorage.setItem('d30_rm',JSON.stringify(o))}catch(e){}}
var tab='rm';
function body(){
 var R=window.D30R,h='';
 if(tab==='rm'){var d=rd(),c=R.stages.filter(function(s){return d[s.n]}).length;
  h+='<p class="lead">'+E(R.intro)+'</p><p class="prog">'+c+' of '+R.stages.length+' stages ticked. Tick a stage when you are done.</p>';
  R.stages.forEach(function(s){h+='<details class="'+(d[s.n]?'done':'')+'"'+(!d[s.n]&&s.n===(R.stages.filter(function(x){return !d[x.n]})[0]||{}).n?' open':'')+'><summary><span class="n">'+s.n+'</span>'+E(s.t)+'</summary><div class="app">'+E(s.app)+'</div><p>'+E(s.do)+'</p><p><b>Done when:</b> '+E(s.done)+'</p><p><label><input type="checkbox" data-rm="'+s.n+'"'+(d[s.n]?' checked':'')+'> I have done this stage</label></p></details>'});
  R.tips.forEach(function(t){h+='<p class="tip">• '+E(t)+'</p>'})}
 else{var L=tab==='rg'?RG:AG;
  if(tab==='ag'&&window.D30L&&window.D30L.addon)h+='<a class="sm" href="'+E(window.D30L.addon.url)+'" target="_blank" rel="noopener">'+E(window.D30L.addon.label)+'</a>';
  L.forEach(function(x,i){h+='<details'+(i===0?' open':'')+'><summary>'+E(x[0])+'</summary><p>'+E(x[1])+'</p></details>'})}
 return h}
window.helpRender=function(el){css();
 var T=[['rm','Roadmap'],['rg','Reader guide'],['ag','Add-On guide']];
 el.innerHTML='<div class="hp"><h2>Help</h2><p class="tip"><button type="button" class="sm" id="hptg" style="margin-left:0">Open the Trainee Guide (Word)</button> <span id="hptm"></span></p><div class="tabs">'+T.map(function(t){return '<button type="button" data-t="'+t[0]+'" class="'+(tab===t[0]?'on':'')+'">'+t[1]+'</button>'}).join('')+'</div><div id="hpb">'+body()+'</div></div>';
 var tg=el.querySelector('#hptg');if(tg)tg.onclick=function(){var sb=window.D30SB||window.sb,m=el.querySelector('#hptm'),F='TIB_SAP_Security_Trainee_Guide.docx';if(!sb){m.textContent='Sign in first.';return}m.textContent='Preparing...';sb.storage.from('d30-admin-docs').createSignedUrl(F,60,{download:F}).then(function(x){if(x.error||!x.data){m.textContent='The guide is not available yet. Tell your instructor.';return}m.textContent='';location.href=x.data.signedUrl})};
 el.querySelectorAll('.tabs button').forEach(function(b){b.onclick=function(){tab=b.getAttribute('data-t');window.helpRender(el)}});
 el.querySelectorAll('[data-rm]').forEach(function(c){c.onchange=function(){var d=rd();d[c.getAttribute('data-rm')]=c.checked;wr(d);var dt=c.closest('details');dt.classList.toggle('done',c.checked);var n=window.D30R.stages.filter(function(s){return d[s.n]}).length;el.querySelector('.prog').textContent=n+' of '+window.D30R.stages.length+' stages ticked. Tick a stage when you are done.'}});
};
})();
