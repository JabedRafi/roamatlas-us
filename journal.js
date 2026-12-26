function isVisited(code){return progress.visited.includes(code);}
function selectState(code){
  selected=code;
  render();
}
function toggleState(code){
  if(isVisited(code)){
    if(progress.cities[code]?.length && !confirm("Unmark this state and clear its visited cities?")) return;
    progress.visited=progress.visited.filter(c=>c!==code);
    delete progress.cities[code];
    notify(byCode[code].name+" unmarked");
  }else{
    progress.visited.push(code);notify(byCode[code].name+" marked visited");
  }
  save();render();
}
function toggleCity(code,city,checked){
  let list=progress.cities[code]||[];
  progress.cities[code]=checked?[...new Set([...list,city])]:list.filter(c=>c!==city);
  if(checked && !isVisited(code)) progress.visited.push(code);
  save();render();
}
