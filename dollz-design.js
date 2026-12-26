/* DESIGN STUDIO — original pixel-print editor for the calibrated DOLLZ.EXE garment bases. */
(() => {
 'use strict';
 const R=window.GirlsDollzRender;if(!R)return;
 const {w:GW,h:GH,step:STEP}=R.designGrid;
 const labels={top:'Topy',bottom:'Doły',dress:'Sukienki',jacket:'Kurtki / bluzy',shoes:'Buty',accessory:'Dodatki'};
 const slotOf=id=>{const s=R.items.get(id)?.slot;return ['bag','hat'].includes(s)?'accessory':s;};
 const money=n=>new Intl.NumberFormat('pl-PL').format(n)+' GC';
 const el=(t,c='',txt)=>{const a=document.createElement(t);if(c)a.className=c;if(txt!==undefined)a.textContent=txt;return a;};
 const btn=(text,action,cls='')=>{let b=el('button',cls,text);b.type='button';b.onclick=action;return b;};
 const label=(title,node)=>{let l=el('label','ds-label',title);l.append(node);return l;};
 const option=(v,t)=>{let o=el('option','',t);o.value=v;return o;};
 const stamps={
  'Gwiazdka':['000010000','000010000','000111000','111111111','011111110','001111100','001101100','011000110'],
  'Serce':['0110110','1111111','1111111','0111110','0011100','0001000'],
  'Kokardka':['1100011','1110111','0111110','1110111','1100011'],
  'Kwiat':['0011100','0010100','1111111','1011101','1111111','0010100','0011100'],
  'Czaszka':['0111110','1111111','1101011','1101011','1111111','0111110','0010100'],
  'Iskierka':['00100','00100','11111','00100','00100'],
  'Wisienki':['0001100','0010100','0100010','0100010','1110111','1110111','0100010']
 };
 const nextId=()=>globalThis.crypto?.randomUUID?.()||('design-'+Date.now()+'-'+Math.random().toString(36).slice(2));
 const clone=x=>JSON.parse(JSON.stringify(x));
 function newModel(id){const a=R.items.get(id);return {id:nextId(),item_id:id,name:'Mój projekt – '+R.designName(id),color1:'#ffffff',color2:'#ffffff',pixels:new Map(),dirty:false,saved:false};}
 function fromDraft(d,copy=false){return {id:copy?nextId():d.id,item_id:d.item_id,name:copy?('Kopia – '+d.design.name).slice(0,60):d.design.name,color1:d.color1,color2:d.color2,pixels:R.decodePattern(d.design.pattern),dirty:copy,saved:!copy};}
 function create(api){
  let model=null,category='top',view=null,renderSeq=0,editSeq=0,undo=[],redo=[],mode='brush',paint='#d94b91',brush=2,mirror=false,zoom=2,stamp='Gwiazdka',drawing=false,last=null,surfaceInfo=null,paintFrame=false,lock=false;
  const snapshot=()=>({pattern:R.encodePattern(model.pixels),color1:model.color1,color2:model.color2});
  const variant=()=>({item_id:model.item_id,color1:model.color1,color2:model.color2,design:{name:model.name.trim()||'Projekt bez nazwy',pattern:R.encodePattern(model.pixels)},design_session:model.id});
  const payload=()=>({id:model.id,...variant(),design:{...variant().design,name:model.name.trim()}});
  function setHistory(){if(!view)return;view.undo.disabled=!undo.length||lock;view.redo.disabled=!redo.length||lock;}
  function checkpoint(){undo.push(snapshot());if(undo.length>35)undo.shift();redo=[];setHistory();}
  function restore(value){model.color1=value.color1;model.color2=value.color2;model.pixels=R.decodePattern(value.pattern);model.dirty=true;if(view){view.c1.value=model.color1;view.c2.value=model.color2;}schedule();}
  function history(which){if(!model||lock)return;const from=which==='undo'?undo:redo,to=which==='undo'?redo:undo;if(!from.length)return;to.push(snapshot());restore(from.pop());setHistory();}
  function canDiscard(){return !model?.dirty||confirm('Porzucić niezapisane zmiany tego szkicu?');}
  function choose(id,draft=null,copy=false){if(lock||!canDiscard())return;model=draft?fromDraft(draft,copy):newModel(id);category=slotOf(model.item_id);undo=[];redo=[];surfaceInfo=null;drawing=false;last=null;editSeq++;if(view)mount(view.host);}
  function refreshDrafts(){if(!view)return;const st=api.state(),drafts=st.design_drafts||[],bought=(st.inventory||[]).filter(v=>v.design&&!v.source_design_id);view.drafts.replaceChildren(option('','Zapisane szkice ('+drafts.length+')'));for(const d of drafts)view.drafts.append(option(d.id,d.design.name));view.drafts.value=drafts.some(d=>d.id===model.id)?model.id:'';
    view.copies.replaceChildren(option('','Kopiuj zakupiony projekt ('+bought.length+')'));for(const v of bought)view.copies.append(option(v.id,v.design.name));view.copies.value='';view.delete.disabled=lock||!drafts.some(d=>d.id===model.id);
  }
  function updateMeta(){if(!view||!model)return;view.cost.textContent=money(R.designPrice(model.item_id));view.buy.textContent='Kup projekt · '+money(R.designPrice(model.item_id));view.buy.disabled=lock||Number(api.state().balance)<R.designPrice(model.item_id)||!model.name.trim();view.save.disabled=lock||!model.name.trim();view.saved.textContent=model.dirty?'Niezapisane zmiany':model.saved?'Szkic zapisany':'Nowy szkic';view.count.textContent=model.pixels.size+' pokolorowanych pikseli';setHistory();}
  function setLock(v){lock=v;if(view){for(const selector of ['button','input','select'])for(const node of view.host.querySelectorAll(selector))node.disabled=v;refreshDrafts();updateMeta();}}
  function refreshTools(){if(!view)return;for(const [k,b] of Object.entries(view.tools))b.setAttribute('aria-pressed',String(k===mode));view.stampField.hidden=mode!=='stamp';view.canvas.style.cursor=mode==='picker'?'crosshair':mode==='erase'?'cell':'crosshair';}
  function positionCanvas(){if(!view||!surfaceInfo)return;const b=surfaceInfo.bounds;view.canvas.style.width=(b.w*zoom)+'px';view.canvas.style.height=(b.h*zoom)+'px';}
  async function renderEditor(){
    if(!view||!model)return;const v=view,render=++renderSeq,record=model.id,ver=editSeq,cur=variant();
    api.preview(cur);updateMeta();
    try{const info=await R.designSurface(cur);if(!view||v!==view||render!==renderSeq||model.id!==record||ver!==editSeq)return;surfaceInfo=info;const b=info.bounds;v.canvas.width=b.w;v.canvas.height=b.h;const g=v.canvas.getContext('2d',{willReadFrequently:true});g.imageSmoothingEnabled=false;g.clearRect(0,0,b.w,b.h);g.drawImage(info.surface,b.x,b.y,b.w,b.h,0,0,b.w,b.h);positionCanvas();v.editorStatus.textContent='';v.canvas.hidden=false;}
    catch(e){if(view===v&&render===renderSeq)v.editorStatus.textContent=e.message;}
  }
  function schedule(){if(!view)return;updateMeta();if(!paintFrame){paintFrame=true;requestAnimationFrame(()=>{paintFrame=false;if(view)renderEditor();});}}
  function point(e){if(!surfaceInfo||!view||!model)return null;const rect=view.canvas.getBoundingClientRect();if(!rect.width||!rect.height)return null;const b=surfaceInfo.bounds,x=Math.floor((b.x+(e.clientX-rect.left)/rect.width*b.w)/STEP),y=Math.floor((b.y+(e.clientY-rect.top)/rect.height*b.h)/STEP);return x>=0&&x<GW&&y>=0&&y<GH?[x,y]:null;}
  function cell(x,y,erase=false){if(!surfaceInfo||x<0||x>=GW||y<0||y>=GH)return;const i=y*GW+x;if(surfaceInfo.mask.has(i)){if(erase)model.pixels.delete(i);else model.pixels.set(i,paint);}if(mirror){const b=surfaceInfo.bounds,mx=(2*b.x+b.w)/STEP-1-x,mi=y*GW+mx;if(Number.isInteger(mx)&&mx>=0&&mx<GW&&surfaceInfo.mask.has(mi)){if(erase)model.pixels.delete(mi);else model.pixels.set(mi,paint);}}}
  function dab(x,y){const n=brush,start=-Math.floor((n-1)/2);for(let dy=start;dy<start+n;dy++)for(let dx=start;dx<start+n;dx++)cell(x+dx,y+dy,mode==='erase');}
  function drawLine(a,b){let [x,y]=a,[x2,y2]=b,dx=Math.abs(x2-x),sx=x<x2?1:-1,dy=-Math.abs(y2-y),sy=y<y2?1:-1,err=dx+dy;while(true){dab(x,y);if(x===x2&&y===y2)break;const e=2*err;if(e>=dy){err+=dy;x+=sx;}if(e<=dx){err+=dx;y+=sy;}}}
  function addStamp([x,y]){const rows=stamps[stamp],scale=brush>=4?2:1,fx=Math.floor(rows[0].length*scale/2),fy=Math.floor(rows.length*scale/2);for(let j=0;j<rows.length;j++)for(let i=0;i<rows[j].length;i++)if(rows[j][i]==='1')for(let a=0;a<scale;a++)for(let b=0;b<scale;b++)cell(x+i*scale+a-fx,y+j*scale+b-fy,false);}
  function pipette([x,y]){const b=surfaceInfo.bounds,px=x*STEP-b.x,py=y*STEP-b.y;if(px<0||py<0||px>=b.w||py>=b.h)return;const d=view.canvas.getContext('2d').getImageData(px,py,1,1).data;if(d[3]>0){paint='#'+[...d.slice(0,3)].map(n=>n.toString(16).padStart(2,'0')).join('');view.paint.value=paint;}mode='brush';refreshTools();}
  function pointerDown(e){if(lock||!surfaceInfo||e.button>0)return;const p=point(e);if(!p)return;e.preventDefault?.();if(mode==='picker'){pipette(p);return;}checkpoint();model.dirty=true;if(mode==='stamp'){addStamp(p);schedule();return;}drawing=true;last=p;view.canvas.setPointerCapture?.(e.pointerId);dab(...p);schedule();}
  function pointerMove(e){if(!drawing||lock)return;const p=point(e);if(!p)return;if(last)drawLine(last,p);else dab(...p);last=p;schedule();}
  function pointerUp(){drawing=false;last=null;}
  async function saveDraft(){if(lock||!model||!model.name.trim())return false;setLock(true);const id=model.id,answer=await api.save(payload());if(model?.id===id&&answer){model.saved=true;model.dirty=false;}setLock(false);return !!answer;}
  async function purchase(){if(lock||!model||!model.name.trim()||Number(api.state().balance)<R.designPrice(model.item_id))return;
    if(!confirm('Kupić „'+model.name.trim()+'” za '+money(R.designPrice(model.item_id))+'? Projekt zostanie na stałe w Twojej garderobie.'))return;
    if(!await saveDraft())return;setLock(true);const id=model.id,answer=await api.buy(id,model.item_id);setLock(false);if(answer){model=null;undo=[];redo=[];surfaceInfo=null;editSeq++;api.afterBuy();}
  }
  async function deleteDraft(){if(lock||!model?.saved||!confirm('Usunąć ten szkic?'))return;setLock(true);const ok=await api.delete(model.id);setLock(false);if(ok&&view){model=null;undo=[];redo=[];surfaceInfo=null;editSeq++;mount(view.host);}}
  function mount(host){
    if(!model)model=newModel(R.designTemplates[0]);view=null;renderSeq++;editSeq++;drawing=false;last=null;surfaceInfo=null;
    const wrap=el('div','ds-studio'),top=el('div','ds-draft-bar'),drafts=el('select'),copies=el('select'),newBtn=btn('＋ Nowy szkic',()=>{if(!lock&&canDiscard()){model=newModel(model.item_id);undo=[];redo=[];mount(host);}}),deleteBtn=btn('Usuń szkic',deleteDraft,'dz-quiet');
    drafts.setAttribute('aria-label','Zapisane szkice');copies.setAttribute('aria-label','Kopiuj zakupiony projekt');drafts.onchange=()=>{const d=api.state().design_drafts?.find(x=>x.id===drafts.value);if(d)choose(d.item_id,d);};copies.onchange=()=>{const d=api.state().inventory?.find(x=>x.id===copies.value&&x.design&&!x.source_design_id);if(d)choose(d.item_id,d,true);};
    top.append(drafts,copies,newBtn,deleteBtn);wrap.append(top);
    const bases=el('details','ds-bases'),sum=el('summary','', 'Białe bazy · '+R.designName(model.item_id)),categories=el('div','dz-cats'),cards=el('div','ds-templates');
    function listBases(){categories.replaceChildren();cards.replaceChildren();for(const [k,t] of Object.entries(labels)){const b=btn(t,()=>{if(lock)return;category=k;listBases();});b.setAttribute('aria-pressed',String(k===category));categories.append(b);}for(const id of R.designTemplates.filter(id=>slotOf(id)===category)){const a=R.items.get(id),c=el('canvas'),b=btn('',()=>{if(id===model.item_id){bases.open=false;return;}choose(id);},'ds-template');c.width=c.height=120;R.thumbnail(c,{...R.defVariant(id),color1:'#ffffff',color2:'#ffffff',design:{name:R.designName(id),pattern:[]}}).catch(()=>{});b.setAttribute('aria-pressed',String(id===model.item_id));b.append(c,el('span','',R.designName(id)));cards.append(b);}}
    bases.append(sum,categories,cards);bases.open=!model.saved&&!model.dirty&&!model.pixels.size;listBases();wrap.append(bases);
    const name=el('input');name.type='text';name.maxLength=60;name.placeholder='Nadaj nazwę';name.value=model.name;name.setAttribute('aria-label','Nazwa projektu');name.oninput=()=>{if(lock)return;model.name=name.value;model.dirty=true;schedule();};
    const c1=el('input'),c2=el('input');for(const [k,c] of [['color1',c1],['color2',c2]]){c.type='color';c.value=model[k];c.setAttribute('aria-label',k==='color1'?'Kolor bazowy 1':'Kolor bazowy 2');c.oninput=c.onchange=()=>{if(lock||model[k]===c.value)return;checkpoint();model[k]=c.value;model.dirty=true;schedule();};}
    const baseColors=el('div','ds-base-colors');baseColors.append(label('Kolor bazowy 1',c1),label('Kolor bazowy 2',c2));wrap.append(label('Nazwa projektu',name),baseColors,btn('Przywróć białą bazę',()=>{if(lock)return;checkpoint();model.color1=model.color2='#ffffff';c1.value=c2.value='#ffffff';model.dirty=true;schedule();},'dz-quiet ds-white-reset'));
    const toolRow=el('div','ds-tools'),tools={};for(const [k,t] of [['brush','✎ Pędzel'],['erase','Gumka'],['picker','Pipeta'],['stamp','✦ Pieczątka']]){const b=btn(t,()=>{mode=k;refreshTools();});tools[k]=b;toolRow.append(b);}
    const paintInput=el('input');paintInput.type='color';paintInput.value=paint;paintInput.setAttribute('aria-label','Kolor pędzla');paintInput.oninput=()=>paint=paintInput.value;
    const palette=el('div','ds-palette');for(const col of ['#1e1828','#ffffff','#e84b92','#8f52c5','#f3be4e','#588ae2','#55b99b','#c94349','#eb94a9','#87583f']){const b=btn('',()=>{paint=col;paintInput.value=paint;});b.style.background=col;b.title=col;b.setAttribute('aria-label','Kolor '+col);palette.append(b);}
    const size=el('select');size.setAttribute('aria-label','Rozmiar pędzla');for(let n=1;n<=6;n++)size.append(option(String(n),n+' px'));size.value=String(brush);size.onchange=()=>brush=Number(size.value)||2;
    const zoomSelect=el('select');zoomSelect.setAttribute('aria-label','Powiększenie');for(const n of [1,2,3,4,5])zoomSelect.append(option(String(n),n*100+'%'));zoomSelect.value=String(zoom);zoomSelect.onchange=()=>{zoom=Number(zoomSelect.value);positionCanvas();};
    const sym=el('input');sym.type='checkbox';sym.checked=mirror;sym.onchange=()=>mirror=sym.checked;const symLabel=el('label','ds-sym');symLabel.append(sym,el('span','','Symetria'));
    const stampSelect=el('select');for(const k of Object.keys(stamps))stampSelect.append(option(k,k));stampSelect.value=stamp;stampSelect.onchange=()=>stamp=stampSelect.value;const stampField=label('Wzór',stampSelect);
    const opts=el('div','ds-tool-settings');opts.append(label('Kolor',paintInput),label('Pędzel',size),label('Zoom',zoomSelect),symLabel,stampField);
    const undoBtn=btn('↶ Cofnij',()=>history('undo')),redoBtn=btn('↷ Ponów',()=>history('redo')),clear=btn('Wyczyść rysunek',()=>{if(lock||!model.pixels.size||!confirm('Wyczyścić cały wzór?'))return;checkpoint();model.pixels.clear();model.dirty=true;schedule();},'dz-quiet'),hist=el('div','ds-history');hist.append(undoBtn,redoBtn,clear);
    wrap.append(toolRow,opts,palette,hist);
    const canvas=el('canvas','ds-canvas');canvas.width=1;canvas.height=1;canvas.hidden=true;canvas.setAttribute('aria-label','Obszar rysowania po ubraniu');canvas.onpointerdown=pointerDown;canvas.onpointermove=pointerMove;canvas.onpointerup=pointerUp;canvas.onpointercancel=pointerUp;canvas.onlostpointercapture=pointerUp;
    const viewport=el('div','ds-viewport'),editorStatus=el('span','dz-muted','Ładowanie fasonu…');viewport.append(canvas,editorStatus);wrap.append(viewport);
    const meta=el('div','ds-meta'),saved=el('span','dz-muted'),count=el('span','dz-muted'),cost=el('b','dz-price');meta.append(saved,count,cost);
    const actions=el('div','ds-actions'),save=btn('Zapisz szkic · 0 GC',saveDraft,'dz-primary'),buy=btn('Kup projekt',purchase,'dz-primary');actions.append(save,buy);wrap.append(meta,actions,btn('Podgląd lalki ↑',()=>api.showStage?.(),'ds-jump dz-quiet'));
    host.replaceChildren(wrap);view={host,canvas,editorStatus,name,c1,c2,paint:paintInput,tools,stampField,undo:undoBtn,redo:redoBtn,drafts,copies,delete:deleteBtn,save,buy,saved,count,cost};refreshDrafts();refreshTools();updateMeta();renderEditor();
  }
  function leave(){view=null;drawing=false;last=null;surfaceInfo=null;renderSeq++;editSeq++;}
  // Exposed only as controller actions; state stays private to account session.
  return {mount,leave};
 }
 window.GirlsDollzDesign={create};
})();
