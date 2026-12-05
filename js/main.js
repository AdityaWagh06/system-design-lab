"use strict";
/* ---------- routing ---------- */
function route(){
 var h=(location.hash||"#home").slice(1),app=$("#app"),r="home";
 ls=null;
 if(h.indexOf("q-")===0&&byId[h.slice(2)]){r="lesson";openLesson(h.slice(2))}
 else if(h==="fundamentals"){r=h;app.innerHTML=fundamentals()}
 else if(h==="calculator"){r=h;app.innerHTML=calculator();calcUpdate()}
 else if(h==="sources"){r=h;app.innerHTML=about()}
 else if(h==="resources"){r=h;app.innerHTML=resources()}
 else{app.innerHTML=home()}
 document.querySelectorAll("#links a").forEach(function(a){var on=a.getAttribute("data-r")===(r==="lesson"?"home":r);if(on)a.setAttribute("aria-current","page");else a.removeAttribute("aria-current")});
 lvlChip();window.scrollTo(0,0);
}

/* ---------- events ---------- */
document.addEventListener("click",function(e){
 var b=e.target.closest("[data-act]");if(!b)return;
 var a=b.getAttribute("data-act");
 if(a==="cat"){f.cat=b.getAttribute("data-v");rerenderFilters()}
 else if(a==="diff"){f.diff=b.getAttribute("data-v");rerenderFilters()}
 else if(a==="browse"){var s=$("#browse");if(s)s.scrollIntoView({behavior:"smooth"})}
 else if(a==="step"){setStep(+b.getAttribute("data-n"))}
 else if(a==="next"){setStep(ls.step+1)}
 else if(a==="prev"){setStep(ls.step-1)}
 else if(a==="reveal"){var n=ls.step;ls.rev[n]=true;learnedToday();$("#ans-"+n).hidden=false;b.hidden=true;var pk=b.nextElementSibling;if(pk)pk.hidden=true;updateDiagram()}
 else if(a==="pick"){var q=byId[ls.id];ls.picked=+b.getAttribute("data-i");mem.quiz[ls.id]=ls.opts[ls.picked].ok?1:0;save();$("#stepbox").innerHTML=stepHTML(5)}
 else if(a==="retry"){var q2=byId[ls.id];ls.picked=null;ls.opts=shuffle(q2.quiz[1].map(function(t,i){return {t:t,ok:i===q2.quiz[2]}}));$("#stepbox").innerHTML=stepHTML(5)}
 else if(a==="finish"){var r0=rankIx(xpNow());mem.done[ls.id]=1;learnedToday();var r1=rankIx(xpNow());ls.rankUp=r1>r0?RANKS[r1][1]:null;lvlChip();var t=$("#donetag");if(t)t.hidden=false;$("#stepbox").innerHTML=stepHTML(5)}
 else if(a==="preset"){var P=PRESETS[b.getAttribute("data-p")];Object.keys(P).forEach(function(k){$("#"+k).value=P[k]});calcUpdate()}
});
function rerenderFilters(){
 var q=$("#q"),sel=q?q.selectionStart:0;
 var sec=$("#browse");if(!sec)return;
 sec.querySelector(".filters").outerHTML=filtersHTML();
 $("#grid").innerHTML=gridHTML();
}
document.addEventListener("input",function(e){
 var t=e.target;
 if(t.id==="q"){f.q=t.value;$("#grid").innerHTML=gridHTML()}
 else if(t.hasAttribute&&t.hasAttribute("data-calc")){calcUpdate()}
 else if(t.hasAttribute&&t.hasAttribute("data-note")&&ls){ls.notes[t.getAttribute("data-note")]=t.value;save()}
});
document.addEventListener("change",function(e){if(e.target.id==="hide"){f.hide=e.target.checked;$("#grid").innerHTML=gridHTML()}});
document.addEventListener("keydown",function(e){
 if(!ls)return;var tg=e.target&&e.target.tagName;if(tg==="TEXTAREA"||tg==="INPUT")return;
 if(e.key==="ArrowRight")setStep(ls.step+1);else if(e.key==="ArrowLeft")setStep(ls.step-1);
});
window.addEventListener("hashchange",route);
["coffee","coffee2"].forEach(function(id){var a=document.getElementById(id);if(a)a.href=COFFEE_URL});
route();
