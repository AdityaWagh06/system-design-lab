"use strict";
/* diagram */
function diagramHTML(q,level){
 var comps=q.comps.filter(function(c){return c[2]<=level});
 if(!comps.length)return '<div class="dgm-empty">The architecture appears here once you reveal the answer in step 3.</div>';
 var out="",first=true;
 LAYERS.forEach(function(L){
  var cs=comps.filter(function(c){return c[1]===L[0]});
  if(!cs.length)return;
  if(!first)out+='<div class="arrow" aria-hidden="true"></div>';
  first=false;
  out+='<div class="lay" style="--c:'+L[2]+'"><div class="lay-h">'+L[1]+'</div><div class="chips">'+cs.map(function(c){return '<span class="dchip'+(c[2]===level?" new":"")+'">'+esc(c[0])+'</span>'}).join("")+'</div></div>';
 });
 return out;
}
