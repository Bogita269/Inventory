// 8x8 pixel icons
const ART={Photos:'ff,81,85,81,91,bb,ff,ff',Videos:'00,fe,cf,ef,fe,cf,fe,00',Docs:'7c,46,47,5d,41,5d,41,7f',Notes:'7e,ff,42,5a,42,5a,42,7e',Sounds:'08,18,f8,f8,f8,18,08,00',add:'18,18,18,ff,ff,18,18,18',note:'06,0f,1f,3e,7c,f8,f0,e0',more:'ee,ee,ee,00,ee,e4,ee,00',less:'00,00,00,ff,ff,00,00,00',down:'18,18,18,ff,7e,3c,18,ff',up:'ff,18,3c,7e,ff,18,18,18'};
// Your own pictures for these icons
const PICS={"Videos": "data:image/png;base64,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", "Docs": "data:image/png;base64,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", "Notes": "data:image/png;base64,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", "Sounds": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAGAAAABgCAYAAADimHc4AAAFB0lEQVR42u2dv4skRRTHP9XTs+v6I7joFAUPFDQyUSO5wEzMDNRAQRTEWExE4cC/QCP/Ag0E0cT0AvUSI1MFf4G/UDiE4/TYmZ5+BvOK6evtrunZma6unnlfaHpnpnen6n2r3vu+6t5XYGjCD4AACz03HXM9f6S/k5/nizKz9bAwAowAI8AwIPLEBkNoQPiA2DuccwugAMpAmwo9i4jkAVsG250SAaUeg0NELnSwjf/8SMkoxjoDMjX8Q8BjDaNOAAd8BVzXn/ueCZ8C91a+u5En/ew34LmGdvl+fAP8Eand58JUz28HNLcAT+t1k8Ta/8Kadr8YGuwpuaD/dBrPK6R4HzrR92NhEhj5VdsVNReU12JEDpyOKQjnOmqq7XIdDbJLLDpeV9TamzfY15kMtTzAMAYXdJA5x6ESkEzOcWgETHR0vww8U1FYdbwF/BVDux8aAZka/TLwUuC69/aVgCzgj2PKzJstOcemMhRAnHNlg1srgVJEXKWP2dAENPnd09p5yJyjmnt0zuRFJNOErAr/eq79ng01A/xazwPA5y2dFeDiyNyinyVfAE9ydt3Ix5s3gCtt8SZmZ0+AJzpc50ZCgI8N1/Vow5VQv/PI7mexZqaMxfj1AZO12NbHGX9/IR86BkzYP0jLwHL6vl/Lkqb+21JEAolY3yRkqZHtnJOKbDyjzGrSscsMkG0I6Dsl93//VjI+Q+RIjXvccslprOWKnOWtwBgy9MGElMufwI+BROyS6visAwk3t82aJfHD3/S4HDGQ/9ShXX7F9OMWQeNff8btjzLedlgQDrvNssM1sq17MAwII8AIsDxgH+FYrXa6muDwGardEetZbs5tBgwz8gW4H3ies485+iXhL4FvO+p8I2DDmLYAHgHeD1z3jhIwMQL6wYzVMnA1cfOZ77/mgvp3RVOdEfXMeZqS+jMZagQYAQYjwAgwGAFGgMEIMAIMRoARYDACjACDEWAEGIwAI8BgBBgBBiPACDD0hL19Ms455x9LqT73MwcQkdII6BdHIjLl7H+/+Nd3GQH9wI/s74E3CT+a6F8bAbt0PXr+HfhgA8KMgB3DHk9PYCaM4vF0k6FDzwDn4tXHEJFRGGVTm2zTr3wsRonqvyLaxFxQ2C5Zh2u2ciE58HCEzvhSBVcTEB0F8C7wKu2lCl5hWfG8a6mCc+cUOcuaCTFwmsDI9qP1PsI1Mn4Bfj1nDrIxAVmkGXCSkIuZaZvaZsAxq3I1ZQfDJ12uxmecZUIEBEtJqkG71IuwILwv0d5gBBgBBiPg8BBzNVScc6G9tjKtwdy/BFoW2/Yb77iGpYhNZKWvC9poW63Q2LrPWEwCJrrj3OAQkbu1723t2aQunbQYt9DvuiP0XTEM4kfTDVYF7poStUeBxwlvH7iLfATga5b3hds2cLjRIbv1lVkuAU81tNt//h3wD+FN4ZLA69rIGcNXTdzEfb9GuLris6nEgDZfOdUlgXsii49dbeJzi/BGbicVF1QMGoRbfKVjtXNpLOxyaSQjvJFbWel3YTLU8gDDUC5orVvQPKGuzRcqzWPeO+26madKfdek84suOUVKBNzZsjN1XgnWsdDl7pY3+GxNu4/XKZMU3GBqGzp/SPcNnX8GrjHiDZ1TxN90r+7+yb7EgGQ22NTM9cKarNzr/FlI569rd1JBmHRuW04qGj5bM4BdSOebDDUZOj5EfTTRzL1bg5oLGhn+B93nzEiZgaIuAAAAAElFTkSuQmCC"};PICS.note=PICS.Notes;
function pix(n,size){if(PICS[n]){const g=new Image();g.className='pix';g.src=PICS[n];g.alt='';const z=(size>16?44:20)+'px';g.style.cssText='width:'+z+';height:'+z+';object-fit:contain;filter:drop-shadow(1px 0 #fff3d6) drop-shadow(-1px 0 #fff3d6) drop-shadow(0 1px #fff3d6) drop-shadow(0 -1px #fff3d6)';return g}const t=document.createElement('template');const p=ART[n].split(',').map((r,y)=>[...parseInt(r,16).toString(2).padStart(8,'0')].map((v,x)=>v==='1'?'M'+x+' '+y+'h1v1h-1z':'').join('')).join('');t.innerHTML='<svg class="pix" viewBox="0 0 8 8" width="'+size+'" height="'+size+'" shape-rendering="crispEdges" fill="currentColor" aria-hidden="true"><path d="'+p+'"/></svg>';return t.content.firstChild}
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
