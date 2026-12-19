(() => {
    'use strict';
    const menu = document.querySelector('nav button[data-page="Koło fortuny"]');
    const content = document.querySelector('#subpage .panel-content');
    const notice = content?.querySelector('.notice');
    const db = window.girlsDb;
    if (!menu || !content || !db) return;

    const root = document.createElement('section');
    root.id = 'girls-wheel';
    root.hidden = true;
    content.append(root);
    const style = document.createElement('style');
    style.textContent = `
        #girls-wheel { min-width:0; color:#632344; }
        #girls-wheel [hidden] { display:none !important; }
        #girls-wheel h2 { font-size:16px; color:#a51b69; margin:0 0 12px; }
        #girls-wheel label { color:#8d205d; font-weight:bold; }
        #girls-wheel .wheel-layout { display:grid; grid-template-columns:minmax(0,1.15fr) minmax(0,1fr); gap:16px; align-items:start; }
        #girls-wheel .wheel-play, #girls-wheel .wheel-editor { min-width:0; border:1px solid #d78ab6; background:#fff5fa; padding:14px; }
        #girls-wheel .wheel-play { text-align:center; }
        #girls-wheel .wheel-stage { width:100%; max-width:440px; aspect-ratio:1; position:relative; margin:12px auto 16px; }
        #girls-wheel .wheel-disc { width:100%; height:100%; border-radius:50%; display:block; box-shadow:0 4px 0 #e7b6d2, 0 0 0 1px #b72b78; }
        #girls-wheel .wheel-pointer { position:absolute; z-index:1; top:-11px; left:50%; transform:translateX(-50%); width:0; height:0; border-left:13px solid transparent; border-right:13px solid transparent; border-top:26px solid #9a175f; filter:drop-shadow(0 2px 1px #fff); pointer-events:none; }
        #girls-wheel .wheel-result { color:#a91f6b; font-weight:bold; font-size:18px; min-height:44px; display:grid; place-items:center; overflow-wrap:anywhere; background:#fff; border:1px solid #e4aac9; padding:10px; margin-top:12px; }
        #girls-wheel .wheel-result:empty { display:none; }
        #girls-wheel .wheel-fields { display:grid; gap:8px; }
        #girls-wheel input:not([type="checkbox"]), #girls-wheel textarea { width:100%; box-sizing:border-box; min-width:0; border:1px solid #d78ab6; background:white; padding:9px; color:#632344; font:inherit; }
        #girls-wheel textarea { min-height:170px; resize:vertical; line-height:1.55; }
        #girls-wheel input[type="checkbox"] { accent-color:#c52380; width:17px; height:17px; margin:0; flex-shrink:0; }
        #girls-wheel .wheel-checkbox { display:flex; align-items:center; gap:7px; text-align:left; font-size:12px; font-weight:normal; margin:12px 0 4px; }
        #girls-wheel button { border:1px solid #c52380; background:#c52380; color:white; padding:9px 12px; font:inherit; font-weight:bold; cursor:pointer; }
        #girls-wheel button.wheel-secondary { color:#b52477; background:#fff; }
        #girls-wheel button:hover:not(:disabled) { filter:brightness(.95); }
        #girls-wheel button:disabled { opacity:.5; cursor:default; }
        #girls-wheel .wheel-spin { width:100%; font-size:15px; }
        #girls-wheel .wheel-actions { display:flex; flex-wrap:wrap; gap:7px; margin-top:10px; align-items:center; }
        #girls-wheel .wheel-note { color:#876578; font-size:11px; line-height:1.5; margin:0; overflow-wrap:anywhere; }
        #girls-wheel .wheel-library { margin-top:20px; border:1px solid #d78ab6; }
        #girls-wheel .wheel-library-heading { display:flex; flex-wrap:wrap; justify-content:space-between; align-items:center; gap:8px; padding:9px 12px; background:linear-gradient(#ed80bd,#c82b84); color:white; }
        #girls-wheel .wheel-library-heading h2 { color:white; margin:0; font-size:13px; }
        #girls-wheel .wheel-library-body { padding:12px; display:grid; gap:9px; grid-template-columns:repeat(2,minmax(0,1fr)); }
        #girls-wheel .wheel-card { background:#fff5fa; border:1px solid #e0a1c3; padding:12px; min-width:0; overflow-wrap:anywhere; }
        #girls-wheel .wheel-card.is-selected { border:2px solid #c52380; padding:11px; }
        #girls-wheel .wheel-card-title { margin:0 0 5px; font-weight:bold; color:#a51b69; }
        #girls-wheel .wheel-library-body > .wheel-note { grid-column:1 / -1; }
        #girls-wheel .wheel-status { color:#a51b69; overflow-wrap:anywhere; margin:8px 0 0; line-height:1.5; }
        #girls-wheel .wheel-status:empty { display:none; }
        @media (max-width:900px) { #girls-wheel .wheel-layout { grid-template-columns:minmax(0,1fr); } #girls-wheel .wheel-stage { max-width:350px; } }
        @media (max-width:480px) { #girls-wheel .wheel-library-body { grid-template-columns:1fr; } #girls-wheel .wheel-play,#girls-wheel .wheel-editor { padding:10px; } }
    `;
    document.head.append(style);

    const el = (tag, cls, text) => {
        const node = document.createElement(tag);
        if (cls) node.className = cls;
        if (text !== undefined) node.textContent = text;
        return node;
    };
    const btn = (label, secondary = false) => {
        const node = el('button', secondary ? 'wheel-secondary' : '', label);
        node.type = 'button';
        return node;
    };
    const colors = ['#f69ac9','#bfc4ff','#ffe093','#b5e5dd','#f8c5e1','#d6b2f6','#b5dbff','#ffb8a8'];
    const defaults = ['Obejrzeć film','Zagrać w grę','Pójść na spacer'];
    let epoch = 0, sessionOwner = null, stop = null;

    function randomIndex(n) {
        const limit = 0x100000000 - (0x100000000 % n);
        const value = new Uint32Array(1);
        do { crypto.getRandomValues(value); } while (value[0] >= limit);
        return value[0] % n;
    }

    function hide() {
        ++epoch;
        if (stop) stop();
        stop = null;
        root.hidden = true;
        root.replaceChildren();
    }

    function drawDisc(canvas, entries) {
        const ctx = canvas.getContext('2d');
        if (!ctx) return;
        const size = 800, center = 400, r = 393;
        ctx.clearRect(0,0,size,size);
        ctx.save();
        ctx.translate(center,center);
        if (!entries.length) {
            ctx.beginPath(); ctx.arc(0,0,r,0,Math.PI*2); ctx.fillStyle='#f9d6e8'; ctx.fill();
            ctx.fillStyle='#a51b69'; ctx.font='bold 31px Verdana, sans-serif'; ctx.textAlign='center';
            ctx.fillText('Dodaj opcje ♡',0,10);
            ctx.restore();
            return;
        }
        const n = entries.length;
        const angle = Math.PI*2/n;
        const font = n <= 6 ? 28 : n <= 12 ? 24 : n <= 20 ? 19 : 15;
        entries.forEach((value,i) => {
            const start = -Math.PI/2 + i*angle, end = start+angle, mid = (start+end)/2;
            ctx.beginPath(); ctx.moveTo(0,0); ctx.arc(0,0,r,start,end); ctx.closePath();
            ctx.fillStyle = colors[i%colors.length]; ctx.fill();
            ctx.strokeStyle='#fff5fa'; ctx.lineWidth=3; ctx.stroke();
            ctx.save();
            ctx.clip();
            ctx.rotate(mid);
            ctx.font='bold '+font+'px Verdana, sans-serif';
            ctx.fillStyle='#582342';
            ctx.textAlign='right'; ctx.textBaseline='middle';
            let label = value;
            const max = r-(n > 15 ? 195 : 105);
            if (ctx.measureText(label).width > max) {
                const chars = Array.from(value);
                while(chars.length && ctx.measureText(chars.join('')+'…').width > max) chars.pop();
                label=chars.join('')+'…';
            }
            // Odwróć lewą połowę napisów, aby łatwo można było je odczytać.
            if (Math.cos(mid) < -0.001) {
                ctx.rotate(Math.PI); ctx.textAlign='left'; ctx.fillText(label,-r+18,0);
            } else ctx.fillText(label,r-18,0);
            ctx.restore();
        });
        ctx.beginPath(); ctx.arc(0,0,r-2,0,Math.PI*2); ctx.lineWidth=9;
        ctx.strokeStyle='#b92678'; ctx.stroke();
        ctx.beginPath(); ctx.arc(0,0,46,0,Math.PI*2); ctx.fillStyle='#fff5fa'; ctx.fill();
        ctx.lineWidth=5; ctx.strokeStyle='#b92678'; ctx.stroke();
        ctx.fillStyle='#c52380'; ctx.textAlign='center'; ctx.textBaseline='middle';
        ctx.font='bold 36px Verdana, sans-serif'; ctx.fillText('♡',0,1);
        ctx.restore();
    }

    function render(rows, view) {
        if (view !== epoch) return;
        root.replaceChildren();
        let wheels = rows || [];
        let selected = null, dirty = false, busy = false, spinning = false;
        let rotation = 0, remaining = [], spinTimer = null;
        const layout = el('div','wheel-layout');
        const play = el('div','wheel-play');
        const editor = el('div','wheel-editor');
        const heading = el('h2','', 'Zakręć kołem!');
        const stage = el('div','wheel-stage');
        const disc = el('canvas','wheel-disc');
        disc.width = 800; disc.height = 800; disc.setAttribute('aria-hidden','true');
        const pointer = el('div','wheel-pointer');
        stage.append(disc,pointer);
        const spin = btn('🎡 Losuj!');
        spin.classList.add('wheel-spin');
        const result = el('div','wheel-result');
        result.setAttribute('role','status');
        result.setAttribute('aria-live','polite');
        const removeLabel = el('label','wheel-checkbox');
        const removeAfter = el('input'); removeAfter.type='checkbox';
        removeLabel.append(removeAfter,document.createTextNode('Pomijaj wylosowane opcje przy kolejnych losowaniach'));
        const count = el('p','wheel-note');
        const reset = btn('Przywróć opcje',true);
        reset.hidden = true;
        const restoreRow=el('div','wheel-actions');
        restoreRow.style.justifyContent='center';
        restoreRow.append(reset);
        play.append(heading,stage,spin,result,removeLabel,count,restoreRow);

        const editorHeading = el('h2','','Stwórz własne koło');
        const form=el('form','wheel-fields');
        const titleLabel=el('label','','Nazwa koła'); titleLabel.htmlFor='girls-wheel-title';
        const title=el('input'); title.id='girls-wheel-title'; title.type='text'; title.maxLength=100; title.required=true; title.placeholder='Np. Co dziś robimy?';
        const optionsLabel=el('label','','Opcje'); optionsLabel.htmlFor='girls-wheel-choices';
        const options=el('textarea'); options.id='girls-wheel-choices'; options.rows=8; options.maxLength=5000;
        options.placeholder='Każda opcja w osobnej linii'; options.value=defaults.join('\n');
        const hint=el('p','wheel-note','Jedna opcja w każdym wierszu. Od 2 do 30 opcji, maks. 100 znaków każda.');
        const actions=el('div','wheel-actions');
        const save=btn('♡ Zapisz koło'); save.type='submit';
        const create=btn('+ Nowe koło',true);
        actions.append(save,create);
        const status=el('p','wheel-status'); status.setAttribute('role','status');
        form.append(titleLabel,title,optionsLabel,options,hint,actions,status);
        editor.append(editorHeading,form);
        layout.append(play,editor);

        const library=el('div','wheel-library');
        const libHead=el('div','wheel-library-heading');
        const refresh=btn('Odśwież',true);
        libHead.append(el('h2','','ZAPISANE KOŁA'),refresh);
        const list=el('div','wheel-library-body');
        library.append(libHead,list);
        root.append(layout,library);

        const active=()=>view===epoch && !root.hidden;
        const entries=()=>options.value.split(/\r?\n/).map(x=>x.trim()).filter(Boolean);
        const valid=(values)=>values.length>=2 && values.length<=30 && values.every(x=>x.length<=100) && new Set(values).size===values.length;
        function errorFor(values) {
            if(values.length<2 || values.length>30) return 'Wpisz od 2 do 30 opcji.';
            if(values.some(x=>x.length>100)) return 'Każda opcja może mieć maks. 100 znaków.';
            if(new Set(values).size!==values.length) return 'Usuń powtarzające się opcje.';
            return '';
        }
        function sync() {
            spin.disabled=busy||spinning||!valid(entries())||remaining.length===0;
            title.disabled=options.disabled=save.disabled=create.disabled=refresh.disabled=busy||spinning;
            removeAfter.disabled=reset.disabled=busy||spinning;
            reset.hidden=remaining.length===entries().length;
            count.textContent='Pozostałe opcje: '+remaining.length+' / '+entries().length;
            list.querySelectorAll('button').forEach(button=>button.disabled=busy||spinning);
        }
        function resetDisc(clearResult=true) {
            remaining=valid(entries()) ? entries() : [];
            rotation=0;
            disc.style.transition='none'; disc.style.transform='rotate(0deg)';
            drawDisc(disc,remaining);
            if(clearResult) result.textContent='';
            sync();
        }
        function abandon() {
            return !dirty || window.confirm('Porzucić niezapisane zmiany?');
        }
        function load(item) {
            selected=item ? item.id : null;
            title.value=item ? item.title : '';
            options.value=item ? item.choices.join('\n') : '';
            dirty=false;
            editorHeading.textContent=item ? 'Edytuj koło' : 'Stwórz własne koło';
            status.textContent='';
            resetDisc(); renderList();
        }
        function renderList() {
            list.replaceChildren();
            if(!wheels.length) list.append(el('p','wheel-note','Nie ma jeszcze zapisanych kół.'));
            for(const item of wheels) {
                const card=el('div','wheel-card'+(selected===item.id?' is-selected':''));
                card.append(el('p','wheel-card-title',item.title), el('p','wheel-note',item.choices.length+' opcji'));
                const tools=el('div','wheel-actions');
                const open=btn('Otwórz',true);
                open.onclick=()=>{ if (abandon()) { load(item); play.scrollIntoView({block:'nearest'}); } };
                const del=btn('Usuń',true);
                del.onclick=async()=>{
                    if(!window.confirm('Usunąć wspólne koło „'+item.title+'”?')) return;
                    busy=true; sync(); status.textContent='Usuwanie...';
                    try {
                        const {error}=await db.from('decision_wheels').delete().eq('id',item.id).select('id').single();
                        if(!active()) return;
                        if(error) throw error;
                        wheels=wheels.filter(x=>x.id!==item.id);
                        if(selected===item.id) load(null);
                        renderList(); status.textContent='Koło usunięte.';
                    } catch(error) { if(active()) status.textContent='Nie udało się usunąć koła: '+(error.message||'błąd'); }
                    finally { if(active()){ busy=false; sync(); } }
                };
                tools.append(open,del); card.append(tools); list.append(card);
            }
            sync();
        }
        function finishSpin(winner) {
            if(!active()) return;
            spinning=false;
            result.textContent='♡ '+winner+' ♡';
            if(removeAfter.checked) {
                remaining=remaining.filter(x=>x!==winner);
                rotation=0;
                disc.style.transition='none';
                disc.style.transform='rotate(0deg)';
                drawDisc(disc,remaining);
            }
            sync();
        }
        spin.onclick=()=>{
            if(busy||spinning||!valid(entries())||!remaining.length) return;
            spinning=true; sync();
            result.textContent='Losowanie...';
            const index=randomIndex(remaining.length), winner=remaining[index];
            const target=(360-((index+.5)*360/remaining.length)%360)%360;
            const difference=(target-(rotation%360)+360)%360;
            rotation+=5*360+difference;
            const reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
            const duration=reduced?0:3400;
            disc.style.transition=duration?'transform 3.4s cubic-bezier(.12,.65,.14,1)':'none';
            // Wymuś odczyt stanu przed ustawieniem transformacji po resecie.
            void disc.offsetWidth;
            disc.style.transform='rotate('+rotation+'deg)';
            spinTimer=setTimeout(()=>finishSpin(winner),duration+40);
        };
        reset.onclick=()=>resetDisc();
        title.oninput=()=>{dirty=true; status.textContent='';};
        options.oninput=()=>{dirty=true; status.textContent=errorFor(entries()); resetDisc();};
        create.onclick=()=>{if(abandon()){load(null);title.focus();}};
        form.onsubmit=async event=>{
            event.preventDefault();
            if(busy||spinning) return;
            const values=entries(), name=title.value.trim();
            const validation=errorFor(values);
            if(!name||name.length>100){status.textContent='Wpisz nazwę koła (do 100 znaków).';return;}
            if(validation){status.textContent=validation;return;}
            busy=true; sync(); status.textContent='Zapisywanie...';
            try {
                const payload={title:name,choices:values};
                const query=selected ? db.from('decision_wheels').update(payload).eq('id',selected) : db.from('decision_wheels').insert(payload);
                const {data,error}=await query.select('id,title,choices,created_at').single();
                if(!active()) return;
                if(error) throw error;
                wheels=[data,...wheels.filter(x=>x.id!==data.id)];
                selected=data.id; dirty=false;
                title.value=data.title; editorHeading.textContent='Edytuj koło';
                status.textContent='Koło zapisane ♡'; renderList();
            } catch(error) { if(active()) status.textContent='Nie udało się zapisać koła: '+(error.message||'błąd'); }
            finally { if(active()){busy=false; sync();} }
        };
        refresh.onclick=async()=>{
            if(busy||spinning) return;
            busy=true; sync();
            try {
                const {data,error}=await db.from('decision_wheels').select('id,title,choices,created_at').order('created_at',{ascending:false});
                if(!active()) return;
                if(error) throw error;
                wheels=data||[]; renderList();
                status.textContent='Lista odświeżona.';
            } catch(error) {if(active()) status.textContent='Nie udało się odświeżyć: '+(error.message||'błąd');}
            finally{if(active()){busy=false;sync();}}
        };
        stop=()=>{if(spinTimer!==null)clearTimeout(spinTimer);};
        resetDisc(); renderList();
    }

    async function show() {
        hide();
        const view=++epoch;
        root.hidden=false;
        if(notice) notice.hidden=true;
        root.textContent='Wczytywanie kół...';
        try {
            const {data:userData,error:userError}=await db.auth.getUser();
            if(view!==epoch) return;
            if(userError) throw userError;
            if(!userData?.user) throw new Error('Zaloguj się ponownie.');
            sessionOwner=userData.user.id;
            const {data,error}=await db.from('decision_wheels').select('id,title,choices,created_at').order('created_at',{ascending:false});
            if(view!==epoch) return;
            if(error) throw error;
            render(data,view);
        } catch(error) {if(view===epoch)root.textContent='Nie udało się wczytać kół: '+(error.message||'błąd');}
    }
    menu.addEventListener('click',show);
    document.querySelectorAll('nav button').forEach(other=>{
        if(other!==menu) other.addEventListener('click',hide);
    });
    db.auth.onAuthStateChange((_event,session)=>{
        if(!session || (sessionOwner && session.user?.id!==sessionOwner)) {sessionOwner=null;hide();}
    });
})();
