/* Ticket queue simulator. Ticket data in tickets.js (window.D30T) */
(function(){
var E=window.tkEsc,S=window.tkStore;
function fmt(s){var m=Math.floor(s/60),x=s%60;return m+':'+('0'+x).slice(-2)}
var tm=null;function stop(){if(tm){clearInterval(tm);tm=null}}
window.TKM.push({id:'tix',label:'Ticket simulator',
 html:function(){
  var T=window.D30T||[],rec=S.get('tix',{});
  var h='<div class="box"><h2>Support ticket queue</h2><p class="muted">Work real-style support tickets against an SLA clock. For each ticket: read it, choose your first move, write your resolution note, then compare with a model note and tick what you covered. Do not paste real client or employer data into your notes.</p></div><div id="tl">';
  T.forEach(function(t,i){var r=rec[t.id];h+='<div class="box"><div><span class="chip '+(t.pri==='P1'?'no':'')+'">'+t.pri+'</span><span class="chip">SLA '+(t.sla>=60?(t.sla/60)+' h':t.sla+' min')+'</span>'+(r?'<span class="chip ok">Done · '+r.score+'/'+r.max+'</span>':'')+'</div><h3>'+E(t.id+' · '+t.title)+'</h3><p class="muted">Related course days: '+E(t.d)+'</p><button class="b" type="button" data-t="'+i+'">'+(r?'Try again':'Open ticket')+'</button></div>'});
  return h+'</div><div id="tw"></div>'},
 init:function(r){
  var T=window.D30T||[],list=r.querySelector('#tl'),w=r.querySelector('#tw');
  list.onclick=function(e){var b=e.target.closest('button[data-t]');if(b)open(+b.getAttribute('data-t'))};
  function open(i){
    stop();var t=T[i],el=0,tri=null;list.classList.add('hide');
    w.innerHTML='<button class="b alt" type="button" id="bk">‹ Back to queue</button><div class="box"><div><span class="chip '+(t.pri==='P1'?'no':'')+'">'+t.pri+'</span><span class="chip">SLA '+fmt(t.sla*60)+'</span></div><h2>'+E(t.id+' · '+t.title)+'</h2><p class="muted">From '+E(t.from)+'</p><div class="ans">'+E(t.body)+'</div><div class="muted">Time on ticket</div><div class="tmr" id="clk">0:00</div><div class="muted" id="slx"></div></div>'
    +'<div class="box" id="s1"><h3>Step 1 · Triage</h3><p><b>'+E(t.tri.q)+'</b></p>'+t.tri.opts.map(function(o,k){return '<button class="b alt" style="display:block;width:100%;text-align:left" type="button" data-o="'+k+'">'+E(o)+'</button>'}).join('')+'<div id="s1r"></div></div><div id="s2"></div>';
    w.querySelector('#bk').onclick=function(){stop();w.innerHTML='';list.classList.remove('hide');window.tkRender(r.closest('#tk'))};
    var clk=w.querySelector('#clk'),slx=w.querySelector('#slx');
    tm=setInterval(function(){el++;clk.textContent=fmt(el);},1000);
    w.querySelector('#s1').onclick=function(e){var b=e.target.closest('button[data-o]');if(!b||tri!==null)return;tri=+b.getAttribute('data-o');var ok=tri===t.tri.best;
      b.style.background=ok?'#e4f5ec':'#fdf0ee';w.querySelector('#s1r').innerHTML='<div class="'+(ok?'chip ok':'chip no')+'">'+(ok?'Good first move':'Not the best first move')+'</div><p>'+E(t.tri.why)+'</p>'+(ok?'':'<p class="muted">Best move: '+E(t.tri.opts[t.tri.best])+'</p>');
      w.querySelector('#s2').innerHTML='<div class="box"><h3>Step 2 · Write your resolution note</h3><p class="muted">Write what you found, what you did and why, as you would in the ticket. Include evidence, the fix, who confirmed it and the root cause.</p><textarea id="nt" placeholder="Type your resolution note"></textarea><button class="b" type="button" id="sb">Submit and compare</button></div><div id="s3"></div>';
      w.querySelector('#sb').onclick=function(){var txt=w.querySelector('#nt').value.trim();if(txt.length<30){alert('Write a fuller note first.');return}stop();w.querySelector('#sb').classList.add('hide');w.querySelector('#nt').readOnly=true;
        var late=el>t.sla*60;
        w.querySelector('#s3').innerHTML='<div class="box"><h3>Step 3 · Compare</h3><p>You took '+fmt(el)+' on the ticket. '+(late?'<span class="chip no">Over SLA in this practice run</span>':'<span class="chip ok">Within SLA</span>')+'</p><h3>Model resolution note</h3><div class="ans">'+E(t.note)+'</div><h3>What a strong note covers. Tick what yours included.</h3>'+t.must.map(function(m,k){return '<label style="display:block;margin:6px 0"><input type="checkbox" data-m="'+k+'"> '+E(m)+'</label>'}).join('')+'<h3>When to escalate</h3><p>'+E(t.esc)+'</p><button class="b" type="button" id="fin">Finish ticket</button></div>';
        w.querySelector('#fin').onclick=function(){var n=w.querySelectorAll('input[data-m]:checked').length,score=n+(tri===t.tri.best?1:0),max=t.must.length+1;var rec=S.get('tix',{});rec[t.id]={score:score,max:max,t:Date.now()};S.set('tix',rec);w.querySelector('#bk').click()}}};
  }
 }});
})();
