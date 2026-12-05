"use strict";
function pickRes(q){
 var sc=function(x){return ((" "+(x[4]||"")+" ").indexOf(" "+q.id+" ")>-1?2:0)+(x[3].indexOf(q.c)>-1?1:0)};
 return RES.map(function(x,i){return [sc(x),i,x]}).filter(function(a){return a[0]>0}).sort(function(a,b){return b[0]-a[0]||a[1]-b[1]}).slice(0,3).map(function(a){return a[2]});
}
function resList(a){return '<ul class="res">'+a.map(function(x){return '<li><a href="'+esc(x[1])+'" target="_blank" rel="noopener">'+esc(x[0])+'</a><span>'+esc(x[2])+'</span></li>'}).join("")+'</ul>'}
function resources(){
 return '<div class="prose"><h1>Where to go deeper</h1><p class="sub">Free papers, docs and posts that the lessons build on, grouped by topic. Each lesson also links three of these at the end.</p></div><div class="fgrid" style="margin-top:22px">'+CATS.map(function(c){var a=RES.filter(function(x){return x[3][0]===c[0]});return a.length?'<section class="panel" style="border-top:4px solid '+c[1]+'"><h2 style="font-size:20px">'+esc(c[0])+'</h2>'+resList(a)+'</section>':""}).join("")+'</div>';
}
