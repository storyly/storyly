// ===================== Data ======================
const stories = [
  {id:1,title:'Moonlit Keep',author:'A. Sterling',date:'2025-08-20',category:'Fantasy',minutes:7,tags:['magic','castle'],image:'https://images.unsplash.com/photo-1504194104404-433180773017?q=80&w=1200&auto=format&fit=crop',content:'The castle breathed with the night...'},
  {id:2,title:'Signal From Dock 7',author:'R. Hale',date:'2025-08-18',category:'Sci-Fi',minutes:6,tags:['space','mystery'],image:'https://images.unsplash.com/photo-1462331940025-496dfbfc7564?q=80&w=1200&auto=format&fit=crop',content:'The distress beacon was older than the port itself...'},
  {id:3,title:'Violets At Noon',author:'N. Mora',date:'2025-07-30',category:'Romance',minutes:9,tags:['letters','serendipity'],image:'https://images.unsplash.com/photo-1526318472351-c75fcf070305?q=80&w=1200&auto=format&fit=crop',content:'He left flowers on the third step every Friday...'},
  {id:4,title:'The Fog Committee',author:'J. Pike',date:'2025-08-10',category:'Mystery',minutes:12,tags:['detective','city'],image:'https://images.unsplash.com/photo-1469474968028-56623f02e42e?q=80&w=1200&auto=format&fit=crop',content:'By dawn the city would forget...'},
  {id:5,title:'Room 313',author:'C. Imani',date:'2025-08-05',category:'Horror',minutes:14,tags:['hotel','ghost'],image:'https://images.unsplash.com/photo-1496417263034-38ec4f0b665a?q=80&w=1200&auto=format&fit=crop',content:'The sign said VACANCY...'},
  {id:6,title:'The Archivist',author:'E. Rowan',date:'2025-06-22',category:'Historical',minutes:10,tags:['letters','museum'],image:'https://images.unsplash.com/photo-1519681393784-d120267933ba?q=80&w=1200&auto=format&fit=crop',content:'Dust rose like confetti...'},
  {id:7,title:'Orbiting Quiet',author:'K. Lin',date:'2025-08-22',category:'Sci-Fi',minutes:4,tags:['station','AI'],image:'https://images.unsplash.com/photo-1447433819943-74a20887a81e?q=80&w=1200&auto=format&fit=crop',content:'They said the station had gone silent...'},
  {id:8,title:'Paper Lanterns',author:'S. Ito',date:'2025-05-19',category:'Romance',minutes:5,tags:['festival','chance'],image:'https://images.unsplash.com/photo-1482192505345-5655af888cc4?q=80&w=1200&auto=format&fit=crop',content:'Lanterns rose like soft stars...'},
  {id:9,title:'Thirteen Steps North',author:'D. Noor',date:'2025-07-12',category:'Mystery',minutes:8,tags:['puzzle','letter'],image:'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?q=80&w=1200&auto=format&fit=crop',content:'The map wasn’t a map...'},
  {id:10,title:'Hearthbound',author:'M. Vale',date:'2025-03-08',category:'Fantasy',minutes:16,tags:['found family','hearth'],image:'https://images.unsplash.com/photo-1482192596544-9eb780fc7f66?q=80&w=1200&auto=format&fit=crop',content:'The oven sang in three low notes...'},
  {id:11,title:'Night Breaker',author:'T. Crow',date:'2025-08-24',category:'Horror',minutes:11,tags:['storm','home'],image:'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?q=80&w=1200&auto=format&fit=crop',content:'When the lights died...'},
  {id:12,title:'Postcards To Winter',author:'R. Bell',date:'2025-02-14',category:'Historical',minutes:6,tags:['war','train'],image:'https://images.unsplash.com/photo-1469474968028-56623f02e42e?q=80&w=1200&auto=format&fit=crop',content:'The conductor stamped the letters...'}
];

// seed favorites for demo
(function seedFav(){
  const k='storyly_favorites';
  if(!localStorage.getItem(k)){localStorage.setItem(k,JSON.stringify([1,3]));}
})();

// ===================== Elements ======================
const els={
  tagsRow:document.getElementById('tagsRow'),
  latestSlider:document.getElementById('latestSlider'),
  storyList:document.getElementById('storyList'),
  readerTitle:document.getElementById('readerTitle'),
  readerPanel:document.getElementById('readerPanel'),
  searchInput:document.getElementById('searchInput'),
  lengthFilter:document.getElementById('lengthFilter'),
  sortSelect:document.getElementById('sortSelect'),
  favoritesBtn:document.getElementById('favoritesBtn'),
  menuToggle:document.getElementById('menuToggle'),
  nav:document.getElementById('nav'),
  themeToggle:document.getElementById('themeToggle')
};

let state={activeTag:null,query:'',length:'all',sort:'newest',favoritesOnly:false};

// ===================== Theme ======================
(function initTheme(){
  const root=document.documentElement;
  const saved=localStorage.getItem('storyly_theme')||'light';
  root.setAttribute('data-theme',saved==='dark'?'dark':'light');
  if(els.themeToggle)els.themeToggle.textContent=saved==='dark'?'☀️':'🌙';
})();
els.themeToggle&&els.themeToggle.addEventListener('click',()=>{
  const root=document.documentElement;
  const isDark=root.getAttribute('data-theme')==='dark';
  root.setAttribute('data-theme',isDark?'light':'dark');
  localStorage.setItem('storyly_theme',isDark?'light':'dark');
  els.themeToggle.textContent=isDark?'🌙':'☀️';
});

// ===================== Nav toggle ======================
els.menuToggle&&els.menuToggle.addEventListener('click',()=>{
  const isOpen=els.nav.classList.toggle('open');
  els.menuToggle.setAttribute('aria-expanded',isOpen?'true':'false');
});

// ===================== Helpers ======================
function getAllTags(){
  const set=new Set();
  stories.forEach(s=>(s.tags||[]).forEach(t=>set.add(t)));
  return Array.from(set).sort((a,b)=>a.localeCompare(b));
}
function minutesBucket(m){
  if(m<=5)return'short';
  if(m<=15)return'medium';
  return'long';
}
function scrollToStories(){
  const section=document.getElementById('stories');
  if(!section)return;
  const header=document.querySelector('.site-header');
  const headerH=header?header.getBoundingClientRect().height:0;
  const y=section.getBoundingClientRect().top+window.pageYOffset-(headerH+12);
  window.scrollTo({top:y,behavior:'smooth'});
}

// ===================== Rendering ======================
function renderTags(){
  els.tagsRow.innerHTML='';
  getAllTags().forEach(tag=>{
    const b=document.createElement('button');
    b.className='chip'+(state.activeTag===tag?' active':'');
    b.textContent=tag;
    b.addEventListener('click',()=>{
      state.activeTag=state.activeTag===tag?null:tag;
      renderTags();renderAll();
      setTimeout(scrollToStories,60);
    });
    els.tagsRow.appendChild(b);
  });
}

function filterStories(list){
  let r=list.slice();
  if(state.favoritesOnly){
    const favs=new Set(JSON.parse(localStorage.getItem('storyly_favorites')||'[]'));
    r=r.filter(s=>favs.has(s.id));
  }
  if(state.activeTag){
    r=r.filter(s=>s.category===state.activeTag||(s.tags||[]).includes(state.activeTag));
  }
  if(state.query){
    const q=state.query.toLowerCase();
    r=r.filter(s=>s.title.toLowerCase().includes(q)||s.author.toLowerCase().includes(q)||(s.content||'').toLowerCase().includes(q));
  }
  if(state.length!=='all'){
    r=r.filter(s=>minutesBucket(s.minutes)===state.length);
  }
  if(state.sort==='newest'){
    r.sort((a,b)=>new Date(b.date)-new Date(a.date));
  }else if(state.sort==='title'){
    r.sort((a,b)=>a.title.localeCompare(b.title));
  }
  return r;
}

function renderLatest(){
  const list=stories.slice().sort((a,b)=>new Date(b.date)-new Date(a.date)).slice(0,8);
  els.latestSlider.innerHTML='';
  list.forEach(s=>{
    const item=document.createElement('div');
    item.className='card';
    item.innerHTML=`<div class="card-cover" style="background-image:url('${s.image}')"></div>
      <div class="card-body">
        <h4 class="card-title">${s.title}</h4>
        <div class="meta">${s.author} • ${s.minutes} min</div>
        <div class="card-actions">
          <button class="btn small primary" data-read>Read</button>
          <button class="btn small icon" data-fav>♡</button>
        </div>
      </div>`;
      
    item.querySelector('[data-read]').addEventListener('click',()=>openReader(s));
    item.querySelector('[data-fav]').addEventListener('click',()=>toggleFav(s.id));
    els.latestSlider.appendChild(item);
  });
}

function storyCardElement(s){
  const tpl=document.getElementById('storyCardTpl');
  const node=tpl.content.firstElementChild.cloneNode(true);
  node.querySelector('[data-cover]').style.backgroundImage=`url('${s.image}')`;
  node.querySelector('[data-title]').textContent=s.title;
  node.querySelector('[data-author]').textContent=s.author;
  node.querySelector('[data-length]').textContent=`${s.minutes} min`;
  node.querySelector('[data-tags]').innerHTML=(s.tags||[]).map(t=>`<span class="tag">${t}</span>`).join('');
  node.querySelector('[data-read]').addEventListener('click',()=>openReader(s));
  node.querySelector('[data-share]').addEventListener('click',()=>shareStory(s));
  node.querySelector('[data-fav]').addEventListener('click',()=>toggleFav(s.id));
  return node;
}

function renderGrid(){
  const list=filterStories(stories);
  els.storyList.innerHTML='';
  list.forEach(s=>els.storyList.appendChild(storyCardElement(s)));
  if(list.length===0){
    els.storyList.innerHTML=`<p class="muted" style="padding:14px">No stories match your filters.</p>`;
  }
}

function openReader(s){
  els.readerTitle.textContent=s.title;
  els.readerPanel.innerHTML=`<div class="meta">${s.author} • ${s.category} • ${s.minutes} min • ${new Date(s.date).toLocaleDateString()}</div>
    <h4>${s.title}</h4><p>${s.content}</p>`;
  window.scrollTo({top:document.getElementById('readerSection').offsetTop-10,behavior:'smooth'});
}

function toggleFav(id){
  const k='storyly_favorites';
  let arr=JSON.parse(localStorage.getItem(k)||'[]');
  if(arr.includes(id)){arr=arr.filter(x=>x!==id);}else{arr.push(id);}
  localStorage.setItem(k,JSON.stringify(arr));
  if(state.favoritesOnly)renderAll();
}

function shareStory(s){
  const shareData={title:s.title,text:`${s.title} — ${s.author}`,url:location.href.split('#')[0]+'#'+encodeURIComponent(s.title.replaceAll(' ','-'))};
  if(navigator.share){navigator.share(shareData).catch(()=>{});}
  else{navigator.clipboard.writeText(shareData.url);alert('Link copied to clipboard!');}
}

function renderAll(){
  renderLatest();
  renderGrid();
}

// ===================== Filters events ======================
els.searchInput&&els.searchInput.addEventListener('input',e=>{
  state.query=e.target.value.trim();
  renderAll();setTimeout(scrollToStories,60);
});

els.lengthFilter&&els.lengthFilter.addEventListener('change',e=>{
  state.length=e.target.value;
  renderAll();setTimeout(scrollToStories,60);
});
els.sortSelect&&els.sortSelect.addEventListener('change',e=>{
  state.sort=e.target.value;
  renderAll();setTimeout(scrollToStories,60);
});
els.favoritesBtn&&els.favoritesBtn.addEventListener('click',()=>{
  state.favoritesOnly=!state.favoritesOnly;
  els.favoritesBtn.setAttribute('aria-pressed',state.favoritesOnly?'true':'false');
  els.favoritesBtn.classList.toggle('primary',state.favoritesOnly);
  renderAll();setTimeout(scrollToStories,60);
});

// ===================== Search Autocomplete ======================
const searchBox = document.querySelector(".header-search .search-box");
let suggBox;

function showSuggestions(query) {
  if (suggBox) suggBox.remove();
  if (!query) return;

  const lower = query.toLowerCase();
  const results = stories.filter(
    s =>
      s.title.toLowerCase().includes(lower) ||
      s.author.toLowerCase().includes(lower) ||
      (s.tags || []).some(t => t.toLowerCase().includes(lower))
  ).slice(0, 8);

  if (!results.length) return;

  suggBox = document.createElement("div");
  suggBox.className = "search-suggestions";
  results.forEach(s => {
    const item = document.createElement("div");
    item.textContent = `${s.title} — ${s.author}`;
    item.addEventListener("click", () => {
      openReader(s);
      if (suggBox) suggBox.remove();
    });
    suggBox.appendChild(item);
  });
  searchBox.appendChild(suggBox);
}

els.searchInput.addEventListener("input", e => {
  const q = e.target.value.trim();
  state.query = q;
  renderAll();
  showSuggestions(q);
});

document.addEventListener("click", e => {
  if (suggBox && !searchBox.contains(e.target)) {
    suggBox.remove();
  }
});

// ===================== Init ======================
renderTags();
renderAll();
