"use strict";
const $ = id => document.getElementById(id);
const ns = "http://www.w3.org/2000/svg";
const byCode = Object.fromEntries(STATES.map(s => [s.code,s]));
const storageKey = "roamatlas-us-v1";
const blank = () => ({visited:[], cities:{}, custom:{}});
function clean(raw) {
  const out=blank();
  if (!raw || typeof raw !== "object") return out;
  out.visited=Array.isArray(raw.visited)?[...new Set(raw.visited.filter(c=>byCode[c]))]:[];
  for (const s of STATES) {
    for (const key of ["cities","custom"]) {
      const arr=raw[key]?.[s.code];
      if(Array.isArray(arr)) out[key][s.code]=[...new Set(arr.filter(v=>typeof v==="string" && v.trim() && v.length<=60).map(v=>v.trim()))].slice(0,100);
    }
    if(out.cities[s.code]?.length && !out.visited.includes(s.code)) out.visited.push(s.code);
  }
  return out;
}
let progress=blank(), selected="CA", query="";
try { progress=clean(JSON.parse(localStorage.getItem(storageKey))); } catch {}
if(location.hash.startsWith("#map=")) {
  try { progress=clean(JSON.parse(decodeURIComponent(escape(atob(location.hash.slice(5)))))); } catch {}
}
function save(){
  try {localStorage.setItem(storageKey,JSON.stringify(progress));} catch {}
}
function notify(message){
  $("toast").textContent=message; $("toast").style.display="block";
  clearTimeout(notify.timer); notify.timer=setTimeout(()=>$("toast").style.display="none",2200);
}
function svgEl(tag,attrs,text){
  const el=document.createElementNS(ns,tag);
  Object.entries(attrs).forEach(([k,v])=>el.setAttribute(k,v));
  if(text!==undefined) el.textContent=text;
  return el;
}
