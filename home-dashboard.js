(() => {
  'use strict';
  const db=window.girlsDb, home=document.getElementById('home'), nav=document.querySelector('nav');
  const sub=document.querySelector('#subpage .panel-content'), notice=sub?.querySelector('.notice');
  if(!db||!home||!nav||!sub)return;
  const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>Array.from(r.querySelectorAll(s));
  const el=(tag,cls,text)=>{const x=document.createElement(tag);if(cls)x.className=cls;if(text!=null)x.textContent=text;return x;};
  const btn=(label,fn)=>{const x=el('button','girls-dash-btn',label);x.type='button';x.onclick=fn;return x;};
  const status=(text='')=>{const x=el('div','girls-dash-muted',text);x.setAttribute('role','status');return x;};
  const go=page=>{const x=$$('nav button').find(b=>b.dataset.page===page);if(x)x.click();};
  const dateKey=(date=new Date())=>new Intl.DateTimeFormat('sv-SE',{timeZone:'Europe/Warsaw',year:'numeric',month:'2-digit',day:'2-digit'}).format(date);
  const defs=[['countdown','Odliczanie'],['members','Nasze profile'],['posts','Najnowsze wpisy'],['daily','Codzienne zdjęcie i streak'],['notes','Notatki'],['calendar','Mini kalendarz'],['shortcuts','Skróty'],['activity','Ostatnia aktywność'],['bingo','Postęp bingo'],['quote','Cytat dnia'],['film','Co oglądamy?'],['gallery','Galeria dekoracyjna']];
  const keys=defs.map(d=>d[0]), labels=Object.fromEntries(defs);
  const available=$$('nav button').map(b=>b.dataset.page).filter(p=>!['home','Szukaj','Ustawienia wyglądu','Ustawienia powiadomień','Kapsuła czasu'].includes(p));
  const defaults=()=>({order:[...keys],hidden:[],shortcuts:['Wiadomości','Tablica','Kalendarz','Codzienne zdjęcie'],collapsed:[]});
  function normalize(value){const d=defaults(), v=value&&typeof value==='object'?value:{};const valid=(arr,list)=>Array.isArray(arr)?[...new Set(arr.filter(x=>list.includes(x)))]:[];
    d.order=[...valid(v.order,keys),...keys.filter(k=>!valid(v.order,keys).includes(k))];d.hidden=valid(v.hidden,keys);d.collapsed=valid(v.collapsed,['my','plans','fun','memories','settings']);if(Array.isArray(v.shortcuts))d.shortcuts=valid(v.shortcuts,available).slice(0,8);return d;}
  let user=null, epoch=0, settings=defaults(), people=[], notes=[], films=[], gallerySignature='', galleryUrls=[], editingGallery=false, swapFirst=null, refreshing=false, lastRefresh=0, settingsReady=false;
  const panels=new Map();
  $$('#home>[data-home-widget]').forEach(x=>panels.set(x.dataset.homeWidget,x));
  const countdown=$('#cal-countdown-home');if(countdown){countdown.dataset.homeWidget='countdown';panels.set('countdown',countdown);}
  function panel(key,title,small=false){const p=el('div','panel'+(small?' girls-home-small':''));p.dataset.homeWidget=key;p.append(el('div','panel-title',title));const body=el('div','panel-content');p.append(body);home.append(p);panels.set(key,p);return body;}
  const notesHome=panel('notes','📝 NOTATKI'), mini=panel('calendar','📅 KALENDARZ',true), shortcuts=panel('shortcuts','⚡ SKRÓTY',true), activity=panel('activity','♡ OSTATNIA AKTYWNOŚĆ',true), bingo=panel('bingo','🎱 POSTĘP BINGO',true), quote=panel('quote','💭 CYTAT DNIA',true), film=panel('film','🎬 CO OGLĄDAMY?',true);
  const streak=el('div','girls-streak');panels.get('daily')?.append(streak);
  const notesPage=el('section','girls-notes-page');notesPage.hidden=true;sub.append(notesPage);
  const layoutSettings=el('section','girls-dash-settings panel');layoutSettings.hidden=true;sub.append(layoutSettings);
  const divSettings=el('div','panel-content');layoutSettings.append(el('div','panel-title','UKŁAD STRONY GŁÓWNEJ'),divSettings);
  function paintMenu(){for(const g of $$('.girls-menu-group',nav)){const closed=settings.collapsed.includes(g.dataset.menuGroup);$('.girls-menu-items',g).hidden=closed;$('.girls-menu-toggle',g).setAttribute('aria-expanded',String(!closed));const count=$$('button[data-girls-unread]',g).reduce((a,b)=>a+(Number(b.dataset.girlsUnread)||0),0), badge=$('.girls-menu-count',g);badge.hidden=!closed||!count;badge.textContent=String(count);}}
  const settingsQueue={pending:null,running:false};
  async function persist(){if(!user||!settingsReady){settingMessage.textContent='Ustawienia jeszcze się wczytują. Spróbuj ponownie.';return;}settingsQueue.pending={id:user,epoch,layout:JSON.parse(JSON.stringify(settings))};if(settingsQueue.running)return;settingsQueue.running=true;
    try{while(settingsQueue.pending){const p=settingsQueue.pending;settingsQueue.pending=null;if(p.id!==user||p.epoch!==epoch)continue;const {error}=await db.from('girls_home_settings').upsert({owner_id:p.id,layout:p.layout});if(error&&p.id===user){settingMessage.textContent='Nie zapisano ustawień na serwerze. Spróbuj ponownie.';}else if(p.id===user)settingMessage.textContent='Zapisano ♡';}}finally{settingsQueue.running=false;}}
  for(const g of $$('.girls-menu-group',nav)){const toggle=$('.girls-menu-toggle',g);const act=()=>{const id=g.dataset.menuGroup;settings.collapsed=settings.collapsed.includes(id)?settings.collapsed.filter(x=>x!==id):[...settings.collapsed,id];paintMenu();persist();};toggle.onclick=act;toggle.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();act();}};}
  new MutationObserver(paintMenu).observe(nav,{subtree:true,attributes:true,attributeFilter:['data-girls-unread']});
  function renderShortcuts(){shortcuts.replaceChildren();const a=el('div','girls-dash-actions');for(const p of settings.shortcuts)a.append(btn($$('nav button').find(b=>b.dataset.page===p)?.textContent.trim()||p,()=>go(p)));if(!a.children.length)a.append(el('p','girls-dash-muted','Wybierz skróty w ustawieniach wyglądu.'));shortcuts.append(a);}
  function apply(){for(const k of settings.order){const p=panels.get(k);if(p){p.dataset.dashboardHidden=String(settings.hidden.includes(k));home.append(p);}}paintMenu();renderShortcuts();}
  const settingMessage=status();
  const customize=btn('⚙ Personalizuj stronę główną',()=>{go('Ustawienia wyglądu');setTimeout(()=>layoutSettings.scrollIntoView({block:'start'}),150);});customize.style.marginTop='8px';$('.welcome',panels.get('welcome'))?.append(customize);
  function renderSettings(){divSettings.replaceChildren(el('p','girls-dash-muted','Każda z Was ustawia własną stronę główną. Zmiany zapisują się automatycznie.'));
    settings.order.forEach((k,i)=>{const row=el('div','girls-setting-row'), label=el('label'), check=el('input');check.type='checkbox';check.checked=!settings.hidden.includes(k);check.onchange=()=>{settings.hidden=check.checked?settings.hidden.filter(x=>x!==k):[...settings.hidden,k];apply();persist();};label.append(check,document.createTextNode(' '+labels[k]));const move=dir=>{const j=i+dir;if(j<0||j>=settings.order.length)return;[settings.order[i],settings.order[j]]=[settings.order[j],settings.order[i]];apply();renderSettings();persist();};const up=btn('↑',()=>move(-1)),down=btn('↓',()=>move(1));up.disabled=i===0;down.disabled=i===settings.order.length-1;up.setAttribute('aria-label','Przenieś '+labels[k]+' wyżej');down.setAttribute('aria-label','Przenieś '+labels[k]+' niżej');row.append(label,up,down);divSettings.append(row);});
    const fs=el('fieldset');fs.append(el('legend',null,'Skróty (maks. 8)'));const options=el('div','girls-shortcut-options');for(const p of available){const lab=el('label'), c=el('input');c.type='checkbox';c.checked=settings.shortcuts.includes(p);c.onchange=()=>{if(c.checked&&settings.shortcuts.length>=8){c.checked=false;return;}settings.shortcuts=c.checked?[...settings.shortcuts,p]:settings.shortcuts.filter(x=>x!==p);renderShortcuts();persist();};lab.append(c,document.createTextNode(' '+p));options.append(lab);}fs.append(options);divSettings.append(fs,btn('Przywróć domyślny układ',()=>{settings=defaults();apply();renderSettings();persist();}),settingMessage);}
  // Notes are shared and have one editable square per member.
  function renderNotes(){for(const root of [notesHome,notesPage]){const grid=el('div','girls-note-grid');for(const slot of ['monika','ola','magda']){const person=people.find(p=>p.home_slot===slot);const n=notes.find(x=>x.owner_id===person?.id),card=el('div','girls-note-card');card.append(el('div','girls-note-name',person?.nickname||slot),el('div','girls-note-body',n?.body||'—'));if(person?.id===user){card.append(btn('Edytuj',()=>editNote(n?.body||'')));}grid.append(card);}root.replaceChildren(grid);}}
  function dialog(title){const d=el('dialog','girls-dash-dialog');d.append(el('h3',null,title));document.body.append(d);d.addEventListener('close',()=>d.remove(),{once:true});return d;}
  function editNote(value){const owner=user,version=epoch,d=dialog('Twoja notatka'),area=el('textarea');area.value=value;area.maxLength=1000;area.placeholder='Wpisz ważną notatkę…';const msg=status(),actions=el('div','girls-dash-actions');const save=btn('Zapisz',async()=>{if(owner!==user||version!==epoch)return;save.disabled=true;const {data,error}=await db.from('girls_home_notes').upsert({owner_id:owner,body:area.value}).select('owner_id,body,updated_at').single();if(owner!==user||version!==epoch){d.close();return;}if(error){msg.textContent='Błąd zapisu: '+error.message;save.disabled=false;return;}notes=notes.filter(x=>x.owner_id!==owner);notes.push(data);renderNotes();d.close();});actions.append(save,btn('Anuluj',()=>d.close()));d.append(area,msg,actions);d.showModal();area.focus();}
  async function fetchNotes(v){const [p,n]=await Promise.all([db.from('profiles').select('id,nickname,home_slot'),db.from('girls_home_notes').select('owner_id,body,updated_at')]);if(v!==epoch)return;if(!p.error)people=p.data||[];if(!n.error)notes=n.data||[];renderNotes();}
  async function getStreak(v){const {data,error}=await db.rpc('girls_home_photo_streak');if(v===epoch)streak.textContent=error?'':'🔥 '+Number(data||0)+' '+(Number(data)===1?'wspólny dzień z rzędu':Number(data)%10>=2&&Number(data)%10<=4&&!(Number(data)%100>=12&&Number(data)%100<=14)?'wspólne dni z rzędu':'wspólnych dni z rzędu');}
  async function getBingo(v){const {data,error}=await db.from('bingo_board').select('done');if(v!==epoch)return;bingo.replaceChildren();if(error){bingo.append(status('Nie udało się wczytać bingo.'));return;}const total=25,done=(data||[]).filter(x=>x.done).length;const p=el('div','girls-dash-progress');const fill=el('span');fill.style.width=Math.min(100,done/total*100)+'%';p.append(fill);bingo.append(el('div','girls-dash-large',done+' / '+total),p);const a=el('div','girls-dash-actions');a.append(btn('Otwórz bingo',()=>go('Bingo roku')));bingo.append(a);}
  async function getQuote(v){const {data,error}=await db.rpc('girls_home_daily_quote');if(v!==epoch)return;quote.replaceChildren();if(error||!data?.content){quote.append(status(error?'Nie udało się wylosować cytatu.':'Nie ma jeszcze cytatów.'));return;}quote.append(el('p','girls-dash-quote','„'+data.content+'”'),el('div','girls-dash-muted',data.speaker||''));}
  let filmId=null;
  function showFilm(next=false){film.replaceChildren();const selection=films.filter(f=>!next||f.id!==filmId);const chosen=!next&&films.find(f=>f.id===filmId)||selection[Math.floor(Math.random()*selection.length)]||films[0];if(chosen){filmId=chosen.id;film.append(el('div','girls-dash-muted',chosen.item_type==='serial'?'Serial':'Film'),el('strong',null,chosen.title),el('div','girls-dash-muted',chosen.platform||''));}else film.append(status('Wszystko obejrzane albo pusta watchlista.'));const a=el('div','girls-dash-actions');const roll=btn('Losuj ponownie',()=>showFilm(true));roll.disabled=films.length<2;a.append(roll,btn('Watchlist',()=>go('Watchlist')));film.append(a);}
  async function getFilms(v){const {data,error}=await db.from('watchlist_items').select('id,title,item_type,platform,watched').eq('watched',false);if(v!==epoch)return;if(error){film.replaceChildren(status('Nie udało się wczytać watchlisty.'));return;}films=data||[];showFilm();}
  async function getCalendar(v){const today=dateKey(),[y,m]=today.split('-').map(Number),first=y+'-'+String(m).padStart(2,'0')+'-01',days=new Date(Date.UTC(y,m,0)).getUTCDate(),last=y+'-'+String(m).padStart(2,'0')+'-'+String(days).padStart(2,'0');const {data,error}=await db.from('calendar_events').select('event_date,title').gte('event_date',first).lte('event_date',last);if(v!==epoch)return;
    const g=el('div','girls-calendar-mini');for(const s of ['Pn','Wt','Śr','Cz','Pt','So','Nd'])g.append(el('span','girls-dash-muted',s));for(let i=0;i<(new Date(Date.UTC(y,m-1,1)).getUTCDay()+6)%7;i++)g.append(el('span'));
    for(let i=1;i<=days;i++){const day=first.slice(0,8)+String(i).padStart(2,'0'), events=(data||[]).filter(x=>x.event_date===day);const c=btn(String(i),()=>document.dispatchEvent(new CustomEvent('girls-open-calendar-day',{detail:day})));c.classList.add('girls-cal-cell');if(day===today)c.classList.add('today');if(events.length)c.classList.add('has-event');c.title=events.map(x=>x.title).join(', ')||day;g.append(c);}mini.replaceChildren(el('strong',null,new Intl.DateTimeFormat('pl-PL',{month:'long',year:'numeric',timeZone:'UTC'}).format(new Date(Date.UTC(y,m-1,1)))),g);if(error)mini.append(status('Nie udało się pobrać wydarzeń.')); }
  const sources=[['posts','Tablica','Nowy wpis'],['post_comments','Tablica','Komentarz'],['post_likes','Tablica','Reakcja'],['hateclub_posts','Hateclub','Nowy wpis'],['hateclub_comments','Hateclub','Komentarz'],['hateclub_reactions','Hateclub','Reakcja'],['calendar_events','Kalendarz','Wydarzenie'],['meeting_ideas','Spotkania','Pomysł na spotkanie'],['sidequests','Sidequesty','Sidequest'],['gallery_photos','Galeria','Zdjęcie'],['gallery_albums','Galeria','Album'],['quotes','Cytaty','Cytat'],['watchlist_items','Watchlist','Nowa pozycja'],['wishlist_items','Wishlist','Nowa pozycja'],['arcade_games','Arcade','Nowa gra'],['decision_wheels','Koło fortuny','Nowe koło'],['girls_home_notes','Notatki','Zmieniona notatka','updated_at'],['daily_photos','Codzienne zdjęcie','Codzienne zdjęcie','photo_day','published']];
  async function getActivity(v){const all=await Promise.all(sources.map(async([table,page,label,col='created_at',published])=>{let q=db.from(table).select(col).order(col,{ascending:false}).limit(4);if(published)q=q.eq('state',published);const {data,error}=await q;return error?[]:(data||[]).filter(r=>r[col]).map(r=>({page,label,date:r[col]}));}));if(v!==epoch)return;activity.replaceChildren();const entries=all.flat().sort((a,b)=>Date.parse(b.date)-Date.parse(a.date)).slice(0,7);for(const r of entries){const line=el('div','girls-activity-line');const l=el('div');l.append(el('div',null,r.label+' · '+r.page),el('div','girls-dash-muted',new Intl.DateTimeFormat('pl-PL',{dateStyle:'short',timeZone:'Europe/Warsaw'}).format(new Date(r.date))));line.append(l,btn('›',()=>go(r.page)));activity.append(line);}if(!entries.length)activity.append(status('Brak ostatnich aktywności.'));}
  // Existing decorative images remain intact. Private uploads replace slots, not original files.
  const gallery=panels.get('gallery'), photos=$('.photos',gallery), tiles=$$('.photo',photos);
  const controls=el('div','girls-gallery-controls'), gmsg=status(), edit=btn('Edytuj galerię',()=>{editingGallery=!editingGallery;swapFirst=null;paintGalleryEdit();});controls.append(edit,gmsg);gallery.append(controls);
  const inp=el('input');inp.type='file';inp.accept='image/*';inp.hidden=true;controls.append(inp);let replacePosition=0;
  function paintGalleryEdit(){photos.classList.toggle('girls-gallery-edit',editingGallery);edit.textContent=editingGallery?'Zakończ edycję':'Edytuj galerię';tiles.forEach((tile,i)=>{tile.classList.toggle('girls-swap-first',swapFirst===i+1);$('.girls-gallery-slot-controls',tile)?.remove();if(!editingGallery)return;const a=el('div','girls-gallery-slot-controls');a.append(btn('Podmień',()=>{replacePosition=i+1;inp.click();}),btn(swapFirst===i+1?'Anuluj':'⇄',()=>swap(i+1)));tile.append(a);});}
  async function swap(pos){if(!user)return;if(swapFirst===null){swapFirst=pos;gmsg.textContent='Wybierz drugi kafelek, aby zamienić zdjęcia.';paintGalleryEdit();return;}if(swapFirst===pos){swapFirst=null;gmsg.textContent='';paintGalleryEdit();return;}const first=swapFirst;swapFirst=null;paintGalleryEdit();const v=epoch,{error}=await db.rpc('girls_home_gallery_swap',{a:first,b:pos});if(v!==epoch)return;gmsg.textContent=error?'Nie udało się zamienić zdjęć.':'Zamieniono zdjęcia ♡';await getGallery(v);}
  async function getGallery(v){const {data,error}=await db.from('girls_home_gallery_slots').select('position,bucket_id,object_path').order('position');if(v!==epoch||error||data?.length!==9)return;const sig=JSON.stringify(data);if(sig===gallerySignature)return;
    const result=await Promise.all(data.map(async r=>{const {data:blob,error}=await db.storage.from(r.bucket_id).download(r.object_path);return {r,url:!error&&blob?URL.createObjectURL(blob):null};}));if(v!==epoch){result.forEach(r=>r.url&&URL.revokeObjectURL(r.url));return;}if(result.some(r=>!r.url)){result.forEach(r=>r.url&&URL.revokeObjectURL(r.url));gmsg.textContent='Nie udało się wczytać części galerii. Spróbuj ponownie.';return;}galleryUrls.forEach(x=>URL.revokeObjectURL(x));galleryUrls=result.map(r=>r.url);result.forEach(({r,url})=>{const img=$('img',tiles[r.position-1]);img.removeAttribute('data-home-image');img.src=url;});gallerySignature=sig;}
  inp.onchange=async()=>{const file=inp.files?.[0],pos=replacePosition,owner=user,v=epoch;inp.value='';if(!file||!owner)return;gmsg.textContent='Przygotowywanie zdjęcia…';try{if(!window.girlsHomeImageDecode)throw Error('Brakuje nowego modułu zdjęć.');const base=await window.girlsHomeImageDecode(file,async(img,w,h)=>{const c=el('canvas'),s=Math.min(1,1800/Math.max(w,h));c.width=Math.max(1,Math.round(w*s));c.height=Math.max(1,Math.round(h*s));c.getContext('2d').drawImage(img,0,0,c.width,c.height);return c;});if(v!==epoch)return;gmsg.textContent='';crop(base,pos,owner,v);}catch(e){if(v===epoch)gmsg.textContent='Błąd: '+e.message;}};
  function crop(base,pos,owner,v){const d=dialog('Kadrowanie zdjęcia'),c=el('canvas');c.width=c.height=800;const controls=el('div'),ranges=[['Zoom',100,300,100],['Poziomo',0,100,50],['Pionowo',0,100,50]].map(([label,min,max,val])=>{const l=el('label',null,label),r=el('input');r.type='range';r.min=min;r.max=max;r.value=val;l.append(r);controls.append(l);return r;});function draw(){const side=Math.min(base.width,base.height)/(Number(ranges[0].value)/100),x=(base.width-side)*Number(ranges[1].value)/100,y=(base.height-side)*Number(ranges[2].value)/100,ctx=c.getContext('2d');ctx.fillStyle='#fff';ctx.fillRect(0,0,800,800);ctx.drawImage(base,x,y,side,side,0,0,800,800);}ranges.forEach(r=>r.oninput=draw);draw();const msg=status(),a=el('div','girls-dash-actions'),save=btn('Zapisz zdjęcie',async()=>{if(v!==epoch||owner!==user)return;save.disabled=true;try{const blob=await new Promise(resolve=>c.toBlob(resolve,'image/jpeg',.85));if(!blob)throw Error('Nie udało się przygotować obrazu.');const path=owner+'/'+crypto.randomUUID()+'.jpg';const up=await db.storage.from('girls-home-gallery').upload(path,blob,{contentType:'image/jpeg',upsert:false});if(up.error)throw up.error;if(v!==epoch)return;const r=await db.rpc('girls_home_gallery_replace',{slot:pos,new_path:path});if(r.error)throw r.error;d.close();gmsg.textContent='Zapisano zdjęcie ♡';await getGallery(v);}catch(e){msg.textContent=e.message||'Nie udało się zapisać.';save.disabled=false;}});a.append(save,btn('Anuluj',()=>d.close()));d.append(c,controls,msg,a);d.showModal();d.addEventListener('close',()=>{base.width=base.height=1;c.width=c.height=1;},{once:true});}
  async function refresh(force=false){if(!user||refreshing||(!force&&Date.now()-lastRefresh<15000))return;refreshing=true;const v=epoch;lastRefresh=Date.now();try{await Promise.allSettled([fetchNotes(v),getStreak(v),getBingo(v),getQuote(v),getFilms(v),getCalendar(v),getActivity(v),getGallery(v)]);}finally{if(v===epoch)refreshing=false;}}
  for(const b of $$('nav button'))b.addEventListener('click',()=>{const p=b.dataset.page;notesPage.hidden=p!=='Notatki';layoutSettings.hidden=p!=='Ustawienia wyglądu';if(p==='Notatki'){notice.hidden=true;renderNotes();refresh(true);}if(p==='Ustawienia wyglądu')renderSettings();if(p==='home')refresh(true);});
  let streakTimer;new MutationObserver(()=>{clearTimeout(streakTimer);streakTimer=setTimeout(()=>{if(user)getStreak(epoch);},350);}).observe($('#daily-photos-home'),{childList:true,subtree:true});
  async function session(id){if(id===user)return;epoch++;user=id;settingsReady=false;refreshing=false;settingsQueue.pending=null;settings=defaults();people=[];notes=[];films=[];filmId=null;gallerySignature='';galleryUrls.forEach(u=>URL.revokeObjectURL(u));galleryUrls=[];tiles.forEach((tile,i)=>{const img=$('img',tile);img.removeAttribute('src');img.setAttribute('data-home-image','galeria'+(i+1)+'.jpg');});editingGallery=false;swapFirst=null;paintGalleryEdit();$$('.girls-dash-dialog').forEach(d=>d.close());[mini,activity,bingo,quote,film].forEach(x=>x.replaceChildren(status('Wczytywanie…')));streak.textContent='';renderNotes();apply();if(!id)return;const v=epoch;const {data,error}=await db.from('girls_home_settings').select('layout').eq('owner_id',id).maybeSingle();if(v!==epoch)return;if(!error){settings=normalize(data?.layout);settingsReady=true;settingMessage.textContent='';}else settingMessage.textContent='Nie udało się pobrać ustawień. Odśwież stronę przed zmianami.';apply();renderSettings();lastRefresh=0;refresh(true);}
  db.auth.onAuthStateChange((_event,s)=>setTimeout(()=>session(s?.user?.id||null),0));
  db.auth.getSession().then(({data})=>session(data.session?.user?.id||null));
  setInterval(()=>{if(user&&(!home.hidden||!notesPage.hidden))refresh();},60000);
  document.addEventListener('visibilitychange',()=>{if(!document.hidden&&user)refresh(true);});
  // Masonry-like layout: pair small widgets with the shortest column.
  // Never move a widget across a full-width panel or change its saved order.
  const desktopLayout=window.matchMedia('(min-width: 651px)');
  let layoutFrame=0;
  function requestHomeLayout(){
    if(!layoutFrame)layoutFrame=requestAnimationFrame(()=>{
      layoutFrame=0;layoutHome();
    });
  }
  function layoutHome(){
    const children=Array.from(home.children).filter(p=>p.hasAttribute('data-home-widget'));
    if(!desktopLayout.matches || !('ResizeObserver' in window)){
      home.classList.remove('girls-home-masonry');
      for(const p of children){
        p.style.removeProperty('grid-row');
        p.style.removeProperty('grid-column');
      }
      return;
    }
    if(home.hidden || !home.getClientRects().length)return;
    home.classList.add('girls-home-masonry');
    const visible=children.filter(p=>!p.hidden&&p.dataset.dashboardHidden!=='true'&&getComputedStyle(p).display!=='none');
    // Establish the correct width before measuring (column assignments from
    // earlier layouts remain valid until the new placement is calculated).
    for(const p of visible){
      if(!p.style.gridColumn)p.style.gridColumn=p.classList.contains('girls-home-small')?'1 / 2':'1 / 3';
    }
    const heights=visible.map(p=>Math.max(1,Math.ceil(p.getBoundingClientRect().height))+15);
    const ends=[1,1];
    visible.forEach((p,i)=>{
      const small=p.classList.contains('girls-home-small');
      const col=ends[0]<=ends[1]?0:1;
      const start=small?ends[col]:Math.max(...ends);
      const span=heights[i];
      const row=start+' / span '+span;
      const column=small?(col+1)+' / '+(col+2):'1 / 3';
      if(p.style.gridRow!==row)p.style.gridRow=row;
      if(p.style.gridColumn!==column)p.style.gridColumn=column;
      if(small)ends[col]=start+span;
      else ends[0]=ends[1]=start+span;
    });
  }
  if('ResizeObserver' in window){
    const resizeHome=new ResizeObserver(requestHomeLayout);
    resizeHome.observe(home);
    for(const p of panels.values())resizeHome.observe(p);
    new MutationObserver(requestHomeLayout).observe(home,{
      childList:true,subtree:true,attributes:true,
      attributeFilter:['hidden','data-dashboard-hidden']
    });
    if(desktopLayout.addEventListener)desktopLayout.addEventListener('change',requestHomeLayout);
    else desktopLayout.addListener(requestHomeLayout);
    window.addEventListener('resize',requestHomeLayout);
    document.fonts?.ready.then(requestHomeLayout);
  }
  apply();renderNotes();requestHomeLayout();
})();
