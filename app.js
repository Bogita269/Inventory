// 8x8 pixel icons
const ART={Photos:'ff,81,85,81,91,bb,ff,ff',Videos:'00,fe,cf,ef,fe,cf,fe,00',Docs:'7c,46,47,5d,41,5d,41,7f',Notes:'7e,ff,42,5a,42,5a,42,7e',Projects:'3c,24,ff,ff,e7,ff,ff,ff',Sounds:'08,18,f8,f8,f8,18,08,00',add:'18,18,18,ff,ff,18,18,18',note:'06,0f,1f,3e,7c,f8,f0,e0',more:'ee,ee,ee,00,ee,e4,ee,00',less:'00,00,00,ff,ff,00,00,00',down:'18,18,18,ff,7e,3c,18,ff',up:'ff,18,3c,7e,ff,18,18,18'};
// Your own pictures for these icons
const PICS={"Sounds": "data:image/png;base64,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", "Notes": "data:image/png;base64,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", "Videos": "data:image/png;base64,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"};PICS.note=PICS.Notes;
function pix(n,size){if(PICS[n]){const g=new Image();g.className='pix';g.src=PICS[n];g.alt='';const z=(size>16?44:20)+'px';g.style.cssText='width:'+z+';height:'+z+';object-fit:contain';return g}const t=document.createElement('template');const p=ART[n].split(',').map((r,y)=>[...parseInt(r,16).toString(2).padStart(8,'0')].map((v,x)=>v==='1'?'M'+x+' '+y+'h1v1h-1z':'').join('')).join('');t.innerHTML='<svg class="pix" viewBox="0 0 8 8" width="'+size+'" height="'+size+'" shape-rendering="crispEdges" fill="currentColor" aria-hidden="true"><path d="'+p+'"/></svg>';return t.content.firstChild}
document.querySelectorAll('[data-i]').forEach(e=>e.prepend(pix(e.dataset.i,16)));
const label=(b,n,t)=>b.replaceChildren(pix(n,16),t);
const $=s=>document.querySelector(s),cats=['All','Photos','Videos','Docs','Notes','Projects','Sounds'],icons={Photos:'🖼️',Videos:'🎬',Docs:'📄',Notes:'📜',Projects:'🧰',Sounds:'🔊'};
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
function load(){const r=db.transaction('items').objectStore('items').getAll();r.onsuccess=()=>{items=r.result;draw()}}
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
