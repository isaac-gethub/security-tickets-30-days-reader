(function(){
var BK='d30-admin-docs';
var INFO={
'Reader_User_Guide.docx':['Reader User Guide','How trainees and instructors use the Hands-On Reader and Toolkit.'],
'AddOn_User_Guide.docx':['Add-On User Guide','How trainees use the S/4HANA Security Add-On course.'],
'Trainee_Roadmap.docx':['Trainee Roadmap','Nine stages from first sign-in to the first week on the job.'],
'README_and_Deployment_Note.docx':['README and Deployment Note','Files, database objects, job feed, deployment and test checklist for both apps.'],
'Thirty_Days_Interview_Readiness_Evidence.docx':['Interview Readiness Evidence','Job evidence, skills-to-days table and feature narrative.']};
function E(s){return String(s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function sbc(){return window.D30SB||window.sb||null}
window.admRender=async function(el){
  var sb=sbc();
  el.innerHTML='<div class="card"><h2>Admin: documents</h2><p class="muted">Loading…</p></div>';
  if(!sb||!window.TKSTAFF){el.innerHTML='<div class="card"><h2>Admin</h2><p>This area is for instructors and administrators.</p></div>';return}
  var r=await sb.storage.from(BK).list('',{limit:100,sortBy:{column:'name',order:'asc'}});
  var h='<div class="card"><h2>Admin: documents</h2><p class="muted">Word documents for staff only. They are stored in a private area that only instructor and administrator accounts can open. Downloads are one-time links.</p>';
  if(r.error){h+='<p>The documents could not be loaded: '+E(r.error.message)+'</p>'}
  else{
    var rows=(r.data||[]).filter(function(f){return f.name&&f.name.charAt(0)!=='.'});
    if(!rows.length)h+='<p>No documents have been added yet.</p>';
    rows.forEach(function(f){var i=INFO[f.name]||[f.name.replace(/_/g,' ').replace(/\.docx$/i,''),''];
      h+='<div class="qa"><p class="qq">'+E(i[0])+'</p>'+(i[1]?'<p>'+E(i[1])+'</p>':'')+'<button class="btn" data-dl="'+E(f.name)+'" type="button">Download</button></div>'});
  }
  h+='<p id="admmsg" class="muted"></p>';
  h+='<div id="admup" class="hide"><h3>Add or replace a document</h3><p class="muted">Choose a .docx file. A file with the same name replaces the old one.</p><input type="file" id="admf" accept=".docx"><button class="btn alt" id="admgo" type="button">Upload</button></div></div>';
  el.innerHTML=h;
  var msg=el.querySelector('#admmsg');
  el.querySelectorAll('[data-dl]').forEach(function(b){b.onclick=async function(){
    msg.textContent='Preparing…';var n=b.getAttribute('data-dl');
    var s=await sb.storage.from(BK).createSignedUrl(n,60,{download:n});
    if(s.error){msg.textContent='Could not prepare the download: '+s.error.message;return}
    msg.textContent='';location.href=s.data.signedUrl}});
  try{var a=await sb.rpc('d30_is_admin');if(a&&a.data){var up=el.querySelector('#admup');up.classList.remove('hide');
    el.querySelector('#admgo').onclick=async function(){var f=el.querySelector('#admf').files[0];
      if(!f){msg.textContent='Choose a file first.';return}
      if(!/\.docx$/i.test(f.name)){msg.textContent='Only .docx files can be added.';return}
      var nm=f.name.replace(/[^A-Za-z0-9._-]/g,'_');msg.textContent='Uploading…';
      var u=await sb.storage.from(BK).upload(nm,f,{upsert:true,contentType:'application/vnd.openxmlformats-officedocument.wordprocessingml.document'});
      if(u.error){msg.textContent='Upload failed: '+u.error.message;return}
      window.admRender(el)}}}catch(e){}
};
})();
