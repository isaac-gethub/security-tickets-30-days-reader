/* Timed mock interview with spaced review */
(function(){
var E=window.tkEsc,S=window.tkStore,Q=function(){return window.D30Q||{}};
var DAY=86400000;
function all(){var o=[];Object.keys(Q()).forEach(function(d){Q()[d].forEach(function(x,i){o.push({id:d+'-'+i,d:+d,t:x.t,q:x.q,a:x.a})})});return o}
function shuffle(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=a[i];a[i]=a[j];a[j]=t}return a}
function pick(mode,from,to,n){
  var rec=S.get('mock',{}),now=Date.now(),pool=all().filter(function(x){return x.d>=from&&x.d<=to});
  if(mode==='review'){
    var due=pool.filter(function(x){var r=rec[x.id];return r&&(r.s<2||now-r.t>7*DAY)});
    due.sort(function(a,b){return (rec[a.id].s-rec[b.id].s)||(rec[a.id].t-rec[b.id].t)});
    return due.slice(0,n);
  }
  return shuffle(pool).slice(0,n);
}
var run=null,tm=null;
function stop(){if(tm){clearInterval(tm);tm=null}}
window.TKM.push({id:'mock',label:'Mock interview',
 html:function(){
  var rec=S.get('mock',{}),k=Object.keys(rec),weak=k.filter(function(x){return rec[x].s<2}).length;
  return '<div id="mset" class="box"><h2>Set up your mock interview</h2><p class="muted">Answer aloud as you would in the real interview. You get 2 minutes per question. Then read the model answer and score yourself honestly.</p>'
  +'<div class="row"><div><label>Days to draw from</label><select id="mf"><option value="1-30">All 30 days</option><option value="1-5">Days 1 to 5</option><option value="6-10">Days 6 to 10</option><option value="11-15">Days 11 to 15</option><option value="16-20">Days 16 to 20</option><option value="21-25">Days 21 to 25</option><option value="26-30">Days 26 to 30</option></select></div>'
  +'<div><label>Number of questions</label><select id="mn"><option>5</option><option>8</option><option>10</option></select></div></div>'
  +'<button class="b" type="button" id="mst">Start mock interview</button><button class="b alt" type="button" id="mrv">Spaced review ('+weak+' weak, '+k.length+' answered)</button>'
  +'<p class="muted">Spaced review replays questions you scored below Solid, plus any you have not seen for 7 days.</p></div><div id="mrun"></div>'},
 init:function(r){
  var out=r.querySelector('#mrun'),set=r.querySelector('#mset');
  function start(mode){
    var f=r.querySelector('#mf').value.split('-'),n=+r.querySelector('#mn').value;
    var qs=pick(mode,+f[0],+f[1],n);
    if(!qs.length){out.innerHTML='<div class="warn">'+(mode==='review'?'Nothing is due for review yet. Run a normal mock interview first.':'No questions found.')+'</div>';return}
    run={qs:qs,i:0,sc:[],mode:mode};set.classList.add('hide');show();
  }
  function show(){
    stop();var x=run.qs[run.i],left=120;
    out.innerHTML='<div class="box"><div class="muted">Question '+(run.i+1)+' of '+run.qs.length+' · Day '+x.d+' · '+(x.t==='S'?'Scenario':'Often asked')+'</div><div class="qq">'+E(x.q)+'</div><div class="tmr" id="tt">2:00</div><div class="muted">Say your answer aloud, then reveal the model answer.</div><button class="b" type="button" id="rv">Reveal model answer</button></div><div id="sc"></div>';
    var tt=out.querySelector('#tt');
    tm=setInterval(function(){left--;if(left<0){stop();return}tt.textContent=Math.floor(left/60)+':'+('0'+left%60).slice(-2);tt.className='tmr'+(left<=20?' low':'')},1000);
    out.querySelector('#rv').onclick=function(){stop();this.classList.add('hide');
      out.querySelector('#sc').innerHTML='<div class="box"><h3>Model answer</h3><div class="ans">'+E(x.a)+'</div><h3>How did your answer compare?</h3><button class="b alt" data-s="0">Missed it</button><button class="b alt" data-s="1">Partly</button><button class="b" data-s="2">Solid</button></div>';
      out.querySelector('#sc').onclick=function(e){var b=e.target.closest('button[data-s]');if(!b)return;var s=+b.getAttribute('data-s');
        var rec=S.get('mock',{});rec[x.id]={s:s,t:Date.now()};S.set('mock',rec);run.sc.push({x:x,s:s});run.i++;if(run.i<run.qs.length)show();else done()}};
  }
  function done(){
    stop();var tot=run.sc.reduce(function(a,b){return a+b.s},0),max=run.sc.length*2,pct=Math.round(100*tot/max);
    var weak=run.sc.filter(function(z){return z.s<2}).map(function(z){return z.x.d}),wd=[];weak.forEach(function(d){if(wd.indexOf(d)<0)wd.push(d)});wd.sort(function(a,b){return a-b});
    var msg=pct>=80?'Interview-ready on these topics. Keep them warm with spaced review.':pct>=50?'Getting there. Revise the days below, then run the mock again.':'Go back to the day notes and lab steps for the days below, then try again.';
    out.innerHTML='<div class="box"><h2>Result</h2><div class="big">'+pct+'%</div><p>'+tot+' of '+max+' points. '+msg+'</p>'+(wd.length?'<h3>Revise</h3>'+wd.map(function(d){return '<span class="chip no">Day '+d+'</span>'}).join(''):'<span class="chip ok">No weak areas this round</span>')+'<div><button class="b" type="button" id="ag">Another round</button></div></div>';
    out.querySelector('#ag').onclick=function(){out.innerHTML='';set.classList.remove('hide');window.tkRender(r.closest('#tk'))};
  }
  r.querySelector('#mst').onclick=function(){start('new')};
  r.querySelector('#mrv').onclick=function(){start('review')};
 }});
})();
