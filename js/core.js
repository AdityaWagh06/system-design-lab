"use strict";
var COFFEE_URL="https://www.buymeacoffee.com/yourname";
var $=function(s,r){return (r||document).querySelector(s)};
var esc=function(s){return String(s).replace(/[&<>"']/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]})};
var CATS=[["LLM Apps","#4f6bff"],["RAG & Search","#0e9bb0"],["AI Agents","#8e4fe0"],["Generative","#d6409f"],["ML Systems","#d68a00"],["Core Systems","#1f9d6b"]];
var CCOL={};CATS.forEach(function(c){CCOL[c[0]]=c[1]});
var LAYERS=[["client","Clients","#6b7a90"],["edge","Edge","#0e9bb0"],["app","Services","#4f6bff"],["ai","AI / ML","#d6409f"],["async","Async + streams","#d68a00"],["data","Data stores","#1f9d6b"]];
var PATH=["url-short","kv-cache","counter","summarizer","faq-search","site-bot","chatgpt","rag-support"];
var STEPS=["Clarify","Estimate","Design","Deep dive","Wrap up"];
var N=QS.length;
var byId={};QS.forEach(function(q){byId[q.id]=q;if(!q.eli&&window.ELI)q.eli=window.ELI[q.id]});
var DORD={Easy:0,Medium:1,Hard:2},XPV={Easy:10,Medium:20,Hard:30};
var RANKS=[[0,"Intern"],[60,"Junior engineer"],[200,"Engineer"],[450,"Senior engineer"],[800,"Staff engineer"],[1200,"Principal engineer"]];

/* progress (per viewer, light convenience) */
var mem={done:{},step:{},quiz:{},notes:{},rev:{},days:{},last:null};
try{var raw=localStorage.getItem("aisd.v1");if(raw){var p=JSON.parse(raw);mem.done=p.done||{};mem.step=p.step||{};mem.quiz=p.quiz||{};mem.notes=p.notes||{};mem.rev=p.rev||{};mem.days=p.days||{};mem.last=p.last||null}}catch(e){}
function save(){try{localStorage.setItem("aisd.v1",JSON.stringify(mem))}catch(e){}}
function doneCount(){return Object.keys(mem.done).length}
function xpNow(){return Object.keys(mem.done).reduce(function(t,id){return t+(byId[id]?XPV[byId[id].d]:0)},0)}
function rankIx(x){var i=0;RANKS.forEach(function(r,k){if(x>=r[0])i=k});return i}
function lvlChip(){var e=document.getElementById("lvl");if(!e)return;var x=xpNow();e.innerHTML='<b>Lv '+(rankIx(x)+1)+'</b> '+x+' XP'}
function dayKey(d){return d.getFullYear()+"-"+(d.getMonth()+1)+"-"+d.getDate()}
function learnedToday(){mem.days[dayKey(new Date())]=1;save()}
function streak(){var d=new Date(),n=0;if(!mem.days[dayKey(d)])d.setDate(d.getDate()-1);while(mem.days[dayKey(d)]){n++;d.setDate(d.getDate()-1)}return n}
function nextUp(){for(var i=0;i<PATH.length;i++)if(!mem.done[PATH[i]])return byId[PATH[i]];return QS.find(function(q){return !mem.done[q.id]})||QS[0]}
function cheer(dc){return dc===0?"Start with one lesson. It takes about ten minutes.":dc===1?"First lesson done. That's the hardest one.":dc<5?"Good start. Keep the momentum.":dc<10?"You're building a real foundation.":dc<25?"Solid progress. Most people never get this far.":dc<N?"Past halfway. You know this stuff now.":"All "+N+" done. You've finished the whole lab."}

var f={cat:"All",diff:"All",q:"",hide:false};
var ls=null;

function short(t){var s=t.replace(/^Design (a |an )?/i,"");return s.charAt(0).toUpperCase()+s.slice(1)}
function rich(t){
 var out="",ol=[];
 function flush(){if(ol.length){out+="<ol>"+ol.map(function(x){return "<li>"+esc(x)+"</li>"}).join("")+"</ol>";ol=[]}}
 String(t).split("\n").forEach(function(l){var m=l.match(/^\d+\.\s+(.*)$/);if(m){ol.push(m[1])}else{flush();if(l.trim())out+="<p>"+esc(l)+"</p>"}});
 flush();return out;
}
function shuffle(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1));var t=a[i];a[i]=a[j];a[j]=t}return a}
