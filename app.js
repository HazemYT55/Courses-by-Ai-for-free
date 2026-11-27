(function(){
const $main=document.getElementById("main"),live=document.getElementById("live");
const KEY="cbaff.v1";
const byLang=Object.fromEntries(LANGUAGES.map(l=>[l.id,l])),byLesson=Object.fromEntries(LESSONS.map(l=>[l.id,l]));
// ---- storage (local only, validated) ----
let storageOk=true,memory=null,corrupted=false;
function blank(){return {saved:[],savedLessons:[],done:[],recent:[]}}
function load(){
  if(memory) return memory;
  let raw=null;
  try{raw=localStorage.getItem(KEY)}catch(e){storageOk=false}
  let s=blank();
  if(raw){try{
    const p=JSON.parse(raw);
    const arr=(a,ok)=>Array.isArray(a)?a.filter(x=>typeof x==="string"&&ok(x)):[];
    s={saved:arr(p.saved,x=>byLang[x]),savedLessons:arr(p.savedLessons,x=>byLesson[x]),done:arr(p.done,x=>byLesson[x]),recent:arr(p.recent,x=>byLesson[x]).slice(0,10)};
  }catch(e){corrupted=true;s=blank()}}
  memory=s;return s;
}
function save(){try{localStorage.setItem(KEY,JSON.stringify(memory));}catch(e){storageOk=false}}
const toggle=(arr,id)=>{const i=arr.indexOf(id);i>=0?arr.splice(i,1):arr.push(id);return i<0};
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const say=t=>{live.textContent="";setTimeout(()=>live.textContent=t,20)};
const storageNote=()=>(!storageOk?`<p class="notice" role="status">Browser storage is unavailable, so saves and progress will be lost when you close this page.</p>`:"")+(corrupted?`<p class="notice" role="status">Saved data could not be read and was reset.</p>`:"");
const tagsHtml=t=>`<div class="tags">${t.map(x=>`<span class="tag">${esc(x)}</span>`).join("")}</div>`;
function langCard(l){const s=load();const n=LESSONS.filter(x=>x.languageId===l.id&&s.done.includes(x.id)).length;
return `<article class="card"><h3><a class="title" href="#/language/${l.id}">${esc(l.name)}</a></h3><p>${esc(l.description)}</p>${tagsHtml(l.tags)}<div class="row"><span class="status">${n}/6 lessons done</span><button class="btn alt" data-savelang="${l.id}" aria-pressed="${s.saved.includes(l.id)}" aria-label="${s.saved.includes(l.id)?"Remove "+esc(l.name)+" from saved":"Save "+esc(l.name)}">${s.saved.includes(l.id)?"Saved ✓":"Save"}</button></div></article>`}
// ---- views ----
function home(){
  const featured=["Python","JavaScript","Rust","Go","Swift","SQL"].map(n=>LANGUAGES.find(l=>l.name===n));
  return `<section class="hero"><div><h1>Learn what 100 programming languages are for</h1><p>Browse a catalog of 100 languages, read what each is used for, and follow a six-step beginner lesson outline for each one. Save languages and lessons and track your progress.</p><p class="notice"><strong>Honest status:</strong> only 6 lessons have a video so far, and those are short automated text slideshows without narration. Nothing on this site is AI-generated. All other lessons show outlines and a clear “no video” state.</p><a class="btn red" href="#/catalog">Browse the catalog</a></div><img src="logo.jpg" alt="Courses By AI For Free logo"></section><h2>Featured languages</h2><div class="grid">${featured.map(langCard).join("")}</div>`;
}
let F={q:"",tag:"",topic:""};
function catalog(){
  const tags=[...new Set(LANGUAGES.flatMap(l=>l.tags))].sort();
  return `<h1>Language catalog</h1><div class="filters" role="search"><label>Search by name, use or lesson topic<br><input type="search" id="q" value="${esc(F.q)}"></label></div><div class="filters" role="group" aria-label="Filter by category"><button class="chip" data-tag="" aria-pressed="${F.tag===""}">All</button>${tags.map(t=>`<button class="chip" data-tag="${t}" aria-pressed="${F.tag===t}">${t}</button>`).join("")}</div><p id="count" role="status"></p><div id="results" class="grid"></div>`;
}
function filterCatalog(){
  const q=F.q.trim().toLowerCase();
  const r=LANGUAGES.filter(l=>(!q||(l.name+" "+l.description+" "+l.domains).toLowerCase().includes(q)||LESSONS.some(x=>x.languageId===l.id&&x.title.toLowerCase().includes(q)))&&(!F.tag||l.tags.includes(F.tag)));
  document.getElementById("results").innerHTML=r.length?r.map(langCard).join(""):`<div class="empty" style="grid-column:1/-1"><h2>No languages match</h2><p>Try a different search or clear the filters.</p><button class="btn" id="clear">Clear filters</button></div>`;
  document.getElementById("count").textContent=`${r.length} of ${LANGUAGES.length} languages`;
}
function lessonRow(x){const s=load(),d=s.done.includes(x.id),sv=s.savedLessons.includes(x.id);
return `<div class="lesson ${d?"done":""}"><div><strong>${x.order}. <a href="#/lesson/${x.id}">${esc(x.title)}</a></strong><br><span class="status ${d?"done":""}">${d?"Completed":"Not completed"}</span> · ${VideoSource.get(x.id)?`<span class="badge">Video: automated slideshow</span>`:`<span class="badge none">No video</span>`}</div><div class="row"><button class="btn alt" data-savelesson="${x.id}" aria-pressed="${sv}">${sv?"Saved ✓":"Save"}</button><button class="btn alt" data-done="${x.id}" aria-pressed="${d}">${d?"Mark not done":"Mark complete"}</button></div></div>`}
function language(id){
  const l=byLang[id];if(!l)return notFound();
  const ls=LESSONS.filter(x=>x.languageId===id),s=load(),n=ls.filter(x=>s.done.includes(x.id)).length;
  return `<p class="crumbs"><a href="#/catalog">← Back to catalog</a></p><h1>${esc(l.name)}</h1><p>${esc(l.description)}</p>${tagsHtml(l.tags)}<p><strong>Common applications:</strong> ${esc(l.domains)}</p><p><strong>Related languages:</strong> ${l.related.map(r=>{const o=LANGUAGES.find(x=>x.name===r);return o?`<a href="#/language/${o.id}">${esc(r)}</a>`:esc(r)}).join(", ")}</p><div class="row"><button class="btn alt" data-savelang="${l.id}" aria-pressed="${s.saved.includes(l.id)}">${s.saved.includes(l.id)?"Saved ✓":"Save language"}</button></div><h2>Lessons (${n}/6 completed)</h2><div class="bar" role="progressbar" aria-valuemin="0" aria-valuemax="6" aria-valuenow="${n}" aria-label="Lessons completed"><span style="width:${n/6*100}%"></span></div>${ls.map(lessonRow).join("")}`;
}
function player(x){
  const v=VideoSource.get(x.id);
  if(!v) return `<div class="player" role="region" aria-label="Video player"><span class="badge none">No video available</span><h2 style="margin:0">Video not available for this lesson</h2><p>No video has been recorded, generated or connected for this lesson. The outline below is the lesson content for now.</p>${VideoSource.generationAvailable?"":`<p><small>AI video generation is not connected to this site, so there is no “generate” option.</small></p>`}</div>`;
  const label={automated:"Automated slideshow (not AI-generated, no narration)","ai-generated":"AI-generated","ai-assisted":"AI-assisted",prerecorded:"Prerecorded",sample:"Sample"}[v.kind]||"Unlabeled";
  return `<div id="vwrap"><span class="badge">${label}</span><video id="vid" controls preload="metadata" src="${esc(v.url)}" style="width:100%;border-radius:12px;background:#000">${v.captions?`<track kind="captions" src="${esc(v.captions)}" label="Captions" default>`:""}</video><div class="row"><label>Speed <select id="speed">${[.75,1,1.25,1.5,2].map(r=>`<option ${r===1?"selected":""}>${r}</option>`).join("")}</select></label></div><p id="verr" role="alert" hidden>Playback failed. <button class="btn alt" id="retry">Retry</button></p></div>`;
}
function lesson(id){
  const x=byLesson[id];if(!x)return notFound();
  const l=byLang[x.languageId],s=load(),d=s.done.includes(id),sv=s.savedLessons.includes(id);
  s.recent=[id,...s.recent.filter(r=>r!==id)].slice(0,10);save();
  const related=LESSONS.filter(y=>y.languageId===l.id&&y.id!==id);
  return `<p class="crumbs"><a href="#/catalog">Catalog</a> / <a href="#/language/${l.id}">${esc(l.name)}</a></p><h1>${esc(x.title)}</h1><p>${esc(l.name)} · lesson ${x.order} of 6</p><div class="layout"><div>${player(x)}<h2>Summary</h2><p>${esc(x.summary)}</p><h2>Lesson outline</h2><ol>${x.outline.map(o=>`<li>${esc(o)}</li>`).join("")}</ol>${(()=>{const v=VideoSource.get(id);return v&&v.transcript?`<h2>Transcript</h2><p>${esc(v.transcript)}</p>`:"<p><small>Transcript: not available.</small></p>"})()}<div class="row"><button class="btn red" data-done="${id}" aria-pressed="${d}">${d?"Completed ✓ (click to undo)":"Mark complete"}</button><button class="btn alt" data-savelesson="${id}" aria-pressed="${sv}">${sv?"Saved ✓":"Save lesson"}</button></div></div><aside><h2 style="margin-top:0">Related lessons</h2>${related.map(y=>`<p><a href="#/lesson/${y.id}">${y.order}. ${esc(y.title)}</a></p>`).join("")}<p><a class="btn alt" href="#/catalog">Back to catalog</a></p></aside></div>`;
}
function saved(){
  const s=load(),L=s.saved.map(i=>byLang[i]).filter(Boolean),SL=s.savedLessons.map(i=>byLesson[i]).filter(Boolean),R=s.recent.map(i=>byLesson[i]).filter(Boolean);
  const item=x=>`<p><a href="#/lesson/${x.id}">${esc(byLang[x.languageId].name)}: ${esc(x.title)}</a></p>`;
  return `<h1>Saved &amp; progress</h1><p>Stored only in this browser (localStorage). Clearing site data or switching browser removes it. Resuming a video where you left off is not supported yet.</p><p><strong>${s.done.length}</strong> of ${LESSONS.length} lessons completed.</p><h2>Saved languages</h2>${L.length?`<div class="grid">${L.map(langCard).join("")}</div>`:`<div class="empty">No saved languages yet.</div>`}<h2>Saved lessons</h2>${SL.length?SL.map(x=>`<div class="row">${item(x)}<button class="btn alt" data-savelesson="${x.id}" aria-label="Remove saved lesson ${esc(x.title)}">Remove</button></div>`).join(""):`<div class="empty">No saved lessons yet.</div>`}<h2>Recently viewed</h2>${R.length?R.map(item).join(""):`<div class="empty">Nothing viewed yet.</div>`}<h2>Reset</h2><button class="btn alt" id="reset">Clear all progress and saved items…</button><dialog id="dlg"><form method="dialog"><p>Clear all saved items, completed lessons and history? This cannot be undone.</p><div class="row"><button class="btn alt" value="no">Cancel</button><button class="btn red" value="yes">Clear everything</button></div></form></dialog>`;
}
function notFound(){return `<h1>Not found</h1><p>That page does not exist.</p><a class="btn" href="#/catalog">Back to catalog</a>`}
// ---- router ----
function route(){
  const [,p,id]=location.hash.replace(/^#/,"").split("/");
  let html,nav="";
  load();
  if(!p){html=home();nav="home"}else if(p==="catalog"){html=catalog();nav="catalog"}else if(p==="language"){html=language(id);nav="catalog"}else if(p==="lesson"){html=lesson(decodeURIComponent(id||""));nav="catalog"}else if(p==="saved"){html=saved();nav="saved"}else html=notFound();
  $main.innerHTML=storageNote()+html;
  document.querySelectorAll("nav a").forEach(a=>a.dataset.nav===nav?a.setAttribute("aria-current","page"):a.removeAttribute("aria-current"));
  document.title=(p==="language"&&byLang[id]?byLang[id].name+" · ":"")+"Courses By AI For Free";
  if(p==="catalog")filterCatalog();
  wireVideo();
}
function wireVideo(){const v=document.getElementById("vid");if(!v)return;
  const err=document.getElementById("verr");v.addEventListener("error",()=>{err.hidden=false});
  document.getElementById("retry").onclick=()=>{err.hidden=true;v.load()};
  document.getElementById("speed").onchange=e=>{v.playbackRate=parseFloat(e.target.value)};}
let first=true;
window.addEventListener("hashchange",()=>{route();$main.focus();window.scrollTo(0,0)});
// ---- events ----
document.addEventListener("click",e=>{
  const t=e.target.closest("button");if(!t)return;const s=load();
  if(t.dataset.savelang!==undefined){const on=toggle(s.saved,t.dataset.savelang);save();say(on?"Saved":"Removed from saved");rerender();}
  else if(t.dataset.savelesson!==undefined){const on=toggle(s.savedLessons,t.dataset.savelesson);save();say(on?"Saved":"Removed from saved");rerender();}
  else if(t.dataset.done!==undefined){const on=toggle(s.done,t.dataset.done);save();say(on?"Marked complete":"Marked not complete");rerender();}
  else if(t.dataset.tag!==undefined){F.tag=t.dataset.tag;route();}
  else if(t.id==="clear"){F={q:"",tag:"",topic:""};route();}
  else if(t.id==="reset"){const d=document.getElementById("dlg");d.showModal();d.addEventListener("close",()=>{if(d.returnValue==="yes"){memory=blank();save();say("All progress cleared");route();}},{once:true});}
});
function rerender(){const y=scrollY,a=document.activeElement,k=a&&(a.dataset.savelang||a.dataset.savelesson||a.dataset.done);const p=location.hash.split("/")[1];
  if(p==="lesson"){const keep=load().recent;route();}else route();
  window.scrollTo(0,y);
  if(k){const sel=a.dataset.savelang?`[data-savelang="${k}"]`:a.dataset.savelesson?`[data-savelesson="${k}"]`:`[data-done="${k}"]`;const n=document.querySelector(sel);if(n)n.focus();}}
document.addEventListener("input",e=>{if(e.target.id==="q"){F.q=e.target.value;filterCatalog();}});

route();
})();
