const map=$("map"), shapes={}, labels={};
const abbreviate=new Set(["CT","DE","MD","MA","NJ","NH","RI","VT","WV","IN","OH","GA","LA"]);
for(const s of STATES){
  const p=svgEl("path",{d:s.path,class:"state-shape",tabindex:"0",role:"button","aria-label":s.name});
  p.append(svgEl("title",{},s.name));
  p.addEventListener("click",()=>selectState(s.code));
  p.addEventListener("keydown",e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();selectState(s.code);}});
  map.append(p);shapes[s.code]=p;
}
for(const s of STATES){
  let label=abbreviate.has(s.code)?s.code:s.name;
  const size=abbreviate.has(s.code)?9:Math.min(11,Math.max(8,75/label.length*1.25));
  const t=svgEl("text",{x:s.x,y:s.y,class:"map-label","font-size":size,"aria-hidden":"true"},label);
  map.append(t);labels[s.code]=t;
}
const compass=svgEl("g",{transform:"translate(852 49)","aria-hidden":"true"});
compass.append(svgEl("text",{x:0,y:-22,"text-anchor":"middle",class:"inset-label"},"N"));
compass.append(svgEl("path",{d:"M0 -16 L6 7 L0 3 L-6 7 Z",fill:"#658574"}));
compass.append(svgEl("path",{d:"M0 -16 L0 3 L-6 7 Z",fill:"#a8bdab"}));
map.append(compass);
const key=svgEl("g",{"aria-label":"Northeast state name key"});
key.append(svgEl("text",{x:795,y:94,class:"inset-label"},"STATE KEY"));
for(const [i,code] of ["VT","NH","MA","RI","CT","NJ","DE","MD","WV","IN","OH","GA","LA"].entries()){
  const s=byCode[code], y=111+i*15;
  const item=svgEl("g",{role:"button",tabindex:"0","aria-label":s.name,style:"cursor:pointer"});
  item.append(svgEl("text",{x:795,y,class:"key-code"},code));
  item.append(svgEl("text",{x:817,y,class:"key-name"},s.name));
  item.addEventListener("click",()=>selectState(code));
  item.addEventListener("keydown",e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();selectState(code);}});
  key.append(item);
}
map.append(key);
