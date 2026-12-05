"use strict";
/* ---------- lesson ---------- */
function openLesson(id){
 var q=byId[id];
 ls={id:id,step:1,rev:(mem.rev[id]=mem.rev[id]||{}),notes:(mem.notes[id]=mem.notes[id]||{}),picked:null,opts:shuffle(q.quiz[1].map(function(t,i){return {t:t,ok:i===q.quiz[2]}}))};
 $("#app").innerHTML='<a class="crumb" href="#home">&larr; All questions</a><header class="lhead" style="--c:'+CCOL[q.c]+'"><div class="meta"><span class="cat"><i></i>'+esc(q.c)+'</span><span class="diff d-'+q.d+'">'+q.d+'</span><span class="xpt">+'+XPV[q.d]+' XP</span><span class="tag ok" id="donetag" '+(mem.done[id]?"":"hidden")+'>Completed</span></div><h1>'+esc(q.t)+'</h1><p class="real mono">Real-world: '+esc(q.real)+'</p>'+(q.asked?'<p class="asked">'+esc(q.asked)+'</p>':"")+'</header><nav class="stepper" id="stepper" aria-label="Lesson steps"></nav><div class="lgrid"><section class="panel" id="stepbox" aria-live="polite"></section><aside class="panel dgm" id="dgm" aria-label="Architecture so far"></aside></div>';
 setStep(!mem.done[id]&&mem.last&&mem.last.id===id?mem.last.step:1,true);
}
function level(){if(ls.step===5)return 4;return ls.rev[4]?4:(ls.rev[3]?3:0)}
function updateDiagram(){
 var q=byId[ls.id],lv=level(),n=q.comps.filter(function(c){return c[2]<=lv}).length;
 $("#dgm").innerHTML='<div class="dgm-h"><h2>Architecture so far</h2><span>'+n+' / '+q.comps.length+' components</span></div>'+diagramHTML(q,lv);
}
function updateStepper(){
 var seen=mem.step[ls.id]||0;
 $("#stepper").innerHTML=STEPS.map(function(s,i){var n=i+1,cls=n===ls.step?" on":(n<=seen?" seen":"");return '<button class="st'+cls+'" data-act="step" data-n="'+n+'"'+(n===ls.step?' aria-current="step"':"")+'><b>0'+n+'</b>'+s+'</button>'}).join("");
}
function think(n,prompt,answer){
 var rv=!!ls.rev[n];
 return '<div class="think"><p class="think-h">Think first</p><p>'+esc(prompt)+'</p><label class="sr" for="note-'+n+'">Your notes</label><textarea id="note-'+n+'" data-note="'+n+'" rows="3" placeholder="A rough guess is fine. Only you see this, and it stays saved on this device.">'+esc(ls.notes[n]||"")+'</textarea><button class="btn pri" data-act="reveal" id="rv-'+n+'"'+(rv?" hidden":"")+'>'+(ls.notes[n]?"Compare with the answer":"Show the answer")+'</button>'+(rv?"":'<p class="peek">Stuck? Peeking is fine. Reading the answer still teaches you.</p>')+'</div><div class="answer" id="ans-'+n+'"'+(rv?"":" hidden")+'>'+answer+'</div>';
}
function quizHTML(q){
 var p=ls.picked,ok=p!=null&&ls.opts[p].ok;
 return '<div class="quiz"><p class="qq">'+esc(q.quiz[0])+'</p><div class="opts">'+ls.opts.map(function(o,i){var c=p==null?"":(o.ok?" ok":(i===p?" bad":""));return '<button class="opt'+c+'" data-act="pick" data-i="'+i+'"'+(p!=null?" disabled":"")+'>'+esc(o.t)+'</button>'}).join("")+'</div>'+(p!=null?'<p class="verdict '+(ok?"ok":"bad")+'">'+(ok?"Correct, nice work.":"Not quite, and that's fine. Here's why:")+'</p><p>'+esc(q.quiz[3])+'</p><button class="linkbtn" data-act="retry">Try again</button>':'')+'</div>';
}
function stepHTML(n){
 var q=byId[ls.id],h="";
 if(n===1){
  h='<h2>Clarify the problem</h2><p class="lead">'+esc(q.s)+'</p>'+(q.eli?'<div class="eli"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.6 1-2.1A6 6 0 0 0 12 3Z" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/></svg><div><strong>In plain words</strong><p>'+esc(q.eli)+'</p></div></div>':'')+think(1,"In an interview, which three requirements would you state or ask about before drawing anything?",'<div class="two"><div class="callout"><h3>Functional</h3><ul>'+q.fr.map(function(x){return "<li>"+esc(x)+"</li>"}).join("")+'</ul></div><div class="callout"><h3>Non-functional</h3><ul>'+q.nfr.map(function(x){return "<li>"+esc(x)+"</li>"}).join("")+'</ul></div></div><p class="habit">Spend the first two minutes confirming scope and the numbers that matter. Then start drawing.</p>');
 }else if(n===2){
  h='<h2>Estimate the scale</h2><p class="lead">Rough numbers tell you what the hard part is.</p>'+think(2,"Do the back-of-envelope first. How much traffic, data or compute does this need, and what is the real bottleneck?",rich(q.est)+'<p><a class="ilink" href="#calculator">Open the calculator</a> and try your own numbers.</p>');
 }else if(n===3){
  h='<h2>Design the system</h2><p class="lead">Follow one request from the user to the answer.</p>'+think(3,"List the components a single request passes through, in order.",rich(q.design)+'<p class="habit">Check the diagram on the right. Each layer is a decision you should be able to defend.</p>');
 }else if(n===4){
  h='<h2>Deep dive: '+esc(q.deep[0])+'</h2><p class="lead">Interviewers pick one area and keep asking why.</p>'+think(4,"How would you handle \""+q.deep[0]+"\"? Say what breaks first and how you would fix it.",'<p>'+esc(q.deep[1])+'</p><div class="callout"><h3>Trade-off to say out loud</h3><p>'+esc(q.trade)+'</p></div>');
 }else{
  var seen=mem.step[ls.id]||0,nq=nextUp();
  h='<h2>Wrap up</h2>'+quizHTML(q)+'<div class="two"><div class="callout"><h3>Interviewer follow-up</h3><p>'+esc(q.fu)+'</p></div><div class="callout"><h3>Pro tip</h3><p>'+esc(q.tip)+'</p></div></div><div class="callout deeper"><h3>Go deeper</h3>'+resList(pickRes(q))+'</div><ul class="check">'+STEPS.slice(0,4).map(function(s,i){return '<li class="'+((i+1)<=Math.max(seen,4)&&(i+1)<=seen?"on":"")+'">'+s+'</li>'}).join("")+'<li class="'+(ls.picked!=null?"on":"")+'">Quiz answered</li></ul>'+(mem.done[ls.id]?'<div class="finish"><p class="gain">+'+XPV[q.d]+' XP'+(ls.rankUp?'. New level: '+esc(ls.rankUp):'')+'</p><p class="fin-h">Lesson complete. '+esc(cheer(doneCount()))+'</p><p>You have finished '+doneCount()+' of '+N+' lessons'+(streak()>1?', '+streak()+' days in a row':'')+'.</p>'+(doneCount()<N?'<a class="btn pri" href="#q-'+nq.id+'">Next: '+esc(short(nq.t))+'</a>':'')+'<p class="soft">Saved you some prep time? <a href="'+esc(COFFEE_URL)+'" target="_blank" rel="noopener">Buy me a coffee</a>.</p></div>':'<button class="btn pri big" data-act="finish">Mark lesson complete</button>');
 }
 h+='<div class="stepnav"><button class="btn" data-act="prev"'+(n===1?" disabled":"")+'>Back</button><span class="mono">Step '+n+' of 5</span>'+(n<5?'<button class="btn pri" data-act="next">Next: '+STEPS[n]+'</button>':'<a class="btn" href="#home">All questions</a>')+'</div>';
 return h;
}
function setStep(n,initial){
 ls.step=Math.max(1,Math.min(5,n));
 mem.step[ls.id]=Math.max(mem.step[ls.id]||0,ls.step);mem.last={id:ls.id,step:ls.step};save();
 $("#stepbox").innerHTML=stepHTML(ls.step);
 updateStepper();updateDiagram();
 var sp=$("#stepper");if(!initial&&sp&&sp.getBoundingClientRect().top<0)sp.scrollIntoView({block:"start"});
 var el=$("#stepper .on");if(el&&el.scrollIntoView)el.scrollIntoView({block:"nearest",inline:"center"});
}
