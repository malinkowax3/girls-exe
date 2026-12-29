(() => {
 'use strict';
 const R=window.GirlsDollzRender,db=window.girlsDb,menu=document.querySelector('nav button[data-page="DOLLZ.EXE"]'),content=document.querySelector('#subpage .panel-content'),notice=content?.querySelector('.notice');
 if(!R||!db||!menu||!content)return;
 const items=R.items, C=R.catalog, catLabels={hair:'Fryzury',top:'Topy',bottom:'Doły',dress:'Sukienki',shoes:'Buty',jacket:'Kurtki',hat:'Czapki / opaski',glasses:'Okulary',bag:'Torebki',necklace:'Naszyjniki',earrings:'Kolczyki',pet:'Zwierzaki',background:'Tła'};
 const catOrder=Object.keys(catLabels),frameLabels={retro:'Okienko retro',glitter:'Różowy brokat',gothic:'Gotycka',polaroid:'Polaroid',theme:'Motyw profilu',none:'Bez ramki'};
 const rewardRows=[['Codzienne zdjęcie',30],['Post na tablicy',20],['Zdjęcie w galerii',15],['Komentarz / odpowiedź',10],['Cytat',15],['Wpis do księgi gości',15],['Wpis w Hateclubie',20],['Film / serial na Watchliście',10],['Pomysł na spotkanie',15]];
 const el=(tag,cls='',txt)=>{const a=document.createElement(tag);if(cls)a.className=cls;if(txt!==undefined)a.textContent=txt;return a;};
 const button=(txt,fn,cls='')=>{let b=el('button',cls,txt);b.type='button';b.onclick=fn;return b;};
 const number=n=>new Intl.NumberFormat('pl-PL').format(Number(n)||0),coins=n=>number(n)+' GC';
 const hex=v=>typeof v==='string'&&/^#[a-f0-9]{6}$/i.test(v),normColor=(v,f)=>hex(v)?v.toLowerCase():f.toLowerCase();
 const itemName=v=>v?.design?.name||items.get(v?.item_id)?.name||'Element';
 const same=(a,b)=>!a?.design&&!b?.design&&a?.item_id===b?.item_id&&a?.color1?.toLowerCase()===b?.color1?.toLowerCase()&&a?.color2?.toLowerCase()===b?.color2?.toLowerCase();
 const copy=v=>JSON.parse(JSON.stringify(v));
 const root=el('section');root.id='girls-dollz';root.hidden=true;content.append(root);
 const header=el('div','dz-header'),brand=el('div','dz-brand'),balance=el('span','dz-balance','◉ — GC');brand.append(el('span','dz-brand-star','✦'),el('h2','','DOLLZ.EXE'));header.append(brand,balance);
 const giftBar=el('section','dz-gift'),giftIcon=el('span','dz-gift-icon','🎁'),giftCopy=el('div','dz-gift-copy'),giftText=el('p','','Sprawdzanie prezentu…'),giftAction=button('Otwórz prezent',()=>claimGift(),'dz-primary dz-gift-action'),giftDetails=el('details','dz-gift-probabilities'),giftSummary=el('summary','','Szanse'),giftGrid=el('div','dz-gift-odds');
 giftIcon.setAttribute('aria-hidden','true');giftText.setAttribute('role','status');giftBar.hidden=true;
 giftCopy.append(el('strong','','Codzienny prezent'),giftText);
 for(const [amount,weight] of [[10,100],[20,50],[50,20],[100,10],[200,5],[500,2]])giftGrid.append(el('span','',coins(amount)),el('b','',new Intl.NumberFormat('pl-PL',{minimumFractionDigits:1,maximumFractionDigits:1}).format(100*weight/187)+'%'));
 giftDetails.append(giftSummary,giftGrid);
 giftBar.append(giftIcon,giftCopy,giftAction,giftDetails);
 const tabs=el('div','dz-tabs'),message=el('div','dz-message','Ładowanie…');message.setAttribute('role','status');
 const workspace=el('div','dz-workspace'),stagePanel=el('div','dz-stage-panel'),stageBar=el('div','dz-windowbar'),stageInner=el('div','dz-stage-inner'),stageWrap=el('div','dz-stage-wrap');
 const stage=el('canvas','dz-stage');stage.width=320;stage.height=580;stage.setAttribute('role','img');stage.setAttribute('aria-label','Podgląd Twojej lalki');
 const tryBadge=el('span','dz-stage-badge','PRZYMIERZANIE');tryBadge.hidden=true;stageWrap.append(stage,tryBadge);
 stageBar.append(el('span','','Moja lalka'),el('span','','— □'));
 const lookSettings=el('div','dz-look-settings'),skinLabel=el('label','dz-field-line','Kolor skóry'),skinInput=el('input');skinInput.type='color';skinInput.value=C.base.colors[0];skinInput.setAttribute('aria-label','Kolor skóry');skinLabel.append(skinInput);
 const frameLabel=el('label','dz-field-line','Ramka profilu'),frameSelect=el('select');frameSelect.setAttribute('aria-label','Ramka profilu');for(const [v,t] of Object.entries(frameLabels)){const o=el('option','',t);o.value=v;frameSelect.append(o);}frameLabel.append(frameSelect);lookSettings.append(skinLabel,frameLabel);
 const equipped=el('div','dz-equipped');
 const adjustPanel=el('div','dz-adjust-panel');
 const adjustTitle=el('h4','','Dopasuj element');
 const adjustRow=el('div','dz-adjust-selects'),adjustSelect=el('select');adjustSelect.setAttribute('aria-label','Element do dopasowania');
 const adjustPartSelect=el('select');adjustPartSelect.setAttribute('aria-label','Część butów');adjustPartSelect.hidden=true;
 for(const [v,t] of [['group','Oba buty'],['left','Lewy but'],['right','Prawy but']]){const o=el('option','',t);o.value=v;adjustPartSelect.append(o);}
 adjustRow.append(adjustSelect,adjustPartSelect);
 const adjustTools=el('div','dz-adjust-tools'),arrows=el('div','dz-arrows'),coord=el('span','dz-adjust-coord','X: 0 · Y: 0'),stepLabel=el('label','dz-step-label','Krok'),stepSelect=el('select');stepSelect.setAttribute('aria-label','Krok przesunięcia');
 for(const v of [1,3,5,10]){let o=el('option','',v+' px');o.value=String(v);stepSelect.append(o);}stepSelect.value='3';stepLabel.append(stepSelect);
 const arrowButtons=[];for(const [symbol,dx,dy,cls,label] of [['↑',0,-1,'up','Przesuń w górę'],['←',-1,0,'left','Przesuń w lewo'],['↓',0,1,'down','Przesuń w dół'],['→',1,0,'right','Przesuń w prawo']]){const b=button(symbol,()=>nudge(dx,dy),'dz-arrow '+cls);b.setAttribute('aria-label',label);b.title=label;arrowButtons.push(b);arrows.append(b);}
 const resetAdjust=button('Resetuj element',()=>resetAdjustment(),'dz-quiet dz-adjust-reset');
 const adjustMeta=el('div','dz-adjust-meta');adjustMeta.append(coord,stepLabel,resetAdjust);adjustTools.append(arrows,adjustMeta);adjustPanel.append(adjustTitle,adjustRow,adjustTools);
 const stageActions=el('div','dz-stage-actions'),saveLook=button('Zapisz wygląd',()=>saveCurrentLook(),'dz-primary'),restoreLook=button('Przywróć zapisany',()=>restoreSaved(),'dz-quiet');
 saveLook.dataset.dzMutate='1';stageActions.append(saveLook,restoreLook);stageInner.append(stageWrap,lookSettings,equipped,adjustPanel,stageActions);stagePanel.append(stageBar,stageInner);
 const pane=el('div','dz-pane'),paneTitle=el('div','dz-windowbar'),paneInner=el('div','dz-pane-inner');pane.append(paneTitle,paneInner);workspace.append(stagePanel,pane);root.append(header,giftBar,tabs,message,workspace);
 const dialogs=new Set();
 let currentTab='wardrobe',category='hair',shopCategory='top',search='',state=null,inventory=new Map(),draftSlots={},draftOffsets={},tryOffsets={},adjustSlot='hair',adjustPart='group',adjustOptionsKey='',skin=C.base.colors[0],frame='retro',tryOn=null,selectedShop=null,priceMap={},busy=false,dirty=false,open=false,userId=null,epoch=0,historyEpoch=0,historyRows=[],historyBefore=null,historyMore=false,buyRequest=null,transferRequest=null,designController=null,designArea='editor',communitySelection=null,communityRequest=null;
 let giftState=null,giftLoading=false,giftError=false,giftSeq=0;
 const tabLabels=[['wardrobe','🎀','Garderoba'],['shop','🛍','Sklep'],...(window.GirlsDollzDesign?[['design','✎','Design Studio']]:[]),['styles','👗','Stylizacje'],['wallet','◉','Portfel']];
 const tabButtons=new Map();
 for(const [key,icon,label] of tabLabels){const b=button('',()=>changeTab(key));b.append(el('span','dz-tab-icon',icon+' '),el('span','',label));tabButtons.set(key,b);tabs.append(b);}
 function status(text='',kind='normal'){message.textContent=text;message.dataset.kind=kind;}
 function price(item){return Number(priceMap[item.id]??item.price);}
 function ownedVariant(v){return [...inventory.values()].find(i=>same(i,v));}
 function lookOf(slots=draftSlots){let out={};for(const [k,id] of Object.entries(slots||{})){const v=inventory.get(id);if(v)out[k]={...v};}return out;}
 function equipTo(out,slot,variant){if(slot==='dress'){delete out.top;delete out.bottom;}else if(slot==='top'||slot==='bottom')delete out.dress;if(variant)out[slot]=variant;else delete out[slot];return out;}
 function visual(){const out=lookOf();if(tryOn){const a=items.get(tryOn.item_id);if(a)equipTo(out,a.slot,tryOn);}return out;}
 function currentVisualOffsets(){const out=copy(draftOffsets);if(tryOn){const slot=items.get(tryOn.item_id)?.slot;if(slot)out[slot]=copy(tryOffsets);}return R.cleanOffsets(out,visual());}
 function forgetSlot(slot){delete draftSlots[slot];delete draftOffsets[slot];}
 function equipOwned(slot,id,offsets=null){if(slot==='dress'){forgetSlot('top');forgetSlot('bottom');}else if(slot==='top'||slot==='bottom')forgetSlot('dress');
   if(draftSlots[slot]!==id||offsets!==null)delete draftOffsets[slot];draftSlots[slot]=id;
   if(offsets&&Object.keys(offsets).length&&slot!=='background')draftOffsets[slot]=copy(offsets);
   adjustSlot=slot;adjustPart='group';
 }
 function currentAdjust(){const v=visual()[adjustSlot];if(!v||adjustSlot==='background')return null;const isPreview=tryOn&&items.get(tryOn.item_id)?.slot===adjustSlot;
   const obj=isPreview?tryOffsets:(draftOffsets[adjustSlot]||{});return {obj,isPreview,part:adjustSlot==='shoes'?adjustPart:'group'};
 }
 function syncAdjust(){
   const out=visual(),choices=catOrder.filter(slot=>slot!=='background'&&out[slot]);if(!choices.includes(adjustSlot)){adjustSlot=choices[0]||'';adjustPart='group';}
   const key=choices.map(slot=>slot+':'+out[slot].item_id).join('|')+';preview='+String(tryOn?.item_id||'');if(key!==adjustOptionsKey){adjustOptionsKey=key;adjustSelect.replaceChildren();
     for(const slot of choices){const a=items.get(out[slot].item_id),o=el('option','',itemName(out[slot])+(tryOn&&items.get(tryOn.item_id)?.slot===slot?' · przymierzany':''));o.value=slot;adjustSelect.append(o);}
     if(!choices.length){const o=el('option','','Brak założonych elementów');o.value='';adjustSelect.append(o);}}
   adjustSelect.value=adjustSlot;adjustPartSelect.hidden=adjustSlot!=='shoes';adjustPartSelect.value=adjustPart;
   const a=currentAdjust(),xy=a?.obj[a.part]||[0,0];coord.textContent='X: '+xy[0]+' · Y: '+xy[1]+(a?.isPreview?' · test':'');
   adjustSelect.disabled=!state||busy||!choices.length;adjustPartSelect.disabled=!state||busy;stepSelect.disabled=!state||busy||!a;
   for(const b of arrowButtons)b.disabled=!state||busy||!a;resetAdjust.disabled=!state||busy||!a;
 }
 function nudge(dx,dy){if(busy||!state)return;const a=currentAdjust();if(!a)return;const [x,y]=a.obj[a.part]||[0,0],n=Number(stepSelect.value)||3,limit=R.OFFSET_LIMIT;const xy=[Math.max(-limit,Math.min(limit,x+dx*n)),Math.max(-limit,Math.min(limit,y+dy*n))];
   if(xy[0]||xy[1])a.obj[a.part]=xy;else delete a.obj[a.part];
   if(!a.isPreview){if(Object.keys(a.obj).length)draftOffsets[adjustSlot]=a.obj;else delete draftOffsets[adjustSlot];markDirty();}drawStage();
 }
 function resetAdjustment(){if(!state||busy)return;const a=currentAdjust();if(!a)return;if(a.isPreview)tryOffsets={};else{delete draftOffsets[adjustSlot];markDirty();}drawStage();}
 adjustSelect.onchange=()=>{adjustSlot=adjustSelect.value;adjustPart='group';syncAdjust();};
 adjustPartSelect.onchange=()=>{adjustPart=adjustPartSelect.value;syncAdjust();};
 function markDirty(){dirty=true;saveLook.textContent='Zapisz wygląd •';}
 function drawStage(){tryBadge.hidden=!tryOn;saveLook.disabled=busy||!state||!!tryOn;restoreLook.disabled=busy||!state;skinInput.disabled=!state||busy;frameSelect.disabled=!state||busy;skinInput.value=skin;frameSelect.value=frame;stageWrap.dataset.frame=frame;
   R.render(stage,visual(),skin,{offsets:currentVisualOffsets()}).catch(e=>{if(open)status(e.message,'error');});equipped.replaceChildren();
   const v=lookOf();for(const slot of catOrder){if(!v[slot])continue;const a=items.get(v[slot].item_id);const b=button(itemName(v[slot])+' ×',()=>{if(busy)return;forgetSlot(slot);tryOn=null;tryOffsets={};markDirty();drawStage();if(currentTab==='wardrobe')renderPane();});b.title='Zdejmij: '+itemName(v[slot]);equipped.append(b);}
   syncAdjust();
 }
 function refreshHeader(){balance.textContent='◉ '+(state?coins(state.balance):'— GC');for(const [key,b] of tabButtons)b.setAttribute('aria-pressed',String(key===currentTab));paintGift();}
 function setBusy(v){busy=v;root.setAttribute('aria-busy',String(v));for(const b of root.querySelectorAll('[data-dz-mutate]')){if(v){b.dataset.dzWasDisabled=String(b.disabled);b.disabled=true;}else{b.disabled=b.dataset.dzWasDisabled==='true';delete b.dataset.dzWasDisabled;}}drawStage();paintGift();}
 function paintGift(){
   const done=giftState?.remaining===0;
   giftBar.hidden=!state;giftAction.disabled=busy||giftLoading||!state||!giftState||done;
   giftBar.dataset.claimed=String(done);
   if(giftError){giftText.textContent='Nie udało się sprawdzić prezentu.';giftAction.textContent='Sprawdź ponownie';giftAction.disabled=busy||giftLoading||!state;}
   else if(giftLoading){giftText.textContent='Ładowanie…';giftAction.textContent='Chwileczkę…';}
   else if(giftState){
     const n=giftState.claimed_count,limit=giftState.daily_limit;
     if(done){giftText.textContent=(limit===2?'Dziś odebrano '+n+'/'+limit+' prezentów: ':'Dziś odebrano ')+coins(giftState.total_amount)+'. Następny prezent jutro.';giftAction.textContent='✓ Odebrano';}
     else if(limit===2){giftText.textContent=n===0?'Podwójne gifty! Dziś możesz otworzyć dwa prezenty (0/2).':'Odebrano 1/2: '+coins(giftState.total_amount)+'. Drugi prezent czeka!';giftAction.textContent=n===0?'Otwórz prezent (1/2)':'Otwórz prezent (2/2)';}
     else{giftText.textContent='Darmowy prezent zawiera od 10 do 500 GC.';giftAction.textContent='Otwórz prezent';}
   }
   else {giftText.textContent='Sprawdzanie prezentu…';giftAction.textContent='Otwórz prezent';giftAction.disabled=true;}
 }
 function validGift(r){return !!r&&typeof r.day==='string'&&[1,2].includes(r.daily_limit)&&Number.isInteger(r.claimed_count)&&r.claimed_count>=0&&r.claimed_count<=r.daily_limit&&r.remaining===r.daily_limit-r.claimed_count&&Number.isFinite(Number(r.total_amount));}
 async function refreshGift(){
   if(!open||!state)return;const seq=++giftSeq,actor=userId,token=epoch;
   giftLoading=true;giftError=false;paintGift();
   try{const r=await rpc('dollz_daily_gift_v2',{p_claim:false});if(seq!==giftSeq||actor!==userId||token!==epoch)return;if(!validGift(r))throw Error('Nieprawidłowa odpowiedź.');giftState=r;}
   catch(e){if(seq===giftSeq&&actor===userId&&token===epoch){giftError=true;giftState=null;}}
   finally{if(seq===giftSeq&&actor===userId&&token===epoch){giftLoading=false;paintGift();}}
 }
 async function claimGift(){
   if(busy||giftLoading||!state||!open)return;
   if(giftError||!giftState){await refreshGift();return;}
   if(giftState.remaining===0)return;
   const actor=userId,token=epoch,requestedDay=giftState.day,requestedSlot=giftState.claimed_count+1;
   await mutation(async()=>{
     const r=await rpc('dollz_daily_gift_v2',{p_claim:true,p_day:requestedDay,p_slot:requestedSlot});
     if(actor!==userId||token!==epoch||!state)return;
     if(!validGift(r)||(r.new&&r.amount==null))throw Error('Nie udało się potwierdzić prezentu. Spróbuj ponownie.');
     giftState=r;state.balance=r.balance;giftError=false;
     refreshHeader();renderPane();
     if(currentTab==='wallet')await loadHistory(true);
     status(r.new?'Otrzymujesz +'+coins(r.amount)+' z codziennego prezentu.':r.day!==requestedDay?'Rozpoczął się nowy dzień. Możesz otworzyć dzisiejszy prezent.':'Ten prezent jest już odebrany.');
   });
 }
 function checkGiftDay(){if(open&&state&&!busy&&!giftLoading&&giftState&&Date.now()>=Date.parse(giftState.next_at))refreshGift();}
 if(typeof window.addEventListener==='function'){window.addEventListener('focus',checkGiftDay);setInterval(checkGiftDay,60000);}
 async function rpc(name,args){const {data,error}=await db.rpc(name,args||{});if(error)throw new Error(error.message||'Nie udało się połączyć z bazą.');return data;}
 function absorb(data,reset){state=data;priceMap=data.prices||{};inventory=new Map((data.inventory||[]).map(v=>[v.id,v]));if(reset||!dirty){draftSlots=copy(data.look?.slots||{});draftOffsets=R.cleanOffsets(data.look?.offsets,draftSlots);skin=normColor(data.look?.skin,C.base.colors[0]);frame=frameLabels[data.look?.frame]?data.look.frame:'retro';dirty=false;saveLook.textContent='Zapisz wygląd';}
   for(const [slot,id] of Object.entries(draftSlots))if(!inventory.has(id))forgetSlot(slot);refreshHeader();
 }
 async function refreshState({reset=false,render=true}={}){const owner=userId,t=epoch;const data=await rpc('dollz_state');if(owner!==userId||t!==epoch)throw new Error('Zmieniono sesję.');absorb(data,reset);if(render&&open){drawStage();renderPane();}return data;}
 async function start(){open=true;root.hidden=false;if(notice)notice.hidden=true;document.body.classList.add('girls-dollz-open');status('Ładowanie garderoby…');let current=++epoch;
   try{const {data,error}=await db.auth.getUser();if(error||!data?.user)throw new Error('Zaloguj się ponownie.');
     if(current!==epoch||!open)return;if(userId!==data.user.id){resetSession();userId=data.user.id;current=epoch;}
     await refreshState({reset:!state,render:true});if(current!==epoch||!open)return;status('');refreshGift();if(currentTab==='wallet')await loadHistory(true);
   }catch(e){if(open&&current===epoch){state=null;inventory.clear();status(e.message,'error');renderPane();refreshHeader();}}
 }
 function resetSession(){giftSeq++;giftState=null;giftLoading=false;giftError=false;designController?.leave();designController=null;designArea='editor';communitySelection=null;communityRequest=null;epoch++;historyEpoch++;state=null;inventory=new Map();draftSlots={};draftOffsets={};tryOffsets={};adjustSlot='hair';adjustPart='group';adjustOptionsKey='';skin=C.base.colors[0];frame='retro';tryOn=null;selectedShop=null;dirty=false;busy=false;historyRows=[];historyBefore=null;historyMore=false;buyRequest=null;transferRequest=null;category='hair';shopCategory='top';currentTab='wardrobe';priceMap={};paneInner.replaceChildren();equipped.replaceChildren();stage.getContext('2d').clearRect(0,0,320,580);for(const d of dialogs)d.remove();dialogs.clear();refreshHeader();}
 function stop(){giftSeq++;giftLoading=false;designController?.leave();communitySelection=null;communityRequest=null;open=false;root.hidden=true;document.body.classList.remove('girls-dollz-open');tryOn=null;tryOffsets={};selectedShop=null;historyEpoch++;}
 function changeTab(key){if(busy||!state)return;if(currentTab==='design')designController?.leave();communitySelection=null;communityRequest=null;currentTab=key;tryOn=null;tryOffsets={};selectedShop=null;search='';refreshHeader();drawStage();renderPane();status('');if(key==='wallet')loadHistory(true);}
 function restoreSaved(){if(!state||busy)return;if(currentTab==='design'){designController?.leave();communitySelection=null;communityRequest=null;currentTab='wardrobe';refreshHeader();}draftSlots=copy(state.look.slots||{});draftOffsets=R.cleanOffsets(state.look.offsets,draftSlots);skin=state.look.skin;frame=state.look.frame;tryOn=null;tryOffsets={};selectedShop=null;dirty=false;saveLook.textContent='Zapisz wygląd';drawStage();renderPane();status('Przywrócono zapisany wygląd.');}
 skinInput.oninput=()=>{if(!state||busy)return;skin=skinInput.value;markDirty();drawStage();};frameSelect.onchange=()=>{if(!state||busy)return;frame=frameSelect.value;markDirty();drawStage();};
 async function mutation(fn){if(!state||busy)return;const actor=userId,token=epoch;setBusy(true);try{await fn();}catch(e){if(actor===userId&&token===epoch)status(e.message,'error');}finally{if(actor===userId&&token===epoch)setBusy(false);}}
 async function saveCurrentLook(){if(tryOn){status('Najpierw zakończ przymierzanie.','error');return;}await mutation(async()=>{status('Zapisywanie wyglądu…');await rpc('dollz_save_look',{p_slots:copy(draftSlots),p_offsets:R.cleanOffsets(draftOffsets,draftSlots),p_skin:skin,p_frame:frame,p_visible:state.look?.visible!==false});dirty=false;await refreshState({reset:true});status('Wygląd zapisany i widoczny na profilu.');});}
 function makeCategory(active,onChoose){const group=el('div','dz-cats');for(const slot of catOrder){const b=button(catLabels[slot],()=>{if(busy)return;onChoose(slot);});b.setAttribute('aria-pressed',String(slot===active));group.append(b);}return group;}
 function thumb(v,cls=''){const c=el('canvas',cls);c.width=c.height=120;c.setAttribute('aria-hidden','true');R.thumbnail(c,v).catch(()=>{});return c;}
 function product(a,v,text,owned,active,fn){const b=button('',fn,'dz-product');b.setAttribute('aria-pressed',String(active));b.append(thumb(v),el('span','dz-name',itemName(v)),...(v.design?[el('span','dz-custom-tag',v.source_design_id?'Projekt: '+(v.design_author_name||'Dziewczyn'):'Własny projekt')]:[]),el('span','dz-tag'+(owned?' owned':''),text));return b;}
 function filterBar(countLabel,onInput){const line=el('div','dz-filter-row'),input=el('input');input.type='search';input.placeholder='Szukaj w kategorii';input.value=search;input.setAttribute('aria-label','Szukaj w kategorii');const count=el('span','dz-muted',countLabel);line.append(input,count,button('Podgląd ↑',()=>stagePanel.scrollIntoView({block:'start',behavior:'smooth'}),'dz-jump'));input.oninput=()=>{search=input.value;onInput(count);};return line;}
 function setTitle(name){paneTitle.replaceChildren(el('span','',name),el('span','','✦'));}
 function renderWardrobe(){setTitle('Garderoba');const all=[...inventory.values()].filter(v=>items.get(v.item_id)?.slot===category).sort((a,b)=>(items.get(a.item_id).order-items.get(b.item_id).order)||a.color1.localeCompare(b.color1)||a.color2.localeCompare(b.color2));
   const cards=el('div','dz-catalog');function fill(count){const list=all.filter(v=>itemName(v).toLowerCase().includes(search.toLowerCase()));if(count)count.textContent=list.length+' rzeczy';cards.replaceChildren();if(!list.length){cards.className='dz-blank';cards.textContent='Nie masz jeszcze rzeczy w tej kategorii.';return;}cards.className='dz-catalog';
     for(const v of list){const a=items.get(v.item_id),isEquipped=draftSlots[a.slot]===v.id;cards.append(product(a,v,isEquipped?'✓ Założone':'Załóż',isEquipped,isEquipped,()=>{if(busy)return;tryOn=null;tryOffsets={};if(isEquipped)forgetSlot(a.slot);else equipOwned(a.slot,v.id);markDirty();drawStage();fill(count);}));}}
   paneInner.append(makeCategory(category,s=>{category=s;search='';renderPane();}),filterBar(all.length+' rzeczy',fill),cards);fill();
 }
 function shopVariant(a){if(a.slot==='background')return R.defVariant(a.id);return selectedShop?.item_id===a.id?selectedShop:R.defVariant(a.id);}
 function selectShop(a){tryOn=shopVariant(a);selectedShop={...tryOn};tryOffsets=same(lookOf()[a.slot],tryOn)?copy(draftOffsets[a.slot]||{}):{};adjustSlot=a.slot;adjustPart='group';adjustOptionsKey='';buyRequest=null;drawStage();renderPane();paneInner.querySelector('.dz-selection')?.scrollIntoView({block:'nearest',behavior:'smooth'});status('Przymierzasz: '+a.name+'. Zmiany nie zapisują się bez zakupu.');}
 function renderShop(){setTitle('Sklep • Kolekcja');const all=C.items.filter(a=>a.slot===shopCategory).sort((a,b)=>a.order-b.order);
   const selection=el('div','dz-selection');selection.hidden=!selectedShop;let selectionThumb,buyBtn,ownedText,title,swatches=[];
   function updateSelection(){if(!selectedShop)return;const a=items.get(selectedShop.item_id),own=ownedVariant(selectedShop);ownedText.textContent=own?'Masz ten wariant':coins(price(a));buyBtn.textContent=own?'Załóż z garderoby':'Kup za '+coins(price(a));buyBtn.disabled=busy||(!own&&Number(state.balance)<price(a));R.thumbnail(selectionThumb,selectedShop).catch(()=>{});tryOn={...selectedShop};drawStage();}
   if(selectedShop){const a=items.get(selectedShop.item_id);selectionThumb=thumb(selectedShop);title=el('h3','',a.name);ownedText=el('span','dz-price');const head=el('div','dz-selection-head');head.append(selectionThumb,title,ownedText);selection.append(head);if(a.slot!=='background'){const colorRow=el('div','dz-colors');for(const [i,key] of ['color1','color2'].entries()){const l=el('label','','Kolor '+(i+1)),input=el('input');input.type='color';input.value=selectedShop[key];input.setAttribute('aria-label','Kolor '+(i+1));input.oninput=()=>{selectedShop[key]=input.value;buyRequest=null;updateSelection();};swatches.push(input);l.append(input);colorRow.append(l);}selection.append(colorRow);}
     buyBtn=button('Kup',()=>purchaseSelected(),'dz-primary');buyBtn.dataset.dzMutate='1';const actions=el('div','dz-selection-actions');const close=button('Zakończ przymierzanie',()=>{tryOn=null;tryOffsets={};selectedShop=null;buyRequest=null;drawStage();renderPane();status('');},'dz-quiet');const restore=button('Kolory oryginalne',()=>{selectedShop={...R.defVariant(a.id)};swatches.forEach((s,i)=>s.value=selectedShop[['color1','color2'][i]]);buyRequest=null;updateSelection();},'dz-quiet');actions.append(buyBtn,close);if(a.slot!=='background')actions.append(restore);selection.append(actions);updateSelection();}
   const cards=el('div','dz-catalog');function fill(count){const list=all.filter(a=>a.name.toLowerCase().includes(search.toLowerCase()));if(count)count.textContent=list.length+' produktów';cards.replaceChildren();if(!list.length){cards.className='dz-blank';cards.textContent='Nie znaleziono produktów.';return;}cards.className='dz-catalog';
     for(const a of list){const v=R.defVariant(a.id),own=!!ownedVariant(v);cards.append(product(a,v,own?'✓ Posiadasz':coins(price(a)),own,selectedShop?.item_id===a.id,()=>{if(!busy)selectShop(a);}));}}
   paneInner.append(makeCategory(shopCategory,s=>{shopCategory=s;search='';selectedShop=null;tryOn=null;tryOffsets={};drawStage();renderPane();}),selection,filterBar(all.length+' produktów',fill),cards);fill();
 }
 async function purchaseSelected(){if(!selectedShop||busy)return;const v=copy(selectedShop),a=items.get(v.item_id),own=ownedVariant(v),fitting=copy(tryOffsets);if(own){equipOwned(a.slot,own.id,fitting);selectedShop=null;tryOn=null;tryOffsets={};markDirty();drawStage();renderPane();status('Założono posiadany wariant.');return;}if(Number(state.balance)<price(a)){status('Za mało GirlsCoinów.','error');return;}
   if(!confirm('Kupić '+a.name+' za '+coins(price(a))+'?'))return;
   const fingerprint=[v.item_id,v.color1,v.color2].join('/');if(buyRequest?.fingerprint!==fingerprint)buyRequest={fingerprint,id:crypto.randomUUID()};
   await mutation(async()=>{status('Kupowanie…');await rpc('dollz_buy',{p_item:v.item_id,p_color1:v.color1,p_color2:v.color2,p_request:buyRequest.id});dirty=true;await refreshState({render:false});const bought=ownedVariant(v);if(!bought)throw new Error('Nie udało się potwierdzić zakupu. Odśwież garderobę.');equipOwned(a.slot,bought.id,fitting);selectedShop=null;tryOn=null;tryOffsets={};buyRequest=null;markDirty();drawStage();renderPane();status('Kupiono: '+a.name+'! Zapisz wygląd, aby pokazać go na profilu.');});
 }
 function renderStyles(){setTitle('Zapisane stylizacje');const form=el('form','dz-form'),label=el('label','','Nazwa stylizacji'),name=el('input');name.required=true;name.maxLength=80;name.placeholder='Np. scene outfit';label.append(name);const add=button('Zapisz obecną stylizację',()=>{},'dz-primary');add.type='submit';add.dataset.dzMutate='1';form.append(label,add,el('div','dz-muted','Stylizacje są prywatne. Zapisanie ich nie zmienia wyglądu na profilu.'));
   form.onsubmit=e=>{e.preventDefault();const title=name.value.trim();if(!title||tryOn||busy)return;if((state.styles||[]).some(s=>s.title===title)&&!confirm('Nadpisać stylizację „'+title+'”?'))return;mutation(async()=>{await rpc('dollz_save_style',{p_title:title,p_slots:copy(draftSlots),p_offsets:R.cleanOffsets(draftOffsets,draftSlots),p_skin:skin});await refreshState({render:false});renderPane();status('Stylizacja zapisana.');});};
   paneInner.append(form);const list=el('div','dz-list');for(const s of state.styles||[]){const row=el('div','dz-style-card'),c=el('canvas'),info=el('div');c.width=320;c.height=580;R.render(c,lookOf(s.slots),s.skin,{offsets:s.offsets}).catch(()=>{});info.append(el('h3','',s.title));const actions=el('div','dz-actions');const use=button('Załóż',()=>{if(busy)return;draftSlots=copy(s.slots);draftOffsets=R.cleanOffsets(s.offsets,draftSlots);skin=s.skin;tryOn=null;tryOffsets={};markDirty();drawStage();status('Stylizacja założona. Zapisz wygląd, by pokazać ją na profilu.');});
     const del=button('Usuń',()=>{if(!confirm('Usunąć zapisaną stylizację?'))return;mutation(async()=>{await rpc('dollz_delete_style',{p_id:s.id});await refreshState({render:false});renderPane();status('Stylizacja usunięta.');});},'dz-quiet');del.dataset.dzMutate='1';actions.append(use,del);info.append(actions);row.append(c,info);list.append(row);}
   if(!(state.styles||[]).length)list.append(el('div','dz-blank','Nie masz jeszcze zapisanych stylizacji.'));paneInner.append(list);
 }
 let ledgerNode=null;
 function renderHistory(){if(!ledgerNode||!ledgerNode.isConnected)return;ledgerNode.replaceChildren();if(!historyRows.length){ledgerNode.append(el('div','dz-blank','Brak transakcji do wyświetlenia.'));return;}
   for(const l of historyRows){const row=el('div','dz-ledger-row'),label=el('div');label.append(el('div','',l.description+(l.counterparty_name?' · '+l.counterparty_name:'')),el('div','dz-small',new Date(l.created_at).toLocaleString('pl-PL')));const val=el('span',Number(l.amount)>0?'gain':'',(Number(l.amount)>0?'+':'−')+coins(Math.abs(Number(l.amount))));row.append(label,val);ledgerNode.append(row);}if(historyMore)ledgerNode.append(button('Pokaż starsze',()=>loadHistory(false),'dz-quiet'));
 }
 async function loadHistory(reset){if(!state||!open||currentTab!=='wallet')return;let token=++historyEpoch,owner=userId;if(reset){historyRows=[];historyBefore=null;}try{const rows=await rpc('dollz_history',{p_before:historyBefore,p_limit:50});if(token!==historyEpoch||owner!==userId||!open||currentTab!=='wallet')return;historyRows=historyRows.concat(rows||[]);historyMore=(rows||[]).length===50;historyBefore=rows?.length?rows[rows.length-1].id:historyBefore;renderHistory();}catch(e){if(token===historyEpoch)status('Historia: '+e.message,'error');}}
 function renderWallet(){setTitle('Portfel GirlsCoins');const form=el('form','dz-form'),rlabel=el('label','','Odbiorczyni'),recipient=el('select');recipient.required=true;let opt=el('option','','Wybierz osobę');opt.value='';recipient.append(opt);for(const p of state.peers||[]){opt=el('option','',p.nickname);opt.value=p.id;recipient.append(opt);}rlabel.append(recipient);const alabel=el('label','','Kwota GirlsCoinów'),amount=el('input');amount.type='number';amount.inputMode='numeric';amount.min='1';amount.step='1';amount.max=String(Math.min(Number(state.balance),2147483647));amount.required=true;amount.placeholder='0';alabel.append(amount);const send=button('Wyślij GirlsCoiny',()=>{},'dz-primary');send.type='submit';send.dataset.dzMutate='1';form.append(el('h3','','Przelew'),rlabel,alabel,send,el('p','dz-muted','Bez prowizji. Przelewy dotyczą wyłącznie wirtualnej waluty DOLLZ.EXE.'));
   form.onsubmit=e=>{e.preventDefault();const n=Number(amount.value),peer=(state.peers||[]).find(p=>p.id===recipient.value);if(!peer||!Number.isInteger(n)||n<=0||n>Number(state.balance)||n>2147483647){status('Wybierz odbiorczynię i prawidłową kwotę.','error');return;}if(!confirm('Przesłać '+coins(n)+' do '+peer.nickname+'?'))return;const fingerprint=peer.id+'/'+n;if(transferRequest?.fingerprint!==fingerprint)transferRequest={fingerprint,id:crypto.randomUUID()};mutation(async()=>{await rpc('dollz_transfer',{p_recipient:peer.id,p_amount:n,p_request:transferRequest.id});await refreshState({render:false});transferRequest=null;renderPane();await loadHistory(true);status('Przelew wysłany.');});};
   const row=el('div','dz-filter-row');row.append(el('h3','','Historia transakcji'),button('Odśwież',()=>mutation(async()=>{await refreshState({render:false});renderPane();await loadHistory(true);status('Portfel odświeżony.');}),'dz-quiet'));
   ledgerNode=el('div','dz-ledger');paneInner.append(form,row,ledgerNode);if(historyRows.length)renderHistory();else ledgerNode.append(el('div','dz-muted','Wczytywanie historii…'));
   const rewards=el('details','dz-wallet-details'),sum=el('summary','','Jak zdobywać GirlsCoiny?'),grid=el('div','dz-reward-grid');for(const [label,n] of rewardRows)grid.append(el('span','',label),el('b','', '+'+coins(n)));rewards.append(sum,grid,el('p','dz-muted','Nagrody za aktywności są przyznawane za każdą nową czynność. Darmowy codzienny prezent można odebrać raz dziennie, a w środy i niedziele dwa razy.'));paneInner.append(rewards);
 }
 function communityItems(){return (state?.community_designs||[]).filter(v=>v.author_id!==state.viewer_id);}
 function setDesignArea(area){
   if(busy||!state||designArea===area)return;
   designController?.leave();designArea=area;communitySelection=null;communityRequest=null;tryOn=null;tryOffsets={};status('');drawStage();renderPane();
   if(area==='community')mutation(async()=>{await refreshState({render:false});renderPane();status('');});
 }
 function tryCommunity(v){
   if(busy||!v)return;
   communitySelection=v.id;communityRequest=null;tryOn={...v,design_session:'community:'+v.id};tryOffsets={};adjustSlot=items.get(v.item_id).slot;adjustPart='group';adjustOptionsKey='';drawStage();renderPane();status('Przymierzasz projekt: '+v.design.name+'.');
 }
 function communityEquipped(v,fitting){
   equipOwned(items.get(v.item_id).slot,v.id,fitting);tryOn=null;tryOffsets={};communitySelection=null;communityRequest=null;category=items.get(v.item_id).slot;markDirty();drawStage();
 }
 async function buyCommunity(v){
   if(busy||!v)return;
   const own=[...inventory.values()].find(x=>x.source_design_id===v.id),fitting=copy(tryOffsets),cost=R.designPrice(v.item_id);
   if(own){communityEquipped(own,fitting);changeTab('wardrobe');status('Założono posiadany projekt.');return;}
   if(cost==null||Number(state.balance)<cost){status('Za mało GirlsCoinów.','error');return;}
   if(!confirm('Kupić „'+v.design.name+'” za '+coins(cost)+'? Monety zostaną odjęte od Twojego portfela.'))return;
   if(communityRequest?.listing!==v.id)communityRequest={listing:v.id,id:crypto.randomUUID()};
   let ok=false;
   await mutation(async()=>{const r=await rpc('dollz_design_community_buy',{p_id:v.id,p_request:communityRequest.id});dirty=true;await refreshState({render:false});const bought=inventory.get(r.inventory_id);if(!bought)throw Error('Nie udało się potwierdzić zakupu.');communityEquipped(bought,fitting);ok=true;});
   if(ok){changeTab('wardrobe');status('Projekt kupiony i założony. Autorka nie otrzymała GC.');}
 }
 function renderCommunity(host){
   const wrap=el('div','ds-community'),top=el('div','dz-filter-row');top.append(el('h3','','Projekty dziewczyn'),button('Odśwież',()=>mutation(async()=>{await refreshState({render:false});renderPane();status('Projekty odświeżone.');}),'dz-quiet'));wrap.append(top);
   const all=communityItems(),selected=all.find(v=>v.id===communitySelection);
   if(communitySelection&&!selected){communitySelection=null;tryOn=null;tryOffsets={};drawStage();}
   if(selected){
      const selection=el('div','dz-selection ds-community-selection'),head=el('div','dz-selection-head'),text=el('div');text.append(el('h3','',selected.design.name),el('span','dz-muted','Autorka: '+selected.author_name));
      head.append(thumb(selected),text,el('b','dz-price',selected.owned?'Posiadasz':coins(R.designPrice(selected.item_id))));selection.append(head);
      const actions=el('div','dz-selection-actions'),buy=button(selected.owned?'Załóż z garderoby':'Kup projekt · '+coins(R.designPrice(selected.item_id)),()=>buyCommunity(selected),'dz-primary');buy.disabled=!selected.owned&&Number(state.balance)<R.designPrice(selected.item_id);buy.dataset.dzMutate='1';if(busy){buy.dataset.dzWasDisabled=String(buy.disabled);buy.disabled=true;}
      actions.append(buy,button('Zakończ przymierzanie',()=>{if(busy)return;communitySelection=null;tryOn=null;tryOffsets={};drawStage();renderPane();status('');},'dz-quiet'),button('Podgląd ↑',()=>stagePanel.scrollIntoView({block:'start',behavior:'smooth'}),'dz-jump'));selection.append(actions);wrap.append(selection);
   }
   const cards=el('div','dz-catalog ds-community-cards');
   if(!all.length)cards.append(el('div','dz-blank','Nie ma jeszcze wystawionych projektów.'));
   else for(const v of all){
      const b=button('',()=>tryCommunity(v),'dz-product ds-community-card');b.setAttribute('aria-pressed',String(v.id===communitySelection));b.append(thumb(v),el('span','dz-name',v.design.name),el('span','dz-custom-tag','Autorka: '+v.author_name),el('span','dz-tag'+(v.owned?' owned':''),v.owned?'✓ Posiadasz':coins(R.designPrice(v.item_id))));cards.append(b);
   }
   wrap.append(cards);
   const own=el('div','ds-my-publications');own.append(el('h3','','Moje projekty do wystawienia'));
   const ownDesigns=[...inventory.values()].filter(v=>v.design&&!v.source_design_id&&(!v.design_author_id||v.design_author_id===state.viewer_id));
   const published=new Set(state.own_published_ids||[]);
   if(!ownDesigns.length)own.append(el('div','dz-blank','Kup swój projekt w pracowni, aby móc go wystawić.'));
   for(const v of ownDesigns){
      const live=published.has(v.id),row=el('div','ds-publication-row'),info=el('div');info.append(el('strong','',v.design.name),el('span','dz-muted',live?'Wystawiony · '+coins(R.designPrice(v.item_id)):'Prywatny'));
      const b=button(live?'Wycofaj':'Wystaw',()=>mutation(async()=>{await rpc('dollz_design_publish',{p_id:v.id,p_publish:!live});await refreshState({render:false});renderPane();status(live?'Projekt wycofany. Osoby, które go kupiły, zatrzymują swoją kopię.':'Projekt wystawiony. Kupowanie go nie zwiększy Twojego salda.');}),live?'dz-quiet':'dz-primary');b.dataset.dzMutate='1';row.append(thumb(v),info,b);own.append(row);
   }
   own.append(el('p','dz-muted','Wystawienie jest darmowe. Przy zakupie GirlsCoiny znikają z portfela kupującej, a autorka nie dostaje monet.'));wrap.append(own);host.append(wrap);
 }
 function renderDesign(){
   setTitle('DESIGN STUDIO');
   const sub=el('div','ds-subnav'),host=el('div','ds-subview');for(const [key,title] of [['editor','Pracownia'],['community','Projekty dziewczyn']]){const b=button(title,()=>setDesignArea(key));b.setAttribute('aria-pressed',String(designArea===key));sub.append(b);}paneInner.append(sub,host);
   if(designArea==='community'){designController?.leave();renderCommunity(host);return;}
   if(!designController)designController=window.GirlsDollzDesign.create({
     state:()=>state,showStage:()=>stagePanel.scrollIntoView({block:'start',behavior:'smooth'}),preview(v){if(currentTab!=='design'||designArea!=='editor'||!open||!state)return;const slot=items.get(v.item_id)?.slot;if(!slot)return;if(tryOn?.design_session!==v.design_session){tryOffsets={};adjustSlot=slot;adjustPart='group';adjustOptionsKey='';}tryOn=v;drawStage();},
     async save(v){let ok=false;await mutation(async()=>{await rpc('dollz_design_save',{p_id:v.id,p_item:v.item_id,p_color1:v.color1,p_color2:v.color2,p_design:v.design});await refreshState({render:false});ok=true;status('Szkic zapisany. Saldo bez zmian.');});return ok;},
     async delete(id){let ok=false;await mutation(async()=>{await rpc('dollz_design_delete',{p_id:id});await refreshState({render:false});ok=true;status('Szkic usunięty.');});return ok;},
     async buy(id,itemId){let ok=false;const fitting=copy(tryOffsets),request=crypto.randomUUID();await mutation(async()=>{const result=await rpc('dollz_design_buy',{p_id:id,p_request:request});dirty=true;await refreshState({render:false});const bought=inventory.get(result.inventory_id);if(!bought)throw Error('Nie udało się potwierdzić zakupu projektu.');equipOwned(items.get(bought.item_id).slot,bought.id,fitting);tryOn=null;tryOffsets={};selectedShop=null;category=items.get(bought.item_id).slot;markDirty();drawStage();ok=true;});return ok;},
     afterBuy(){changeTab('wardrobe');status('Projekt kupiony i założony. Zapisz wygląd, aby pokazać go na profilu.');}
   });
   designController.mount(host);
 }
 function renderPane(){paneInner.replaceChildren();if(!state){setTitle('DOLLZ.EXE');paneInner.append(el('div','dz-blank','Nie udało się wczytać garderoby.'),button('Spróbuj ponownie',()=>start(),'dz-primary'));return;}if(currentTab==='wardrobe')renderWardrobe();else if(currentTab==='shop')renderShop();else if(currentTab==='styles')renderStyles();else if(currentTab==='design')renderDesign();else renderWallet();}
 function profileFrame(v){const f=el('div','dz-profile-frame');f.dataset.frame=frameLabels[v.frame]?v.frame:'theme';const c=el('canvas');c.width=320;c.height=580;c.setAttribute('role','img');c.setAttribute('aria-label','Aktualna stylizacja DOLLZ.EXE');f.append(el('div','dz-frame-title','✦ dollz.exe   — □'),c);return {f,c};}
 async function mountProfile(node,data,valid=()=>node.isConnected){
   if(!node||!data?.id)return;node.hidden=true;node.dataset.dollzReady='false';const display=node.querySelector('.dz-profile-host');if(!display)return;display.replaceChildren();
   try{const v=await rpc('dollz_profile',{p_owner:data.id});if(!valid()||!node.isConnected||!v||!v.visible)return;
     const b=button('',()=>{},'dz-profile-click');b.setAttribute('aria-label','Powiększ postać DOLLZ.EXE');const {f,c}=profileFrame(v);b.append(f);display.append(b);await R.render(c,v.outfit,v.skin,{offsets:v.offsets});if(!valid()||!node.isConnected)return;
     node.dataset.dollzReady='true';node.hidden=node.dataset.dollzHidden==='true';
     b.onclick=()=>{if(!valid())return;const dialog=el('dialog','dz-profile-dialog'),large=profileFrame(v),close=button('Zamknij',()=>dialog.close());dialog.setAttribute('aria-label','Podgląd DOLLZ.EXE');dialog.append(large.f,close);document.body.append(dialog);dialogs.add(dialog);dialog.addEventListener('close',()=>{dialogs.delete(dialog);dialog.remove();});R.render(large.c,v.outfit,v.skin,{offsets:v.offsets}).catch(()=>{});dialog.showModal();};
   }catch(e){if(valid())console.warn('DOLLZ.EXE – profil:',e.message);}
 }
 window.GirlsDollz={mountProfile};
 const launch=document.querySelector('#dz-launch');
 if(launch){
   launch.hidden=false;
   launch.addEventListener('click',()=>{
     menu.click();
     if(!root.hidden){root.tabIndex=-1;root.focus({preventScroll:true});root.scrollIntoView({block:'start'});}
   });
 }
 menu.addEventListener('click',()=>{if(!open)start();else if(!busy)start();});
 document.querySelectorAll('nav button').forEach(b=>{if(b!==menu)b.addEventListener('click',stop);});
 db.auth.onAuthStateChange((_event,session)=>{const id=session?.user?.id||null;if(!id||userId&&userId!==id){resetSession();userId=null;stop();}});
})();
