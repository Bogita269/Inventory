// 8x8 pixel icons
const ART={Photos:'ff,81,85,81,91,bb,ff,ff',Videos:'00,fe,cf,ef,fe,cf,fe,00',Docs:'7c,46,47,5d,41,5d,41,7f',Notes:'7e,ff,42,5a,42,5a,42,7e',Sounds:'08,18,f8,f8,f8,18,08,00',add:'18,18,18,ff,ff,18,18,18',note:'06,0f,1f,3e,7c,f8,f0,e0',more:'ee,ee,ee,00,ee,e4,ee,00',less:'00,00,00,ff,ff,00,00,00',down:'18,18,18,ff,7e,3c,18,ff',up:'ff,18,3c,7e,ff,18,18,18'};
// Your own pictures for these icons
const PICS={"Videos": "data:image/png;base64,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", "Docs": "data:image/png;base64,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", "Notes": "data:image/png;base64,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", "Sounds": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAGAAAABgCAYAAADimHc4AAAFB0lEQVR42u2dv4skRRTHP9XTs+v6I7joFAUPFDQyUSO5wEzMDNRAQRTEWExE4cC/QCP/Ag0E0cT0AvUSI1MFf4G/UDiE4/TYmZ5+BvOK6evtrunZma6unnlfaHpnpnen6n2r3vu+6t5XYGjCD4AACz03HXM9f6S/k5/nizKz9bAwAowAI8AwIPLEBkNoQPiA2DuccwugAMpAmwo9i4jkAVsG250SAaUeg0NELnSwjf/8SMkoxjoDMjX8Q8BjDaNOAAd8BVzXn/ueCZ8C91a+u5En/ew34LmGdvl+fAP8Eand58JUz28HNLcAT+t1k8Ta/8Kadr8YGuwpuaD/dBrPK6R4HzrR92NhEhj5VdsVNReU12JEDpyOKQjnOmqq7XIdDbJLLDpeV9TamzfY15kMtTzAMAYXdJA5x6ESkEzOcWgETHR0vww8U1FYdbwF/BVDux8aAZka/TLwUuC69/aVgCzgj2PKzJstOcemMhRAnHNlg1srgVJEXKWP2dAENPnd09p5yJyjmnt0zuRFJNOErAr/eq79ng01A/xazwPA5y2dFeDiyNyinyVfAE9ydt3Ix5s3gCtt8SZmZ0+AJzpc50ZCgI8N1/Vow5VQv/PI7mexZqaMxfj1AZO12NbHGX9/IR86BkzYP0jLwHL6vl/Lkqb+21JEAolY3yRkqZHtnJOKbDyjzGrSscsMkG0I6Dsl93//VjI+Q+RIjXvccslprOWKnOWtwBgy9MGElMufwI+BROyS6visAwk3t82aJfHD3/S4HDGQ/9ShXX7F9OMWQeNff8btjzLedlgQDrvNssM1sq17MAwII8AIsDxgH+FYrXa6muDwGardEetZbs5tBgwz8gW4H3ies485+iXhL4FvO+p8I2DDmLYAHgHeD1z3jhIwMQL6wYzVMnA1cfOZ77/mgvp3RVOdEfXMeZqS+jMZagQYAQYjwAgwGAFGgMEIMAIMRoARYDACjACDEWAEGIwAI8BgBBgBBiPACDD0hL19Ms455x9LqT73MwcQkdII6BdHIjLl7H+/+Nd3GQH9wI/s74E3CT+a6F8bAbt0PXr+HfhgA8KMgB3DHk9PYCaM4vF0k6FDzwDn4tXHEJFRGGVTm2zTr3wsRonqvyLaxFxQ2C5Zh2u2ciE58HCEzvhSBVcTEB0F8C7wKu2lCl5hWfG8a6mCc+cUOcuaCTFwmsDI9qP1PsI1Mn4Bfj1nDrIxAVmkGXCSkIuZaZvaZsAxq3I1ZQfDJ12uxmecZUIEBEtJqkG71IuwILwv0d5gBBgBBiPg8BBzNVScc6G9tjKtwdy/BFoW2/Yb77iGpYhNZKWvC9poW63Q2LrPWEwCJrrj3OAQkbu1723t2aQunbQYt9DvuiP0XTEM4kfTDVYF7poStUeBxwlvH7iLfATga5b3hds2cLjRIbv1lVkuAU81tNt//h3wD+FN4ZLA69rIGcNXTdzEfb9GuLris6nEgDZfOdUlgXsii49dbeJzi/BGbicVF1QMGoRbfKVjtXNpLOxyaSQjvJFbWel3YTLU8gDDUC5orVvQPKGuzRcqzWPeO+26madKfdek84suOUVKBNzZsjN1XgnWsdDl7pY3+GxNu4/XKZMU3GBqGzp/SPcNnX8GrjHiDZ1TxN90r+7+yb7EgGQ22NTM9cKarNzr/FlI569rd1JBmHRuW04qGj5bM4BdSOebDDUZOj5EfTTRzL1bg5oLGhn+B93nzEiZgaIuAAAAAElFTkSuQmCC"};PICS.note=PICS.Notes;
function pix(n,size){if(PICS[n]){const g=new Image();g.className='pix';g.src=PICS[n];g.alt='';const z=(size>16?44:20)+'px';g.style.cssText='width:'+z+';height:'+z+';object-fit:contain;filter:none';return g}const t=document.createElement('template');const p=ART[n].split(',').map((r,y)=>[...parseInt(r,16).toString(2).padStart(8,'0')].map((v,x)=>v==='1'?'M'+x+' '+y+'h1v1h-1z':'').join('')).join('');t.innerHTML='<svg class="pix" viewBox="0 0 8 8" width="'+size+'" height="'+size+'" shape-rendering="crispEdges" fill="currentColor" aria-hidden="true"><path d="'+p+'"/></svg>';return t.content.firstChild}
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
