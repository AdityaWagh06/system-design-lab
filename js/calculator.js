"use strict";
function fld(id,label,val,hint){return '<div class="fld"><label for="'+id+'">'+label+'</label><input id="'+id+'" type="number" inputmode="decimal" min="0" step="any" value="'+val+'" data-calc>'+(hint?'<small>'+hint+'</small>':"")+'</div>'}
function out(id,label){return '<div class="out"><span class="ol">'+label+'</span><strong id="'+id+'">-</strong></div>'}
function calculator(){
 return '<div class="prose"><h1>Back-of-envelope estimates</h1><p class="sub">Change a number and the results update. Use it to sanity-check your answers in the Estimate step.</p></div><div class="calc" style="margin-top:22px">'+
 '<section class="panel"><h2>Traffic and storage</h2>'+fld("t-dau","Daily active users",10000000)+fld("t-req","Requests per user per day",10)+fld("t-peak","Peak multiplier",3,"Peak traffic divided by average. 2 to 5 is typical.")+fld("t-kb","Stored per request (KB)",3)+fld("t-yrs","Retention (years)",1)+'<div class="outs">'+out("o-avg","Average requests/s")+out("o-peak","Peak requests/s")+out("o-day","Storage per day")+out("o-tot","Total storage")+out("o-bw","Peak bandwidth")+'</div></section>'+
 '<section class="panel"><h2>LLM compute</h2><div class="presets"><button class="btn" data-act="preset" data-p="chat">Chat app</button><button class="btn" data-act="preset" data-p="support">Support bot</button><button class="btn" data-act="preset" data-p="code">Code completion</button></div>'+fld("l-dau","Daily active users",10000000)+fld("l-msg","Messages per user per day",10)+fld("l-in","Input tokens per message",1500,"Includes history and retrieved context.")+fld("l-out","Output tokens per message",500)+fld("l-peak","Peak multiplier",3)+fld("l-tps","Output tokens/s per GPU (with batching)",2500,"An assumption. It varies a lot with model size and hardware.")+fld("l-price","GPU price per hour ($)",3)+'<div class="outs">'+out("p-avg","Messages/s (peak)")+out("p-out","Output tokens/s (peak)")+out("p-gpu","GPUs at peak")+out("p-cost","GPU cost per day")+out("p-day","Tokens per day (in + out)")+out("p-per","Cost per 1M output tokens")+'</div><p class="note">Rough only. It ignores prefill compute, idle capacity and redundancy, so real clusters need more.</p></section></div>';
}
var nf=new Intl.NumberFormat("en",{notation:"compact",maximumFractionDigits:2});
function fm(n){return isFinite(n)?nf.format(n):"-"}
function gb(g){return g>=1000?(g/1000).toFixed(g>=100000?0:1)+" TB":(g>=1?g.toFixed(g>=100?0:1)+" GB":(g*1000).toFixed(0)+" MB")}
function v(id){var e=document.getElementById(id);return e?(parseFloat(e.value)||0):0}
function setO(id,t){var e=document.getElementById(id);if(e)e.textContent=t}
function calcUpdate(){
 var dau=v("t-dau"),req=v("t-req"),pk=v("t-peak"),kb=v("t-kb"),yr=v("t-yrs");
 var avg=dau*req/86400,peak=avg*pk,gbd=dau*req*kb/1e6;
 setO("o-avg",fm(avg));setO("o-peak",fm(peak));setO("o-day",gb(gbd));setO("o-tot",gb(gbd*365*yr));setO("o-bw",(peak*kb/1000>=1000?(peak*kb/1e6).toFixed(1)+" GB/s":(peak*kb/1000).toFixed(1)+" MB/s"));
 var d=v("l-dau"),m=v("l-msg"),ti=v("l-in"),to=v("l-out"),lp=v("l-peak"),tps=v("l-tps"),pr=v("l-price");
 var mps=d*m/86400*lp,otps=mps*to,gpus=tps>0?Math.ceil(otps/tps):0;
 setO("p-avg",fm(mps));setO("p-out",fm(otps));setO("p-gpu",fm(gpus));setO("p-cost","$"+fm(gpus*24*pr));setO("p-day",fm(d*m*(ti+to)));setO("p-per",tps>0?"$"+(pr/(tps*3600)*1e6).toFixed(2):"-");
}
var PRESETS={chat:{"l-dau":10000000,"l-msg":10,"l-in":1500,"l-out":500,"l-peak":3,"l-tps":2500,"l-price":3},support:{"l-dau":200000,"l-msg":3,"l-in":3000,"l-out":300,"l-peak":4,"l-tps":3000,"l-price":3},code:{"l-dau":1000000,"l-msg":500,"l-in":1500,"l-out":40,"l-peak":3,"l-tps":6000,"l-price":3}};
