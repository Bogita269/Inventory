// 8x8 pixel icons
const ART={Photos:'ff,81,85,81,91,bb,ff,ff',Videos:'00,fe,cf,ef,fe,cf,fe,00',Docs:'7c,46,47,5d,41,5d,41,7f',Notes:'7e,ff,42,5a,42,5a,42,7e',Sounds:'08,18,f8,f8,f8,18,08,00',add:'18,18,18,ff,ff,18,18,18',note:'06,0f,1f,3e,7c,f8,f0,e0',more:'ee,ee,ee,00,ee,e4,ee,00',less:'00,00,00,ff,ff,00,00,00',down:'18,18,18,ff,7e,3c,18,ff',up:'ff,18,3c,7e,ff,18,18,18'};
// Your own pictures for these icons
const PICS={"Videos": "data:image/png;base64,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", "Docs": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAHAAAABwCAYAAADG4PRLAAAE1ElEQVR42u1dSY7cMAykFnSOAfK1/C8/ymP6FgwsKZemh3Yv3iXSrgIaziQZN60yKZYtkY7moRARee8p50xnhnOuv85SilNv7xzyrkDcxjFqBj/5H7ynUgoREcUYT8+W974/Ouf02zsnpJRSyHtPXdddw+Ue18w3rmkCU0pERE8h1Dk3uEPHP7cmQHpTCGHw8yf7c84mPG/RHDj+ixBCTywPSs55EG5bIYRAXdf1iQh7k7T5k/38Z/497XPgYgL5wsQFqgSTJIkU2eVb+9n7+JhzPieBjNvt1s+NPDCtweFekuico5TSpP38byLzthNPPxA4+HjvCxGV2+2mfpYPIfR2O+ee7L/f779myKjBOUIIfC7bBD6O2jNKOeCL7ffeF+99cc4NziE+urPQV3OENVGfUqJSCsUYF9vPcyZPD9p0ol/1S4+LMKGTxIDzXLfGfvk0SpNOXCUjLD1q2sH+IjNTKZc0yAxPwOSUITNXbc+F4YEzPFCzToQHznJCRyGEp7lPgyfCA7fbX8YJTs33iSBwo/2sJdkrX2Smh44PQuhGtNaJIHBHvdlCJ4LAveL046V37feJINC4TkQSs0MW2lInwgON60QtHtivO5VzyU46qnUEOVQnaiBwat2ps0zg0TqxeQgdrzu1ti6ztU5sTuCrdaeW1mW21okqQqjx809+/5HvE5GFGteJ8MAKHnikToQHGteJ8MD2T5I26UQQ2HpR0kadiBBqXCeCQOM60V91sIi+9w1qeJAhdeISkX85AmOM/Z2uYlXZt5yAjJiDruuI03ptUWHNo7XLEcghi/cNaogI0IELzx9CoFIK5ZyftlsfHVbl3vwYI319fb2cD+de/+UIDCH0iQITJklsGRXWEHi5ECpD51g816iDI3WetIOjAkLoxPnHXjeuZlEr65TS4c0TGDseyPOCvDv31Gny/DzHjevf1Hp5LL9HrgGS170oCdJCHntBjLFP9Xd5Yz06f+tlGq/q2KSUVs/DakPojmU+VK7LeFfH5gWJ6rNQcs4VeSEilXc7eXlpsez9HR7X9zuE8DOl9EfWsTlifMvEB9iWlf6lUR2bJeN7haX12p8M/fPe/2BtCg+0R2A/ljHGxeOL94HtQ2h/XFOPFSG0PTaNLzzQugdjCEAgAAIBEAgCARAIgEAABIJAAAQCIBAAgSAQAIEACARAIAgEQCBwALS0pT6yXuip7btCvVBSbp/tRU3a64Wqt695CFBeL1S7fc0JlI2JNW1AGdsnN97I1ubwQOX9+Thkso1cZ0ZLG3Z1+wMV9nEvsjCCJLbS/kX1K7NV9+fjMDr2SC095i3sjSjV29kMw2PVir4WPXD2HFQzudFWisssgeN6mjW/10LfCjPPQmuFURk+LfStMEOgrKdS43u06LwpRO0G1q7zwnVctOi8U2ShjUO26izUxBbr2nVe9q5Tc3kCTw7skb8yQCAIBEAgAAJBIAACARAIgEAQCIBAQDWBmvrvWQc/nF+70nsxgdr6752FwGr9A7X23zMfCmv1D9TWf886mvQPbNl/7wwhs2n/QI39985AarX+ga37751hruNjk/6BrfvvnSXr3Kt/4CwC5Y4hzHF1vFQ4yUeO4pw7RlP/vbNj6brUPValAQd64R4hVF3/vbNjybrU/xFO9xkIFvh0AAAAAElFTkSuQmCC", "Sounds": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAMgAAADICAYAAACtWK6eAAAC9UlEQVR42u3dQVLDMAxAUbuT+x+5ZsuCpgyqkW29ty8QJb+xZ9LSG8SNST+3Zx/Yw7ll0Thm/2yBgEBAICAQEAgIBAQCAgGBAD+7jICI3uc+DTLGEAgCWTWQ7hQTvYZPvkbtQUAgWIU4uBWXEeabu4QLz98dZO4JGsa39/5IICAQEAgIBAQCAgGBgEBAICAQQCAgEBAICASy+Ew6rfm8izsIH48j+lqBgCUWTBT9WqHo1wYJBIFU3mQlr9F3mPHqx5f699mDgEDYeZVlk77+MoJ9Iwl9r9ZDHPD62rHEAnsQEAgIBAQCAgGBgEBAIFCQx92Ly36cXCAIZOf5FLgGhhlPnc/Rx2cPAgKh+CoivAfxSLhIVlzCpsf7EAf2j5ZYIBAQCAgEBAICAYGAQEAggEBAICAQEAgIBNbjM+ln8H/O3UH4cBzR1woEBAIIBAQCAgGBgEBAICAQEAgIBBAICAQEAgIBgYBAQCAgEBAICAQQCAgEBAICAYGAQEAgIBAQCCAQEAgIBAQCAgGBgEBAICAQEAggEBAICAQEAgIBgYBAQCAgEKC11i4j2FvvPfT6MYYhCkQgAhFISc/n0xDsQUAg/HGVlfRaSyxKRII7CAgEBAICAYGAQEAgIBAQCCAQ+KUr+rj06jzOPdfs6yf7/AkEgdwdX2vNFTR/xke/By0+v9DfZw8CbwLxqDTuvq/2IAWWAZaQc2d09BusJRbeQAQCAgGBgEBAICAQEAgIBAQCCAQEAgIBgYBAQCAgEBAIVHD8v2Dzb5Jrzyd6fAIRiEDuXl/gLpl9Bvvh8zn6+OxBoHggvvdr3nxOn2138ViCnH4OQvO3xMIeUiAgEBAICAQEAgIBgYBAQCDAd5cR3PO4fO35C0Qg5n/3+52C9zOOnmMj3Hf+9iAgkLR3IHePfc+dE8gyy6Blr1F3EFaOwxILBAICAYGAQACBgEBAICAQ+H8edyekT/722uyPCwgEgdwdn1NM9Bo++Rq1BwGBsOk7fPoK5wtFDnSyFsTX/QAAAABJRU5ErkJggg==", "Notes": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAALAAAACwCAYAAACvt+ReAAAC1klEQVR42u3dPU7jQBiAYecHkYIGcQJEScnPGZC4DxUlFffhDhTkCIgTIBoKEAJTxxJMxvY4M/bzdGgjWDmvPn2bnZ2tKgAAmJZZVVW1x7Dz94CW5h4BAgYBg4ARMAgYBAwCRsAgYBAwbFpu8Rp/V59W7FkU74cJjIBBwCBgBAwCBgGDgBEwCBgEDH9bJviepd8zMcv85w19diLr99MExgoBAgYBI2AQMAgYgpYeATE+b26Tfv/9+zsTGCsECBhK3IHdW5BW6rMTJjAIGASMgEHAIGAQMOPiLAQbPtbXG1+/f59sfL1/GXdWIfXZCRMYKwQIGOzA9O1g8WwCg4BBwNiBw2qPNUpW56f3fl5NYBAwCJgp7F/1Fq+xA+ezA0c93+bZhuaO+zU/itqBm68PWZ09JH0eJjBWCBAwtOAsxMTFfu7b945sAmOFAAHDSHZgd6MVvOOW9vNMYKwQIGDIZAcmTtKzDVXPO+ni4jGrPxOZwFghQMBgB6a0f9NmAmOFAAGDHZihd9yhz++awCBgBAwj3YHdCxFh12cbmk6v1qGXZHXe2wTGCgEChkx2YHoU+7lv6Z/rmsAIGAQMduDyNT/n7brjxkp9P68JDAJGwGAHLm+HaqHTWQ/neU1gEDAChlHuwNhxTWAQMAKGnKX4v5JL0+v9vKm1uJ+3TRMmMAgYBMyYuRci0tTu3zWBQcAgYOzAxJ5NCN51hgmMgEHAYAce2NvLU9TrV8fn//567D0QPZxtCJ1dGPXn8iYwAgYBQyY78K7Pk2a18/nc1wQGASNgmMQOPGljv4/XBAYBg4CxA09P6OzEYeCsBCYwCBgBg4BBwAgYBAwDS3E/cO2xdnp+fasL+/2awFghQMAgYBAwAgYBg4BBwAgYBAxdjPFuNExgEDAIGASMgEHAIGAQMAIGAYOAma5tzkK45wETGAQMAkbAIGAQMAIGAYOAQcAIGAAAgDz9AsQrbxyDdj4eAAAAAElFTkSuQmCC"};PICS.note=PICS.Notes;
function pix(n,size){if(PICS[n]){const g=new Image();g.className='pix pic';g.src=PICS[n];g.alt='';const z=(size>16?44:20)+'px';g.style.cssText='width:'+z+';height:'+z+';object-fit:contain;filter:none';return g}const t=document.createElement('template');const p=ART[n].split(',').map((r,y)=>[...parseInt(r,16).toString(2).padStart(8,'0')].map((v,x)=>v==='1'?'M'+x+' '+y+'h1v1h-1z':'').join('')).join('');t.innerHTML='<svg class="pix" viewBox="0 0 8 8" width="'+size+'" height="'+size+'" shape-rendering="crispEdges" fill="currentColor" aria-hidden="true"><path d="'+p+'"/></svg>';return t.content.firstChild}
document.querySelectorAll('[data-i]').forEach(e=>e.prepend(pix(e.dataset.i,16)));
const label=(b,n,t)=>b.replaceChildren(pix(n,16),t);
const $=s=>document.querySelector(s),cats=['All','Photos','Videos','Docs','Notes','Sounds'],icons={Photos:'🖼️',Videos:'🎬',Docs:'📄',Notes:'📜',Sounds:'🔊'};
let db,items=[],tab='All',urls=[],ac,muted=false,extra=0;
try{extra=Number(localStorage.getItem('extraSlots'))||0}catch(e){}
const el=(t,p)=>Object.assign(document.createElement(t),p);
const say=m=>$('#stats').textContent=m;
function sound(notes){
  if(navigator.vibrate)navigator.vibrate(12);
  if(muted)return;
  try{
    ac=ac||new(window.AudioContext||window.webkitAudioContext)();ac.resume();
    notes.forEach((f,n)=>{const o=ac.createOscillator(),g=ac.createGain(),t=ac.currentTime+n*.07;o.type='square';o.frequency.value=f;g.gain.setValueAtTime(.08,t);g.gain.exponentialRampToValueAtTime(.001,t+.09);o.connect(g).connect(ac.destination);o.start(t);o.stop(t+.1)});
  }catch(e){}
}
document.addEventListener('click',e=>{
  const b=e.target.closest('button,.btn');
  if(!b||e.target.tagName==='INPUT')return;
  const t=b.textContent;
  sound(b.closest('nav')?[440,554]:b.classList.contains('slot')?[330,495]:b.id==='backup'?[392,523,659]:b.id==='more'?[262,330,392,523]:b.id==='less'?[523,392,330,262]:b.id==='note'?[587,740]:b.classList.contains('btn')?[392,523]:t==='Close'?[330,196]:t==='Export'?[494,659,988]:t==='Delete'?[175,131]:[220]);
},true);
const req=indexedDB.open('inventory',1);
req.onupgradeneeded=()=>req.result.createObjectStore('items',{keyPath:'id'});
req.onsuccess=()=>{db=req.result;load()};
req.onerror=()=>say('Storage is blocked. Turn off Private Browsing.');
function write(fn){return new Promise((ok,no)=>{if(!db)return no();const t=db.transaction('items','readwrite');fn(t.objectStore('items'));t.oncomplete=ok;t.onabort=no})}
function load(){const r=db.transaction('items').objectStore('items').getAll();r.onsuccess=()=>{items=r.result.map(i=>i.cat==='Projects'?{...i,cat:!i.blob?'Notes':i.blob.type.startsWith('image/')?'Photos':i.blob.type.startsWith('video/')?'Videos':i.blob.type.startsWith('audio/')?'Sounds':'Docs'}:i);draw()}}
function draw(){
  const old=urls;urls=[];setTimeout(()=>old.forEach(u=>URL.revokeObjectURL(u)),3000);
  const mb=items.reduce((n,i)=>n+(i.blob?i.blob.size:i.text.length),0)/1048576;
  say(items.length+' items, '+mb.toFixed(1)+' MB saved');
  $('#tabs').replaceChildren(...cats.map(c=>{const b=el('button',{textContent:c,onclick:()=>{tab=c;draw()}});b.setAttribute('aria-pressed',c===tab);return b}));
  const q=$('#search').value.toLowerCase();
  const slots=items.filter(i=>(tab==='All'||i.cat===tab)&&i.name.toLowerCase().includes(q)).sort((a,b)=>b.id.localeCompare(a.id)).map((i,n)=>{
    const b=el('button',{className:'slot '+i.cat,onclick:()=>{if(held)return;picked.size?toggle(i.id):view(i)}});b.dataset.id=i.id;holdable(b,i.id);b.setAttribute('aria-label',i.name);b.style.animationDelay=Math.min(n,16)*25+'ms';
    if(i.blob&&i.blob.type.startsWith('image/')){const u=URL.createObjectURL(i.blob);urls.push(u);b.append(el('img',{src:u,alt:'',loading:'lazy'}))}else b.append(pix(i.cat,32));
    b.append(el('small',{textContent:i.name}));return b});
  while(slots.length<20+extra||slots.length%4)slots.push(el('div',{className:'slot'}));
  $('#grid').replaceChildren(...slots);
  mark();
}
const newId=()=>Date.now()+'-'+Math.random().toString(36).slice(2);
$('#more').onclick=()=>{extra+=4;try{localStorage.setItem('extraSlots',extra)}catch(e){}draw()};
$('#less').onclick=()=>{
  if(extra<=0){say('Already at the starting 20 slots.');return}
  const need=Math.max(0,Math.ceil((items.length-20)/4)*4);
  if(extra-4<need){say('Those slots are in use. Delete or move items first.');return}
  extra-=4;try{localStorage.setItem('extraSlots',extra)}catch(e){}draw()};

function toB64(blob){return new Promise((ok,no)=>{const r=new FileReader();r.onload=()=>ok(String(r.result).split(',')[1]||'');r.onerror=no;r.readAsDataURL(blob)})}
function fromB64(b64,type){const bin=atob(b64),u=new Uint8Array(bin.length);for(let k=0;k<bin.length;k++)u[k]=bin.charCodeAt(k);return new Blob([u],{type})}
$('#backup').onclick=async()=>{
  const btn=$('#backup');
  if(!items.length){say('Nothing to back up yet.');return}
  if(!await ask('Back up everything in Inventory into one file?'))return;
  btn.textContent='Packing…';say('Making backup…');
  let f;
  try{
    const out=[];
    for(const i of items){
      const o={id:i.id,name:i.name,cat:i.cat};
      if(i.blob){o.type=i.blob.type;o.data=await toB64(i.blob)}else o.text=i.text;
      out.push(o);
    }
    f=new File([JSON.stringify({app:'inventory',v:1,extra,items:out})],'inventory-backup.json',{type:'application/json'});
  }catch(x){label(btn,'down','Backup');say('Backup failed: '+(x&&x.message?x.message:'unknown error'));return}
  label(btn,'down','Backup');
  const d=$('#dlg'),msg=el('p',{textContent:'Backup is ready. Save it to your Files?',role:'status'});
  const close=()=>{d.close();d.replaceChildren()};
  const sure=el('button',{textContent:'Sure',onclick:async()=>{
    try{
      if(navigator.canShare&&navigator.canShare({files:[f]})){await navigator.share({files:[f]});say('Backup sent. Check Files.')}
      else{const url=URL.createObjectURL(f);el('a',{href:url,download:f.name}).click();setTimeout(()=>URL.revokeObjectURL(url),60000);say('Backup downloaded.')}
      close();
    }catch(x){msg.textContent=x.name==='AbortError'?'Not saved. Tap Sure to try again.':'Could not open the save screen: '+x.message}
  }});
  const row=el('div',{className:'row'});row.append(sure,el('button',{textContent:'Close',onclick:close}));
  d.oncancel=e=>{e.preventDefault();close()};
  d.replaceChildren(msg,row);d.showModal();
};
$('#restore').onchange=async e=>{
  const f=e.target.files[0];e.target.value='';if(!f)return;
  let data;const good=[];let bad=0;
  try{
    data=JSON.parse(await f.text());
    if(data.app!=='inventory'||!Array.isArray(data.items))throw 0;
  }catch(x){say('That is not a valid Inventory backup.');return}
  const have=new Set(items.map(i=>i.id));
  for(const o of data.items){
    try{
      if(!o||typeof o.id!=='string'||!o.id||typeof o.name!=='string')throw 0;
      if(have.has(o.id))continue;
      const item={id:o.id,name:o.name,cat:cats.includes(o.cat)&&o.cat!=='All'?o.cat:'Docs'};
      if(typeof o.data==='string')item.blob=fromB64(o.data,o.type);
      else if(o.data===undefined&&(o.text===undefined||typeof o.text==='string'))item.text=o.text||'';
      else throw 0;
      good.push(item);have.add(o.id);
    }catch(x){bad++}
  }
  try{
    if(good.length)await write(s=>good.forEach(i=>s.put(i)));
  }catch(x){say('Nothing was restored. Your storage may be full.');return}
  if(Number.isInteger(data.extra)&&data.extra>extra&&data.extra<=10000){extra=data.extra;try{localStorage.setItem('extraSlots',extra)}catch(x){}}
  if(navigator.storage&&navigator.storage.persist)navigator.storage.persist().catch(()=>{});
  load();setTimeout(()=>say('Restored '+good.length+' items.'+(bad?' Skipped '+bad+' damaged.':'')),150);
};
$('#search').oninput=()=>draw();
$('#mute').onclick=()=>{muted=!muted;$('#mute').innerHTML=muted?'<svg viewBox="0 0 12 10" width="30" height="25" shape-rendering="crispEdges" fill="#ffd45c" aria-hidden="true"><path d="M0 3h3v4H0zM3 2h1v6H3zM4 1h1v8H4zM5 0h1v10H5z"/><path fill="#f2685f" d="M7 3h1v1H7zM8 4h1v1H8zM9 5h1v1H9zM10 6h1v1h-1zM10 3h1v1h-1zM9 4h1v1H9zM8 5h1v1H8zM7 6h1v1H7z"/></svg>':'<svg viewBox="0 0 12 10" width="30" height="25" shape-rendering="crispEdges" fill="#ffd45c" aria-hidden="true"><path d="M0 3h3v4H0zM3 2h1v6H3zM4 1h1v8H4zM5 0h1v10H5z"/><path d="M7 3h1v4H7zM9 1h1v2H9zM10 3h1v4h-1zM9 7h1v2H9z"/></svg>'};
// Add files: offer new names first, or keep the originals
function askNames(files){
  return new Promise(done=>{
    const d=$('#dlg'),list=el('div',{className:'names'});
    const rows=files.map(f=>{
      const dot=f.name.lastIndexOf('.'),base=dot>0?f.name.slice(0,dot):f.name,ext=dot>0?f.name.slice(dot):'';
      const input=el('input',{value:base,ariaLabel:'New name for '+f.name}),label=el('label',{textContent:ext?'File type: '+ext:'File'});
      label.append(input);list.append(label);
      return()=>input.value.trim()?input.value.trim()+ext:f.name;
    });
    const end=v=>{d.close();d.replaceChildren();done(v)};
    const keep=el('button',{textContent:files.length>1?'Keep originals':'Keep original',autofocus:true,onclick:()=>end(files.map(f=>f.name))});
    const rename=el('button',{textContent:'Save names',onclick:()=>end(rows.map(r=>r()))});
    const cancel=el('button',{textContent:'Cancel',onclick:()=>end(null)});
    const row=el('div',{className:'row'});row.append(rename,keep,cancel);
    d.oncancel=e=>{e.preventDefault();end(null)};
    d.replaceChildren(el('p',{textContent:'Name '+(files.length>1?files.length+' files':'your file')+' (optional)'}),list,row);d.showModal();
  });
}
$('#file').onchange=async e=>{
  const files=[...e.target.files];e.target.value='';if(!files.length)return;
  picked.clear();mark();
  const names=await askNames(files);if(!names)return;
  let failed=0;const noSound=[];
  if(navigator.storage&&navigator.storage.persist)navigator.storage.persist().catch(()=>{});
  for(const [n,f] of files.entries()){
    say('Saving '+names[n]+'…');
    let blob=f,title=names[n];
    if(f.type.startsWith('video/')&&await askSound(title)){
      say('Converting '+title+'…');
      try{blob=await toM4a(f);title=title.replace(/\.(mp4|mov|m4v)$/i,'')+'.m4a'}catch(x){noSound.push(x.message)}
    }
    let cat=blob.type.startsWith('image/')?'Photos':blob.type.startsWith('video/')?'Videos':(blob.type.startsWith('audio/')||/\.(mp3|wav|m4a|aac|ogg|oga|flac|caf|aif|aiff|opus)$/i.test(f.name))?'Sounds':'Docs';
    try{await write(s=>s.put({id:newId(),name:title,blob,cat}))}catch(x){failed++}
  }
  tab='All';load();
  if(failed)setTimeout(()=>say(failed+' file(s) were NOT saved. Your storage may be full. Keep the originals.'),100);
  else sound([523,659,784]);
  if(noSound.length)setTimeout(()=>say('Kept as video: '+noSound[0]+'.'),150);
};

// Hold an item to select it, then tap others
const picked=new Set();
let held=false,sureAll=false;
function holdable(b,id){
  let timer,x,y;
  const stop=()=>clearTimeout(timer);
  b.onpointerdown=e=>{held=false;stop();x=e.clientX;y=e.clientY;timer=setTimeout(()=>{held=true;sound([660,880]);if(!picked.has(id))toggle(id)},450)};
  b.onpointermove=e=>{if(Math.hypot(e.clientX-x,e.clientY-y)>10)stop()};
  b.onpointerup=b.onpointercancel=b.onpointerleave=stop;
  b.oncontextmenu=e=>e.preventDefault();
}
function toggle(id){picked.has(id)?picked.delete(id):picked.add(id);mark()}
const chosen=()=>items.filter(i=>picked.has(i.id));
const count=el('p',{role:'status'});
const barBtn=(t,fn)=>el('button',{textContent:t,onclick:fn});
const allBtn=barBtn('Select all',()=>{document.querySelectorAll('#grid button.slot').forEach(b=>picked.add(b.dataset.id));mark()});
const expBtn=barBtn('Export',exportPicked),delBtn=barBtn('Delete',deletePicked);
const bar=el('div',{id:'bar',hidden:true});
const barRow=el('div',{className:'row'});barRow.append(allBtn,expBtn,delBtn,barBtn('Cancel',()=>{picked.clear();mark()}));
bar.append(count,barRow);document.body.append(bar);
function mark(){
  for(const id of picked)if(!items.some(i=>i.id===id))picked.delete(id);
  let shown=0;
  document.querySelectorAll('#grid button.slot').forEach(b=>{const on=picked.has(b.dataset.id);b.classList.toggle('picked',on);b.setAttribute('aria-pressed',on);if(on)shown++});
  sureAll=false;delBtn.textContent='Delete';
  bar.hidden=!picked.size;document.body.classList.toggle('selecting',!!picked.size);
  count.textContent=picked.size+' selected'+(picked.size>shown?' ('+(picked.size-shown)+' not in this view)':'');
}
async function exportPicked(){
  const used=new Set();
  const files=chosen().map(i=>{
    let name=i.name||'file';
    if(!i.blob&&!name.endsWith('.txt'))name+='.txt';
    const dot=name.lastIndexOf('.'),base=dot>0?name.slice(0,dot):name,ext=dot>0?name.slice(dot):'';
    for(let n=2;used.has(name.toLowerCase());n++)name=base+' ('+n+')'+ext;
    used.add(name.toLowerCase());
    return new File([i.blob||i.text],name,{type:i.blob?i.blob.type:'text/plain'});
  });
  if(navigator.canShare&&navigator.canShare({files})){
    try{await navigator.share({files})}catch(x){if(x.name!=='AbortError')count.textContent='Export failed. Try fewer items.'}
  }else for(const f of files){const url=URL.createObjectURL(f);el('a',{href:url,download:f.name}).click();setTimeout(()=>URL.revokeObjectURL(url),60000)}
}
async function deletePicked(){
  if(!sureAll){sureAll=true;delBtn.textContent='Delete '+picked.size+'?';return}
  const ids=[...picked];
  try{await write(s=>ids.forEach(id=>s.delete(id)));sound([200,120]);picked.clear();mark();load()}
  catch(x){count.textContent='Could not delete.'}
}
$('#note').onclick=()=>view({id:newId(),name:'New note',cat:'Notes',text:''});
function view(i){
  const d=$('#dlg'),name=el('input',{value:i.name,ariaLabel:'Name'}),cat=el('select',{ariaLabel:'Category'}),msg=el('p',{role:'status'});
  cat.append(...cats.slice(1).map(c=>el('option',{textContent:c})));cat.value=i.cat;
  let media,text,u;
  if(i.blob){
    u=URL.createObjectURL(i.blob);const t=i.blob.type;
    media=t.startsWith('image/')?el('img',{src:u,alt:i.name}):t.startsWith('video/')?el('video',{src:u,controls:true,playsInline:true}):(t.startsWith('audio/')||i.cat==='Sounds')?memAudio(i.blob,msg):el('p',{textContent:'Tap Export to open this file in another app.'});
  }else media=text=el('textarea',{value:i.text,rows:9,ariaLabel:'Note text'});
  const close=()=>{d.close();d.replaceChildren();if(u)setTimeout(()=>URL.revokeObjectURL(u),2000)};
  const btn=(l,fn)=>el('button',{textContent:l,onclick:fn});
  const save=btn('Save',async()=>{
    const item={...i,name:name.value.trim()||'Untitled',cat:cat.value};if(text)item.text=text.value;
    try{if(item.blob)item.blob=new Blob([await item.blob.arrayBuffer()],{type:item.blob.type});await write(s=>s.put(item));sound([523,784]);close();load()}catch(x){msg.textContent='Not saved. Storage may be full.'}
  });
  const exp=btn('Export',async()=>{
    let fname=name.value.trim()||'file';
    if(text&&!fname.endsWith('.txt'))fname+='.txt';
    else if(i.blob&&!fname.includes('.')&&i.name.includes('.'))fname+=i.name.slice(i.name.lastIndexOf('.'));
    const f=new File([i.blob||text.value],fname,{type:i.blob?i.blob.type:'text/plain'});
    if(navigator.canShare&&navigator.canShare({files:[f]})){try{await navigator.share({files:[f]})}catch(x){if(x.name!=='AbortError')msg.textContent='Export failed.'}}
    else{const url=URL.createObjectURL(f);el('a',{href:url,download:fname}).click();setTimeout(()=>URL.revokeObjectURL(url),60000)}
  });
  let sure=false;
  const del=btn('Delete',async()=>{
    if(!sure){sure=true;del.textContent='Sure?';return}
    try{await write(s=>s.delete(i.id));sound([200,120]);close();load()}catch(x){msg.textContent='Could not delete.'}
  });
  const row=el('div',{className:'row'});const shut=btn('Close',close);shut.autofocus=true;row.append(save,exp,del,shut);
  d.oncancel=e=>{e.preventDefault();close()};
  d.replaceChildren(name,cat,media,row,msg);d.showModal();
}
if('serviceWorker'in navigator)navigator.serviceWorker.register('sw.js').catch(()=>{});

// Stop double-tap zoom on iPhone: cancel the quick second tap, then click it ourselves
let lastTap=0,startX=0,startY=0;
document.addEventListener('touchstart',e=>{startX=e.touches[0].clientX;startY=e.touches[0].clientY},{passive:true});
document.addEventListener('touchend',e=>{
  const p=e.changedTouches[0];
  if(Math.hypot(p.clientX-startX,p.clientY-startY)>10){lastTap=0;return}
  const now=Date.now(),quick=now-lastTap<350;lastTap=now;
  if(!quick||!e.cancelable||e.target.closest('input,textarea,select,video,audio'))return;
  e.preventDefault();
  const b=e.target.closest('button,label');if(b)b.click();
},{passive:false});

function ask(text){return new Promise(done=>{
  const d=$('#dlg'),end=v=>{d.close();d.replaceChildren();done(v)};
  const no=el('button',{textContent:'Close',autofocus:true,onclick:()=>end(false)}),row=el('div',{className:'row'});
  row.append(el('button',{textContent:'OK',onclick:()=>end(true)}),no);
  d.oncancel=e=>{e.preventDefault();end(false)};
  d.replaceChildren(el('p',{textContent:text}),row);d.showModal();
})}

// Copy a video's audio track into an .m4a without re-encoding
async function toM4a(file){
  const u32=(a,o)=>new DataView(a.buffer,a.byteOffset).getUint32(o),name=(a,o)=>String.fromCharCode(...a.subarray(o,o+4));
  const bytes=async(o,n)=>new Uint8Array(await file.slice(o,o+n).arrayBuffer());
  let moov;
  for(let o=0;o+8<=file.size;){
    const h=await bytes(o,16);let n=u32(h,0);const t=name(h,4);
    if(n===1)n=u32(h,8)*4294967296+u32(h,12);else if(!n)n=file.size-o;
    if(n<8)break;
    if(t==='moov'){moov=await bytes(o,n);break}
    o+=n;
  }
  if(!moov)throw new Error('unsupported video format');
  const kids=b=>{const r=[];for(let o=8;o+8<=b.length;){const n=u32(b,o);if(n<8)break;r.push({t:name(b,o+4),b:b.subarray(o,o+n)});o+=n}return r};
  const get=(b,...p)=>p.reduce((x,t)=>x&&(kids(x).find(k=>k.t===t)||{}).b,b);
  const trak=kids(moov).filter(k=>k.t==='trak').map(k=>k.b).find(t=>{
    const h=get(t,'mdia','hdlr'),d=get(t,'mdia','minf','stbl','stsd');
    return h&&d&&name(h,16)==='soun'&&['mp4a','alac'].includes(name(d,20))});
  if(!trak)throw new Error('no supported sound in this video');
  const stbl=get(trak,'mdia','minf','stbl'),sz=get(stbl,'stsz'),sc=get(stbl,'stsc'),co=get(stbl,'stco'),co8=get(stbl,'co64'),off=co||co8;
  if(!sz||!sc||!off||!u32(off,12))throw new Error('unsupported video format');
  const fixed=u32(sz,12),parts=[],lens=[];let sample=0,e=0;
  for(let c=0;c<u32(off,12);c++){
    while(e+1<u32(sc,12)&&u32(sc,16+(e+1)*12)<=c+1)e++;
    let len=0;for(let k=u32(sc,20+e*12);k>0;k--,sample++)len+=fixed||u32(sz,20+sample*4);
    const at=co?u32(co,16+c*4):u32(co8,16+c*8)*4294967296+u32(co8,20+c*8);
    if(at+len>file.size)throw new Error('the video looks incomplete');
    // Copy the bytes now: a slice still points at the picked video, which may be gone after the app closes
    const data=new Uint8Array(await file.slice(at,at+len).arrayBuffer());
    if(data.length!==len)throw new Error('could not read the whole video');
    parts.push(data);lens.push(len);
  }
  const box=(t,...body)=>{const n=8+body.reduce((a,b)=>a+b.length,0),r=new Uint8Array(n);new DataView(r.buffer).setUint32(0,n);for(let i=0;i<4;i++)r[4+i]=t.charCodeAt(i);let o=8;for(const b of body){r.set(b,o);o+=b.length}return r};
  const offsets=start=>{const r=new Uint8Array(8+lens.length*4),d=new DataView(r.buffer);d.setUint32(4,lens.length);lens.reduce((at,n,i)=>{d.setUint32(8+i*4,at);return at+n},start);return box('stco',r)};
  const rebuild=(b,start)=>box(name(b,4),...kids(b).filter(k=>k.t!=='tref').map(k=>k.t==='stco'||k.t==='co64'?offsets(start):['mdia','minf','stbl'].includes(k.t)?rebuild(k.b,start):k.b));
  const ftyp=box('ftyp',new TextEncoder().encode('M4A \0\0\0\0M4A mp42isom'));
  const mv=start=>box('moov',get(moov,'mvhd'),rebuild(trak,start));
  const start=ftyp.length+mv(0).length+8,total=lens.reduce((a,b)=>a+b,0),head=new Uint8Array(8);
  new DataView(head.buffer).setUint32(0,total+8);head.set([109,100,97,116],4);
  return new Blob([ftyp,mv(start),head,...parts],{type:'audio/mp4'});
}
function askSound(title){return new Promise(done=>{
  const d=$('#dlg'),end=v=>{d.close();d.replaceChildren();done(v)};
  const row=el('div',{className:'row'});
  row.append(el('button',{textContent:'Convert to sound',onclick:()=>end(true)}),el('button',{textContent:'Keep video',autofocus:true,onclick:()=>end(false)}));
  d.oncancel=e=>{e.preventDefault();end(false)};
  d.replaceChildren(el('p',{textContent:'“'+title+'”: convert to M4A sound, or keep the MP4/MOV video?'}),row);d.showModal();
})}

// iPhone can stall when playing straight from storage, so load the sound into memory first
function memAudio(blob,msg){
  const a=el('audio',{controls:true,preload:'auto',style:'width:100%;margin-top:8px'});
  msg.textContent='Loading sound…';
  blob.arrayBuffer().then(b=>{
    if(!a.isConnected)return;
    const url=URL.createObjectURL(new Blob([b],{type:blob.type||'audio/mp4'}));
    a.src=url;msg.textContent='';
    $('#dlg').addEventListener('close',()=>{a.pause();URL.revokeObjectURL(url)},{once:true});
  }).catch(()=>{msg.textContent='Could not read this sound. Try adding it again.'});
  return a;
}
