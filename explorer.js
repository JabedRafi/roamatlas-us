function allCities(s){return [...new Set([...s.cities,...(progress.custom[s.code]||[])])];}
function renderDetail(){
  const s=byCode[selected], host=$("detail");
  host.replaceChildren();
  const box=document.createElement("div");box.className="detail";
  const top=document.createElement("div");top.className="detail-top";
  const title=document.createElement("h3");title.textContent=s.name;
  const btn=document.createElement("button");btn.className="visit-btn"+(isVisited(s.code)?" active":"");
  btn.textContent=isVisited(s.code)?"✓ Visited":"+ Mark visited";
  btn.setAttribute("aria-pressed",String(isVisited(s.code)));
  btn.onclick=()=>toggleState(s.code);
  top.append(title,btn);box.append(top);
  const heading=document.createElement("div");heading.className="city-heading";heading.textContent="Popular cities & places";box.append(heading);
  for(const city of allCities(s)){
    const row=document.createElement("label");row.className="city-row";
    const input=document.createElement("input");input.type="checkbox";input.checked=(progress.cities[s.code]||[]).includes(city);
    input.onchange=()=>toggleCity(s.code,city,input.checked);
    row.append(input,document.createTextNode(city));box.append(row);
  }
  const form=document.createElement("form");form.className="add-city";
  const input=document.createElement("input");input.placeholder="Add another city";input.maxLength=60;input.required=true;input.setAttribute("aria-label","Add a city in "+s.name);
  const add=document.createElement("button");add.type="submit";add.textContent="Add";
  form.append(input,add);
  form.onsubmit=e=>{
    e.preventDefault();const value=input.value.trim();if(!value)return;
    const existing=allCities(s).find(c=>c.toLowerCase()===value.toLowerCase());
    if(existing){toggleCity(s.code,existing,true);return;}
    progress.custom[s.code]=[...(progress.custom[s.code]||[]),value];
    toggleCity(s.code,value,true);notify("City added and marked visited");
  };
  box.append(form);host.append(box);
}
function renderList(){
  const list=$("stateList");list.replaceChildren();
  const q=query.toLowerCase();
  const filtered=STATES.filter(s=>[s.name,s.code,...allCities(s)].some(v=>v.toLowerCase().includes(q)));
  if(!filtered.length){const empty=document.createElement("div");empty.className="empty";empty.textContent="No matching states or cities.";list.append(empty);}
  for(const s of filtered){
    const b=document.createElement("button");b.className="state-item"+(selected===s.code?" current":"");
    const ab=document.createElement("span");ab.className="abbr";ab.textContent=s.code;
    const name=document.createElement("span");name.textContent=s.name;
    const dot=document.createElement("i");dot.className="dot"+(isVisited(s.code)?" on":"");
    b.append(ab,name,dot);b.setAttribute("aria-label",s.name+(isVisited(s.code)?", visited":""));
    b.onclick=()=>{selectState(s.code);if(window.innerWidth<=850) $("detail").scrollIntoView({behavior:"smooth",block:"nearest"});};
    list.append(b);
  }
}
