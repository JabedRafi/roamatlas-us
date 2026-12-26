function render(){
  for(const s of STATES){
    const visited=isVisited(s.code);
    shapes[s.code].classList.toggle("is-visited",visited);
    shapes[s.code].classList.toggle("is-selected",selected===s.code);
    shapes[s.code].setAttribute("aria-label",s.name+(visited?", visited":", not visited")+(selected===s.code?", selected":""));
    labels[s.code].classList.toggle("light",visited);
  }
  const count=progress.visited.length, percent=count*2;
  $("percent").textContent=percent+"%";
  $("ring").style.background="conic-gradient(#d46d38 "+percent+"%, #e4eae0 0)";
  $("progressText").textContent=count+" of 50 states visited";
  $("stateCount").textContent=count;$("leftCount").textContent=50-count;
  $("cityCount").textContent=Object.values(progress.cities).reduce((n,a)=>n+a.length,0);
  renderDetail();renderList();
}
$("search").addEventListener("input",e=>{query=e.target.value.trim();renderList();});
$("reset").onclick=()=>{
  if(confirm("Clear all your visited states and cities?")){progress=blank();save();render();notify("Progress reset");}
};
$("share").onclick=()=>{
  const encoded=btoa(unescape(encodeURIComponent(JSON.stringify(progress))));
  $("shareLink").value=location.href.split("#")[0]+"#map="+encoded;
  $("copyStatus").textContent=location.protocol==="file:"?"This link points to a local file. Publish the site first to share it with others.":"";
  $("shareDialog").showModal();
};
$("copy").onclick=async()=>{
  try{await navigator.clipboard.writeText($("shareLink").value);$("copyStatus").textContent="Link copied.";}
  catch{$("shareLink").focus();$("shareLink").select();$("copyStatus").textContent="Select and copy the link.";}
};
render();
