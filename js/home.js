"use strict";
/* ---------- home ---------- */
function filtered(){
 var s=f.q.trim().toLowerCase();
 return QS.filter(function(q){return (f.cat==="All"||q.c===f.cat)&&(f.diff==="All"||q.d===f.diff)&&(!f.hide||!mem.done[q.id])&&(!s||(q.t+" "+q.real+" "+q.s+" "+q.c).toLowerCase().indexOf(s)>-1)}).sort(function(a,b){return DORD[a.d]-DORD[b.d]});
}
function gridHTML(){
 var list=filtered();
 if(!list.length)return '<div class="empty">No questions match. Clear the search or pick another filter.</div>';
 return '<div class="grid">'+list.map(function(q){
  return '<a class="card" href="#q-'+q.id+'" style="--c:'+CCOL[q.c]+'"><div class="card-top"><span class="cat"><i></i>'+esc(q.c)+'</span><span class="tags"><span class="xpt">+'+XPV[q.d]+' XP</span><span class="diff d-'+q.d+'">'+q.d+'</span></span></div><h3>'+esc(q.t)+'</h3><p class="real">Real-world: '+esc(q.real)+'</p>'+(q.asked?'<p class="asked">'+esc(q.asked)+'</p>':'')+'<span class="done-mark">'+(mem.done[q.id]?"Completed":((mem.step[q.id]||0)>1?'<span class="wip">In progress, step '+mem.step[q.id]+' of 5</span>':""))+'</span></a>';
 }).join("")+'</div>';
}
function filtersHTML(){
 var cats=["All"].concat(CATS.map(function(c){return c[0]}));
 var diffs=["All","Easy","Medium","Hard"];
 return '<div class="filters"><div class="frow"><label class="sr" for="q">Search questions</label><input class="search" id="q" type="search" placeholder="Search: RAG, voice, caching, GPUs..." value="'+esc(f.q)+'" autocomplete="off"><label class="chk" for="hide"><input type="checkbox" id="hide"'+(f.hide?" checked":"")+'> Hide completed</label></div>'+
 '<div class="frow" role="group" aria-label="Category">'+cats.map(function(c){var n=c==="All"?N:QS.filter(function(q){return q.c===c}).length;return '<button class="fchip" data-act="cat" data-v="'+esc(c)+'" aria-pressed="'+(f.cat===c)+'">'+esc(c)+' ('+n+')</button>'}).join("")+'</div>'+
 '<div class="frow" role="group" aria-label="Difficulty">'+diffs.map(function(d){return '<button class="fchip" data-act="diff" data-v="'+d+'" aria-pressed="'+(f.diff===d)+'">'+d+'</button>'}).join("")+'</div></div>';
}
function home(){
 var dc=doneCount(),st=streak();
 var last=mem.last&&byId[mem.last.id]&&!mem.done[mem.last.id]?mem.last:null,nx=last?byId[last.id]:nextUp();
 var cta=last?"Continue: "+short(nx.t):(dc?"Next lesson: "+short(nx.t):"Start the beginner path");
 var x=xpNow(),ri=rankIx(x),nr=RANKS[ri+1],lo=RANKS[ri][0],rp=nr?Math.round((x-lo)/(nr[0]-lo)*100):100;
 var ds=["Easy","Medium","Hard"].map(function(d){var all=QS.filter(function(q){return q.d===d}),k=all.filter(function(q){return mem.done[q.id]}).length;return '<div class="ds '+d.charAt(0).toLowerCase()+'"><span>'+d+' <b>'+k+'/'+all.length+'</b></span><div class="bar"><i style="width:'+Math.round(k/all.length*100)+'%"></i></div></div>'}).join("");
 var nlab=last?"Continue, step "+last.step+" of 5":(mem.done[nx.id]?"Review this lesson":"Start this lesson");
 return '<section class="hero"><div class="h-copy"><h1>System design, practised the way interviews actually go.</h1><p class="sub">'+N+' real questions, from a URL shortener to ChatGPT and AI agents. Think it through, check the answer, and watch the architecture take shape. Free, no sign-up. Your progress stays in this browser.</p><div class="cta"><button class="btn pri" data-act="browse">Browse all '+N+' questions</button><a class="btn" href="#fundamentals">Read the fundamentals</a></div><ol class="flow" aria-label="How a lesson works">'+STEPS.map(function(s2,k){return '<li><b>'+(k+1)+'</b>'+s2+'</li>'}).join("")+'</ol></div>'+
 '<article class="nextup glass" aria-label="Next lesson"><div class="nu-top"><span>'+(last?"Pick up where you left off":"Next up")+'</span><span class="tags"><span class="xpt">+'+XPV[nx.d]+' XP</span><span class="diff d-'+nx.d+'">'+nx.d+'</span></span></div><h2>'+esc(nx.t)+'</h2><p class="real">Real-world: '+esc(nx.real)+'</p>'+(nx.eli?'<p class="nu-eli">'+esc(nx.eli)+'</p>':'')+'<div class="nu-dgm">'+diagramHTML(nx,3).replace(/ new"/g,'"')+'</div><a class="btn pri big" href="#q-'+nx.id+'">'+nlab+'</a></article></section>'+
 '<section class="lvband glass" aria-label="Your level"><div class="lv-a"><small>Level '+(ri+1)+' of '+RANKS.length+'</small><strong>'+RANKS[ri][1]+'</strong></div><div class="lv-b"><div class="lv-xp"><span><b>'+x+'</b> XP</span><span>'+(nr?(nr[0]-x)+' to '+nr[1]:'Top level')+'</span></div><div class="bar" role="progressbar" aria-label="Progress to next level" aria-valuemin="0" aria-valuemax="100" aria-valuenow="'+rp+'"><i style="width:'+rp+'%"></i></div></div><div class="dstats">'+ds+'</div><div class="resume">'+(st?'<span class="streak">'+(st===1?"Learned today":st+" days in a row")+'</span>':"")+'<span>'+esc(cheer(dc))+'</span></div></section>'+
 '<section class="sec"><div class="sec-h"><h2>Beginner path</h2><p>Eight lessons, easiest first. Do them in order.</p></div><ol class="path">'+PATH.map(function(id,i){var q=byId[id];return '<li><a class="pstep'+(mem.done[id]?" dn":"")+'" href="#q-'+id+'"><span class="pn">'+String(i+1).padStart(2,"0")+'</span><span class="pt">'+esc(short(q.t))+'</span><span class="diff d-'+q.d+'" style="align-self:flex-start">'+q.d+'</span></a></li>'}).join("")+'</ol></section>'+
 '<section class="sec" id="browse"><div class="sec-h"><h2>All '+N+' questions</h2><p>Easiest first. Based on questions reported from real interviews.</p></div>'+filtersHTML()+'<div id="grid">'+gridHTML()+'</div></section>';
}
