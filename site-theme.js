(() => {
    'use strict';
    const db=window.girlsDb, menu=document.querySelector('nav button[data-page="Ustawienia wyglądu"]'), content=document.querySelector('#subpage .panel-content'), website=document.querySelector('.website');
    const notice=content?.querySelector('.notice');
    if(!db||!menu||!content||!website)return;
    const root=document.createElement('section');root.id='girls-site-settings';root.hidden=true;content.append(root);
    const css=document.createElement('style');css.id='girls-site-theme-css';
    css.textContent=`
        body.girls-site-palette .website > header {background:linear-gradient(var(--gst-head-top),var(--gst-head-bottom)) !important;border-color:var(--gst-border) !important;box-shadow:3px 3px 0 var(--gst-shadow) !important;}
        body.girls-site-palette .website > header h1 {color:var(--gst-headingtext) !important;text-shadow:1px 1px var(--gst-shadow) !important;}
        body.girls-site-palette .website .panel {background:var(--gst-surface) !important;border-color:var(--gst-border) !important;box-shadow:3px 3px 0 var(--gst-shadow) !important;}
        body.girls-site-palette .website .panel-title {background:linear-gradient(var(--gst-head-top),var(--gst-head-bottom)) !important;color:var(--gst-headingtext) !important;}
        /* New-item cards are a small tonal step from the active panel, not fixed white. */
        body.girls-site-palette .website :is(.sq-new,.album-new,.arcade-new,.girls-theme-add-tile){background:var(--gst-add-tile,var(--gst-alt))!important;color:var(--gst-add-text,var(--gst-accenttext))!important;border-color:var(--gst-border)!important;}
        body.girls-site-palette .website :is(.sq-new,.album-new,.arcade-new,.girls-theme-add-tile):is(:hover,:focus-visible){background:var(--gst-add-hover,var(--gst-tint))!important;color:var(--gst-add-hover-text,var(--gst-accenttext))!important;}
        body.girls-site-palette .website .cal-empty{background:var(--gst-calendar-empty,var(--gst-alt))!important;border-color:var(--gst-border)!important;}

        body.girls-site-palette .website nav button {background:var(--gst-menu) !important;color:var(--gst-menutext) !important;}
        body.girls-site-palette .website nav button:is(:hover,.active) {background:var(--gst-tint) !important;color:var(--gst-accenttext) !important;}
        body.girls-site-palette .website nav .home-button {border-color:var(--gst-border) !important;box-shadow:3px 3px 0 var(--gst-shadow) !important;}
        body.girls-site-palette .website {color:var(--gst-text);color-scheme:var(--gst-scheme);}
        body.girls-site-palette .website input:not([type=color]), body.girls-site-palette .website textarea,body.girls-site-palette .website select {accent-color:var(--gst-accent);}
        body.girls-site-palette .website :is(input:not([type=checkbox],[type=radio],[type=color],[type=range],[type=file],[type=button],[type=submit]),textarea,select) {background-color:var(--gst-surface) !important;color:var(--gst-text) !important;border-color:var(--gst-border) !important;}
        body.girls-site-palette .website :is(input,textarea)::placeholder {color:var(--gst-muted) !important;}
        body.girls-site-font .website,body.girls-site-font .website :is(input,button,select,textarea) {font-family:var(--gst-font) !important;}
        body.girls-site-background {background-color:var(--gst-bg) !important;background-image:var(--gst-bgimage,none) !important;background-repeat:var(--gst-repeat,no-repeat) !important;background-size:var(--gst-bgsize,auto) !important;background-position:var(--gst-position,center) !important;background-attachment:fixed !important;}
        body.girls-site-cursor,body.girls-site-cursor .website :is(button,a) {cursor:var(--gst-cursor) !important;}
        body.girls-site-hide-motion.girls-site-wallpaper-gif {background-image:none !important;}
        .girls-site-particles {position:fixed;inset:0;pointer-events:none;z-index:91;overflow:hidden;}
        .girls-site-particles span {position:absolute;pointer-events:none;user-select:none;line-height:1;text-shadow:0 0 4px #fff;color:var(--gst-particle,#e75ba2);}
        .girls-site-fall {top:-45px;animation:gst-fall var(--gst-duration,14s) linear infinite;}
        .girls-site-trail {animation:gst-trail .85s ease-out forwards;}
        @keyframes gst-fall {0%{transform:translate(0,-35px) rotate(0deg);opacity:0;}10%,90%{opacity:.7;}100%{transform:translate(40px,calc(100vh + 75px)) rotate(80deg);opacity:0;}}
        @keyframes gst-trail {from{opacity:.9;transform:translate(-50%,-50%) scale(1);}to{opacity:0;transform:translate(-50%,-85px) scale(.5);}}
        @media(prefers-reduced-motion:reduce){.girls-site-particles{display:none!important;}body.girls-site-wallpaper-gif{background-image:none!important;}}
        #girls-site-settings {--gst-ui-panel:var(--gst-surface,#fff5fa);--gst-ui-text:var(--gst-text,#632344);--gst-ui-border:var(--gst-border,#d78ab6);--gst-ui-accent:var(--gst-accent,#c52380);color:var(--gst-ui-text);min-width:0;}
        #girls-site-settings [hidden]{display:none!important;}
        #girls-site-settings h2{color:var(--gst-accenttext,#a5206c);font-size:15px;margin:0 0 12px;}
        #girls-site-settings .gst-section{background:var(--gst-ui-panel);border:1px solid var(--gst-ui-border);padding:14px;margin-bottom:12px;min-width:0;}
        #girls-site-settings .gst-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:11px;}
        #girls-site-settings .gst-field{display:flex;flex-direction:column;gap:6px;min-width:0;font-weight:bold;}
        #girls-site-settings .gst-wide{grid-column:1/-1;}
        #girls-site-settings .gst-colors{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:11px;grid-column:1/-1;}
        #girls-site-settings select,#girls-site-settings input:not([type=checkbox],[type=color]){max-width:100%;width:100%;min-width:0;padding:9px;border:1px solid var(--gst-ui-border);background:var(--gst-surface,#fff);color:var(--gst-ui-text);font:inherit;}
        #girls-site-settings input[type=color]{height:38px;width:100%;max-width:100px;border:1px solid var(--gst-ui-border);background:var(--gst-ui-panel);}
        #girls-site-settings button{border:1px solid var(--gst-ui-accent);background:var(--gst-surface,#fff);color:var(--gst-accenttext,#c52380);padding:9px 12px;font:inherit;cursor:pointer;}
        #girls-site-settings button.gst-primary{background:var(--gst-ui-accent);color:var(--gst-onaccent,#fff);font-weight:bold;}
        #girls-site-settings button:disabled{opacity:.5;cursor:default;}
        #girls-site-settings .gst-actions{display:flex;flex-wrap:wrap;gap:7px;align-items:center;margin-top:8px;}
        #girls-site-settings .gst-note{color:var(--gst-muted,#89647a);font-size:11px;line-height:1.55;margin:5px 0;overflow-wrap:anywhere;}
        #girls-site-settings .gst-check{display:flex;gap:7px;align-items:center;min-width:0;}
        #girls-site-settings input[type=checkbox]{width:17px;height:17px;accent-color:var(--gst-ui-accent);}
        #girls-site-settings .gst-status{color:var(--gst-accenttext,#a5206c);overflow-wrap:anywhere;margin:8px 0;}
        #girls-site-settings .gst-status:empty{display:none;}
        #girls-site-settings .gst-season-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(126px,1fr));gap:7px;grid-column:1/-1;}
        #girls-site-settings .gst-season-button{display:flex;align-items:center;gap:7px;text-align:left;min-width:0;}
        #girls-site-settings .gst-season-swatch{flex:0 0 17px;width:17px;height:17px;border-radius:50%;border:1px solid var(--gst-ui-border);background:linear-gradient(135deg,var(--gst-season-head) 50%,var(--gst-season-bg) 50%);}
        #girls-site-settings .gst-library-entry {display:grid;grid-template-columns: minmax(0,1fr) auto;gap:8px;align-items:end;margin-bottom:12px;}
        #girls-site-settings .gst-library-list {display:grid;gap:8px;}
        #girls-site-settings .gst-library-card {display:grid;grid-template-columns:70px minmax(0,1fr);gap:10px;padding:9px;border:1px solid var(--gst-ui-border);background:var(--gst-surface,#fff);}
        #girls-site-settings .gst-library-name {font-weight:bold;overflow-wrap:anywhere;color:var(--gst-accenttext,#a5206c);}
        #girls-site-settings .gst-library-card .gst-actions {margin-top:5px;gap:5px;}
        #girls-site-settings .gst-library-card button {font-size:11px;padding:6px 8px;}
        #girls-site-settings .gst-library-preview {min-height:59px;align-self:start;border:1px solid var(--gst-preview-accent,#c52380);background:var(--gst-preview-bg,#ffe4f2);padding:4px;}
        #girls-site-settings .gst-library-preview-head {height:13px;background:linear-gradient(var(--gst-preview-top,#ed80bd),var(--gst-preview-bottom,#c82b84));}
        #girls-site-settings .gst-library-preview-body {display:grid;grid-template-columns:17px minmax(0,1fr);gap:3px;margin-top:3px;height:34px;}
        #girls-site-settings .gst-library-preview-body span:first-child {background:var(--gst-preview-menu,#fff);}
        #girls-site-settings .gst-library-preview-body span:last-child {background:var(--gst-preview-panel,#fff);border:1px solid var(--gst-preview-accent,#c52380);}
        #girls-site-settings .gst-library-header {display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:8px;margin-bottom:8px;}
        #girls-site-settings .gst-library-header h2 {margin:0;}
        @media(max-width:440px){#girls-site-settings .gst-library-entry{grid-template-columns:1fr;}#girls-site-settings .gst-library-card{grid-template-columns:53px minmax(0,1fr);}}
        @media(max-width:540px){#girls-site-settings .gst-grid{grid-template-columns:1fr;}#girls-site-settings .gst-colors{grid-template-columns:repeat(2,minmax(0,1fr));}}
    `;
    document.head.append(css);

    const el=(tag,cls,text)=>{const n=document.createElement(tag);if(cls)n.className=cls;if(text!==undefined)n.textContent=text;return n;};
    const btn=(text,primary=false)=>{const n=el('button',primary?'gst-primary':'',text);n.type='button';return n;};
    const fonts={default:['Domyślna','Verdana,Arial,sans-serif'],arial:['Arial','Arial,sans-serif'],tahoma:['Tahoma','Tahoma,sans-serif'],trebuchet:['Trebuchet MS','"Trebuchet MS",sans-serif'],georgia:['Georgia','Georgia,serif'],times:['Times New Roman','"Times New Roman",serif'],courier:['Courier New','"Courier New",monospace'],comic:['Comic Sans MS','"Comic Sans MS",cursive'],impact:['Impact','Impact,fantasy'],palatino:['Palatino','"Palatino Linotype",Palatino,serif'],lucida:['Lucida Console','"Lucida Console",monospace'],calibri:['Calibri','Calibri,sans-serif'],century:['Century Gothic','"Century Gothic",sans-serif'],segoe:['Segoe UI','"Segoe UI",sans-serif']};
    const modes={original:'Oryginalny GIRLS.EXE',light:'Własny jasny',dark:'Własny ciemny'};
    const backgrounds={original:'Domyślne / dopasowane do motywu',color:'Jednolity kolor',dots:'Kropki',grid:'Kratka',cover:'Tapeta na cały ekran',tile:'Powtarzający się obrazek'};
    const cursors={default:'Domyślny',heart:'Serduszko',star:'Gwiazdka',bow:'Kokardka',sparkle:'Iskierka',cross:'Krzyżyk',custom:'Własny PNG'};
    const effects={none:'Brak',hearts:'Serduszka',stars:'Gwiazdki',sparkles:'Brokat',snow:'Śnieg',bows:'Kokardki',christmas:'Świąteczne ozdoby',confetti:'Konfetti',flowers:'Kwiaty',butterflies:'Motylki',beach:'Plaża',leaves:'Jesienne liście',halloween:'Halloween'};
    const glyphs={hearts:['♡','♥'],stars:['☆','★'],sparkles:['✦','✧'],snow:['❄','❅'],bows:['🎀'],christmas:['🎄','🎁','❄','⭐'],confetti:['🎉','✦','✨'],flowers:['🌸','🌼','✿'],butterflies:['🦋','✿'],beach:['🐚','🌴','☀️'],leaves:['🍂','🍁'],halloween:['🎃','👻','🦇']};
    const defaults={mode:'original',accent:'#c52380',menu:'#ffffff',panel:'#ffffff',text:'#632344',headTop:'#ed80bd',headBottom:'#c82b84',background:'original',backgroundColor:'#ffe4f2',patternColor:'#edabd0',font:'default',cursor:'default',trail:'none',fall:'none',animations:true,wallpaper_path:null,cursor_path:null};
    const presets={
        pink:{...defaults,mode:'light',background:'dots'},
        lavender:{...defaults,mode:'light',accent:'#8753ad',menu:'#f8efff',panel:'#fdfaff',text:'#4b2b6b',headTop:'#bd88df',headBottom:'#8050ad',background:'dots',backgroundColor:'#f0e2ff',patternColor:'#d2ace7'},
        mint:{...defaults,mode:'light',accent:'#25816c',menu:'#e9fbf5',panel:'#f9fffc',text:'#265448',headTop:'#66c7b1',headBottom:'#25816c',background:'dots',backgroundColor:'#d9f6ec',patternColor:'#a5dfcf'},
        blue:{...defaults,mode:'light',accent:'#326ca3',menu:'#eaf4ff',panel:'#fbfdff',text:'#294961',headTop:'#7db8e5',headBottom:'#326ca3',background:'grid',backgroundColor:'#e4f2ff',patternColor:'#c0d8ef'},
        night:{...defaults,mode:'dark',accent:'#c989c0',menu:'#291e32',panel:'#211924',text:'#f7e8f3',headTop:'#59364f',headBottom:'#3c243b',background:'dots',backgroundColor:'#18131e',patternColor:'#38283d'}
    };
    // Seasonal presets are opt-in and use the same validated settings as custom themes.
    const seasonalPresets=[
        {name:'🎄 Święta',settings:{...defaults,mode:'light',accent:'#a22c43',menu:'#f8fff8',panel:'#fffdf8',text:'#394d43',headTop:'#236448',headBottom:'#164333',background:'dots',backgroundColor:'#edf6ec',patternColor:'#c4d9c7',trail:'sparkles',fall:'christmas'}},
        {name:'❄️ Zima',settings:{...defaults,mode:'light',accent:'#356b9c',menu:'#edf7ff',panel:'#fbfdff',text:'#25455d',headTop:'#4c83af',headBottom:'#305980',background:'dots',backgroundColor:'#d8ebfa',patternColor:'#b9d1e8',trail:'snow',fall:'snow'}},
        {name:'🎆 Sylwester',settings:{...defaults,mode:'dark',accent:'#f2ce82',menu:'#262433',panel:'#201d2a',text:'#fff3df',headTop:'#574361',headBottom:'#2c233c',background:'dots',backgroundColor:'#15121e',patternColor:'#44384c',trail:'sparkles',fall:'confetti'}},
        {name:'💌 Walentynki',settings:{...defaults,mode:'light',accent:'#c52c69',menu:'#fff0f5',panel:'#fff9fb',text:'#792744',headTop:'#d95286',headBottom:'#a92a5c',background:'dots',backgroundColor:'#ffe0eb',patternColor:'#f3a5bf',trail:'hearts',fall:'hearts'}},
        {name:'🌸 Wiosna',settings:{...defaults,mode:'light',accent:'#427a54',menu:'#f1fbea',panel:'#fcfff9',text:'#345742',headTop:'#61916a',headBottom:'#3b694f',background:'dots',backgroundColor:'#e9f5df',patternColor:'#c5deb8',trail:'butterflies',fall:'flowers'}},
        {name:'🏖️ Lato',settings:{...defaults,mode:'light',accent:'#147b86',menu:'#edfbfa',panel:'#fffdf5',text:'#27525a',headTop:'#20818e',headBottom:'#16606b',background:'dots',backgroundColor:'#fff1d2',patternColor:'#e9cc93',trail:'sparkles',fall:'beach'}},
        {name:'🍂 Jesień',settings:{...defaults,mode:'light',accent:'#a45232',menu:'#fff2dd',panel:'#fffaf3',text:'#69442e',headTop:'#aa653b',headBottom:'#794326',background:'grid',backgroundColor:'#fbe8cd',patternColor:'#e0bd93',trail:'leaves',fall:'leaves'}},
        {name:'🎃 Halloween',settings:{...defaults,mode:'dark',accent:'#ffab63',menu:'#2b2034',panel:'#241a2c',text:'#f7e5d7',headTop:'#654377',headBottom:'#392643',background:'dots',backgroundColor:'#1b1220',patternColor:'#4c334f',trail:'halloween',fall:'halloween'}}
    ];
    const types={'image/jpeg':'jpg','image/png':'png','image/webp':'webp','image/gif':'gif'};
    const choose=(obj,x,f)=>typeof x==='string'&&Object.prototype.hasOwnProperty.call(obj,x)?x:f;
    const hex=(x,f)=>typeof x==='string'&&/^#[a-f0-9]{6}$/i.test(x)?x.toLowerCase():f;
    const isWall=mode=>mode==='cover'||mode==='tile';
    function ownPath(owner,path,kind){
        return !!owner&&typeof path==='string'&&path.startsWith(owner+'/'+kind+'-')&&
            /^[0-9a-f-]{36}\.(jpg|png|webp|gif)$/.test(path.slice(owner.length+kind.length+2))&&
            (kind!=='cursor'||path.endsWith('.png'));
    }
    function clean(raw,owner){
        const x=raw&&typeof raw==='object'&&!Array.isArray(raw)?raw:{};
        const out={...defaults,mode:choose(modes,x.mode,'original'),background:choose(backgrounds,x.background,'original'),font:choose(fonts,x.font,'default'),cursor:choose(cursors,x.cursor,'default'),trail:choose(effects,x.trail,'none'),fall:choose(effects,x.fall,'none'),animations:x.animations!==false};
        for(const k of ['accent','menu','panel','text','headTop','headBottom','backgroundColor','patternColor'])out[k]=hex(x[k],defaults[k]);
        out.wallpaper_path=ownPath(owner,x.wallpaper_path,'wallpaper')?x.wallpaper_path:null;
        out.cursor_path=ownPath(owner,x.cursor_path,'cursor')?x.cursor_path:null;
        return out;
    }
    const rgb=c=>[parseInt(c.slice(1,3),16),parseInt(c.slice(3,5),16),parseInt(c.slice(5,7),16)];
    const toHex=channels=>'#'+channels.map(v=>Math.max(0,Math.min(255,Math.round(v))).toString(16).padStart(2,'0')).join('');
    const mix=(a,b,t)=>toHex(rgb(a).map((v,i)=>v*t+rgb(b)[i]*(1-t)));
    const lum=color=>rgb(color).map(x=>x/255).map(x=>x<=.04045?x/12.92:Math.pow((x+.055)/1.055,2.4)).reduce((v,x,i)=>v+x*[.2126,.7152,.0722][i],0);
    const contrast=(a,b)=>(Math.max(lum(a),lum(b))+.05)/(Math.min(lum(a),lum(b))+.05);
    const bestText=bg=>contrast('#000000',bg)>contrast('#ffffff',bg)?'#000000':'#ffffff';
    function readable(color,bg,min=4.5){
        if(contrast(color,bg)>=min)return color;
        const best=bestText(bg);
        for(let i=1;i<=20;i++){const c=mix(best,color,i/20);if(contrast(c,bg)>=min)return c;}
        return best;
    }
    function palette(s){
        const surface=s.panel, accent=s.accent, text=readable(s.text,surface), tint=mix(accent,surface,s.mode==='dark'?.18:.12);
        const mid=mix(accent,surface,s.mode==='dark'?.32:.25);
        // Nearly-white panels cannot become visibly lighter: tint those gently instead.
        const pale=lum(surface)>.83;
        const addTile=pale?mix(accent,surface,.07):mix('#ffffff',surface,.13);
        const addHover=pale?mix(accent,surface,.13):mix('#ffffff',surface,.18);
        const calendarEmpty=pale?mix(accent,surface,.035):mix('#ffffff',surface,.04);
        return {'add-tile':addTile,'add-hover':addHover,'add-text':readable(accent,addTile),'add-hover-text':readable(accent,addHover),'calendar-empty':calendarEmpty,surface,menu:s.menu,text,accent,accenttext:readable(accent,surface),menutext:readable(accent,s.menu),onaccent:bestText(accent),headingtext:bestText(mix(s.headTop,s.headBottom,.5)),tint,mid,alt:mix(accent,surface,.06),border:mix(accent,surface,.48),shadow:mix(accent,surface,.26),muted:readable(mix(text,surface,.65),surface,3),strong:mix(accent,bestText(accent),.84),soft:mix(accent,surface,.58),'head-top':s.headTop,'head-bottom':s.headBottom,scheme:s.mode==='dark'?'dark':'light',particle:accent};
    }

    // Mapa oryginalnej różowej palety: zmieniamy wyłącznie deklaracje kolorów,
    // a nie fotografie, płótno koła fortuny, kolor powiadomień czy dowolny CSS użytkownika.
    const colorProperty=/^(color|background(?:-color|-image)?|border(?:-(?:top|right|bottom|left|block|inline))?(?:-color)?|outline(?:-color)?|box-shadow|text-shadow|accent-color)$/i;
    const colorToken=/#(?:[\da-f]{6}|[\da-f]{3})(?![\da-f])|\b(?:white|black)\b|rgba?\(\s*[^()]+\)/gi;
    function tokenRGB(token){
        if(token[0]==='#'){const v=token.slice(1);return rgb(v.length===3?'#'+v.split('').map(x=>x+x).join(''):token);}
        if(token.toLowerCase()==='white')return [255,255,255];
        if(token.toLowerCase()==='black')return [0,0,0];
        const m=token.match(/^rgba?\(\s*(\d+(?:\.\d+)?)\s*[, ]\s*(\d+(?:\.\d+)?)\s*[, ]\s*(\d+(?:\.\d+)?)(?:\s*[,/]\s*(1(?:\.0+)?))?\s*\)$/i);
        return m?m.slice(1,4).map(Number):null;
    }
    function colorRole(token,prop){
        const channels=tokenRGB(token);if(!channels)return null;
        const [r,g,b]=channels.map(v=>v/255),max=Math.max(r,g,b),min=Math.min(r,g,b),d=max-min,l=(max+min)/2;
        const fg=prop==='color',shadow=prop.includes('shadow'),border=prop.startsWith('border')||prop.startsWith('outline');
        if(d<.015&&l>.97)return fg?'onaccent':shadow?'shadow':border?'surface':'surface';
        if(d<.015&&l<.03)return fg?'text':null;
        let h=0;if(d){h=max===r?60*((g-b)/d%6):max===g?60*((b-r)/d+2):60*((r-g)/d+4);if(h<0)h+=360;}
        // Wykluczamy alarmową czerwień, zieleń ukończenia oraz wszystkie inne barwy.
        if(h<290||h>346||d<.035)return null;
        const sat=d/(1-Math.abs(2*l-1)||1);
        if(shadow)return 'shadow';if(border)return l<.5?'accent':'border';
        if(prop==='accent-color')return 'accent';
        if(fg)return l<.36?'text':sat<.37?'muted':l>.8?'accenttext':'accenttext';
        return l>=.955?'alt':l>=.86?'tint':l>=.72?'mid':l>=.56?'soft':'accent';
    }
    function recolor(value,prop){
        if(!value||value.includes('var(')||/url\(/i.test(value))return value;
        return value.replace(colorToken,token=>{const role=colorRole(token,prop);return role?'var(--gst-'+role+', '+token+')':token;});
    }
    function patchDecl(decl){
        if(!decl)return;
        for(const prop of Array.from(decl)){
            if(!colorProperty.test(prop))continue;
            const before=decl.getPropertyValue(prop),after=recolor(before,prop);
            if(after!==before)try{decl.setProperty(prop,after,decl.getPropertyPriority(prop));}catch{}
        }
    }
    function patchStylesheets(){
        for(const sheet of Array.from(document.styleSheets)){
            if(sheet.ownerNode===css)continue;
            try{
                const visit=rules=>{for(const r of Array.from(rules||[])){if(r.style&&!String(r.selectorText||'').includes('data-girls-unread'))patchDecl(r.style);if(r.cssRules)visit(r.cssRules);}};
                visit(sheet.cssRules);
            }catch{}
        }
    }
    function patchInline(node){
        if(!node||node.nodeType!==1||!website.contains(node)||node===root||root.contains(node))return;
        if(node.hasAttribute('style'))patchDecl(node.style);
        for(const child of node.querySelectorAll('[style]'))if(!root.contains(child))patchDecl(child.style);
    }

    // Arcade's new-game tile may use a different class. Identify the actual dashed
    // add control by its exact label, only on the Arcade page, without touching games.
    const arcadeMenu=document.querySelector('nav button[data-page="Arcade"]');
    function markArcadeAddTile(){
        if(!arcadeMenu?.classList.contains('active'))return;
        const expected='+ nowa gra';
        for(const node of content.querySelectorAll('button,[role="button"],a,div,article')){
            if(node.closest('[hidden]')||node.textContent.replace(/\s+/g,' ').trim().toLowerCase()!==expected)continue;
            for(let tile=node;tile&&tile!==content;tile=tile.parentElement){
                const style=getComputedStyle(tile);
                if([style.borderTopStyle,style.borderLeftStyle,style.borderRightStyle,style.borderBottomStyle].includes('dashed')){
                    tile.classList.add('girls-theme-add-tile');
                    break;
                }
            }
        }
    }

    let owner=null,loaded=false,generation=0,authSeen=false,settingsVersion=0,assetVersion=0,authVersion=0;
    let saved={...defaults},draft=null,formState=null,saveBusy=false,loadError='';
    const assetUrls=new Map();
    const media=window.matchMedia('(prefers-reduced-motion: reduce)');
    const flags=['girls-site-palette','girls-site-font','girls-site-background','girls-site-cursor','girls-site-wallpaper-gif','girls-site-hide-motion'];
    const vars=['add-tile','add-hover','add-text','add-hover-text','calendar-empty','surface','menu','text','accent','accenttext','menutext','onaccent','headingtext','tint','mid','alt','border','shadow','muted','strong','soft','head-top','head-bottom','scheme','particle','font','bg','bgimage','repeat','bgsize','position','cursor'];
    let layer=null,pointer=null,timers=new Set(),motionKey='';
    const cursorCache=new Map();
    function cursorCss(key){
        if(key==='cross')return 'crosshair';
        if(cursorCache.has(key))return cursorCache.get(key);
        try{
            const c=document.createElement('canvas');c.width=c.height=32;const ctx=c.getContext('2d');
            ctx.fillStyle='#fff';ctx.strokeStyle='#862354';ctx.lineWidth=1.5;ctx.beginPath();ctx.moveTo(2,2);ctx.lineTo(3,22);ctx.lineTo(8,16);ctx.lineTo(13,25);ctx.lineTo(17,23);ctx.lineTo(12,14);ctx.lineTo(20,14);ctx.closePath();ctx.fill();ctx.stroke();
            ctx.font='18px Arial, sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillStyle=key==='star'||key==='sparkle'?'#dca800':'#e52d8d';
            ctx.fillText({heart:'♥',star:'★',bow:'🎀',sparkle:'✦'}[key]||'♥',23,20);
            const out='url("'+c.toDataURL('image/png')+'") 2 2, auto';cursorCache.set(key,out);return out;
        }catch{return 'auto';}
    }
    function clearMotion(){
        if(pointer)document.removeEventListener('pointermove',pointer);pointer=null;
        timers.forEach(t=>clearTimeout(t));timers.clear();layer?.remove();layer=null;motionKey='';
    }
    function motion(s,enabled){
        const key=enabled&&s.animations&&!media.matches?s.trail+'|'+s.fall:'';
        if(key===motionKey)return;
        clearMotion();motionKey=key;
        if(!key||(s.trail==='none'&&s.fall==='none'))return;
        layer=el('div','girls-site-particles');layer.setAttribute('aria-hidden','true');document.body.append(layer);
        if(s.fall!=='none')for(let i=0;i<11;i++){const g=glyphs[s.fall],p=el('span','girls-site-fall',g[i%g.length]);p.style.left=((i*31)%98)+'%';p.style.fontSize=14+i%4*3+'px';p.style.setProperty('--gst-duration',12+i%5*2+'s');p.style.animationDelay=-i*2.7+'s';if(s.fall==='snow')p.style.color='#ffffff';layer.append(p);}
        if(s.trail!=='none'){
            let last=0;pointer=event=>{
                if(document.hidden||media.matches||event.pointerType!=='mouse'||performance.now()-last<85)return;last=performance.now();
                const g=glyphs[s.trail],p=el('span','girls-site-trail',g[Math.floor(Math.random()*g.length)]);
                p.style.left=event.clientX+'px';p.style.top=event.clientY+'px';p.style.fontSize='17px';if(s.trail==='snow')p.style.color='#ffffff';layer?.append(p);
                const timer=setTimeout(()=>{p.remove();timers.delete(timer);},900);timers.add(timer);
            };document.addEventListener('pointermove',pointer,{passive:true});
        }
    }
    function clearFlags(){
        document.body.classList.remove(...flags);
        vars.forEach(key=>document.body.style.removeProperty('--gst-'+key));
    }
    const onProfile=()=>document.body.classList.contains('girls-profile-open');
    function previewUrl(kind){
        const f=formState?.[kind+'Preview'];return f?.url||null;
    }
    function displayed(){
        const body=document.body, s=draft||saved;
        clearFlags();
        if(!owner||!loaded||onProfile()){clearMotion();return;}
        const set=(k,v)=>body.style.setProperty('--gst-'+k,v);
        if(s.mode!=='original'){
            patchStylesheets();
            body.classList.add('girls-site-palette');
            const colors=palette(s);for(const [k,v] of Object.entries(colors))set(k,v);
            patchInline(website);
            markArcadeAddTile();
        }
        if(s.background!=='original'||s.mode!=='original'){
            body.classList.add('girls-site-background');
            let bg=s.backgroundColor,image='none',repeat='no-repeat',size='auto',pos='center';
            const mode=s.background==='original'?'dots':s.background;
            if(mode==='dots'){image='radial-gradient('+s.patternColor+' 1px, transparent 1px)';repeat='repeat';size='15px 15px';pos='left top';}
            if(mode==='grid'){image='linear-gradient('+s.patternColor+' 1px, transparent 1px), linear-gradient(90deg, '+s.patternColor+' 1px, transparent 1px)';repeat='repeat';size='22px 22px';pos='left top';}
            if(isWall(mode)){
                const purl=previewUrl('wallpaper')||assetUrls.get(s.wallpaper_path);
                if(purl)image='url("'+purl+'")';
                if(mode==='cover')size='cover';
                else {repeat='repeat';pos='left top';}
                if(formState?.wallpaperPreview?.type==='image/gif'||s.wallpaper_path?.endsWith('.gif'))body.classList.add('girls-site-wallpaper-gif');
            }
            set('bg',bg);set('bgimage',image);set('repeat',repeat);set('bgsize',size);set('position',pos);
        }
        if(s.font!=='default'){body.classList.add('girls-site-font');set('font',fonts[s.font][1]);}
        if(s.cursor!=='default'){
            body.classList.add('girls-site-cursor');
            const url=previewUrl('cursor')||assetUrls.get(s.cursor_path);
            set('cursor',s.cursor==='custom'?(url?'url("'+url+'") 0 0, auto':'auto'):cursorCss(s.cursor));
        }
        if(!s.animations||media.matches)body.classList.add('girls-site-hide-motion');
        motion(s,true);
    }
    const observer=new MutationObserver(records=>{
        if(!owner||!loaded||onProfile()||(draft||saved).mode==='original')return;
        let sheetChanged=false;
        for(const record of records){
            if(record.type==='attributes'){if(record.target!==document.body)patchInline(record.target);}
            else for(const n of record.addedNodes){
                if(n.nodeType!==1)continue;
                if(n.tagName==='STYLE'||n.tagName==='LINK'||n.querySelector?.('style,link[rel=stylesheet]'))sheetChanged=true;
                patchInline(n);
            }
        }
        if(sheetChanged)patchStylesheets();
        if(sheetChanged||records.some(record=>content.contains(record.target)))markArcadeAddTile();
    });
    observer.observe(document.documentElement,{subtree:true,childList:true,attributes:true,attributeFilter:['style']});
    document.addEventListener('girls-profile-theme-change',displayed);
    media.addEventListener?.('change',displayed);

    const storage=()=>db.storage.from('site-theme-assets');
    function revokeAssets(){assetUrls.forEach(url=>URL.revokeObjectURL(url));assetUrls.clear();}
    function releasePreviews(){
        if(!formState)return;
        for(const kind of ['wallpaper','cursor']){const p=formState[kind+'Preview'];if(p)URL.revokeObjectURL(p.url);formState[kind+'Preview']=null;}
    }
    async function downloadAssets(s,who,gen){
        if(owner!==who||generation!==gen)return;
        const version=++assetVersion;
        const paths=[s.wallpaper_path,s.cursor_path].filter(Boolean);
        for(const [path,url] of assetUrls)if(!paths.includes(path)){URL.revokeObjectURL(url);assetUrls.delete(path);}
        await Promise.all(paths.map(async path=>{
            if(assetUrls.has(path))return;
            try{const {data:blob,error}=await storage().download(path);if(error)throw error;
                if(blob&&owner===who&&generation===gen&&version===assetVersion&&!assetUrls.has(path))assetUrls.set(path,URL.createObjectURL(blob));
            }catch(error){console.warn('Nie udało się wczytać pliku motywu:',error);}
        }));
        if(owner===who&&generation===gen&&version===assetVersion)displayed();
    }
    function hideSettings(){
        ++settingsVersion;releasePreviews();formState=null;draft=null;root.hidden=true;root.replaceChildren();displayed();
    }
    async function loadOwner(next){
        if(next===owner&&loaded)return;
        const gen=++generation;owner=next;loaded=false;loadError='';saveBusy=false;++assetVersion;hideSettings();revokeAssets();saved={...defaults};clearFlags();clearMotion();
        if(!next)return;
        try{
            const {data,error}=await db.from('site_preferences').select('settings').eq('owner_id',next).maybeSingle();
            if(owner!==next||gen!==generation)return;
            if(error)throw error;
            saved=clean(data?.settings,next);loaded=true;displayed();
            await downloadAssets(saved,next,gen);
        }catch(error){if(owner===next&&gen===generation){loadError=error.message||'błąd';loaded=false;}}
        if(owner===next&&gen===generation&&menu.classList.contains('active'))showSettings();
    }
    async function prepare(file,kind){
        if(!file||!types[file.type])throw new Error('Wybierz JPG, PNG, WEBP lub GIF.');
        if(file.size>5*1024*1024)throw new Error('Plik może mieć maks. 5 MB.');
        if(kind==='cursor'&&file.type!=='image/png')throw new Error('Kursor musi być w formacie PNG.');
        const url=URL.createObjectURL(file);
        try{
            const image=new Image();image.src=url;await image.decode();
            const w=image.naturalWidth,h=image.naturalHeight;if(!w||!h||w>6000||h>6000||w*h>20000000)throw new Error('Obraz jest za duży.');
            if(file.type==='image/gif')return{blob:file,type:file.type,ext:'gif'};
            const limit=kind==='cursor'?32:1920,ratio=kind==='cursor'?Math.min(limit/w,limit/h):Math.min(1,limit/w,limit/h);
            const dw=Math.max(1,Math.round(w*ratio)),dh=Math.max(1,Math.round(h*ratio));
            const canvas=document.createElement('canvas');canvas.width=kind==='cursor'?32:dw;canvas.height=kind==='cursor'?32:dh;
            const ctx=canvas.getContext('2d');if(!ctx)throw new Error('Nie udało się przygotować obrazu.');
            ctx.drawImage(image,kind==='cursor'?Math.floor((32-dw)/2):0,kind==='cursor'?Math.floor((32-dh)/2):0,dw,dh);
            const blob=await new Promise(resolve=>canvas.toBlob(resolve,kind==='cursor'?'image/png':file.type,.90));
            if(!blob||!types[blob.type]||blob.size>5*1024*1024)throw new Error('Nie udało się przygotować pliku.');
            return{blob,type:blob.type,ext:types[blob.type]};
        }finally{URL.revokeObjectURL(url);}
    }
    async function cleanupIfUnused(path,who){
        try{
            const {data,error}=await db.from('site_preferences').select('settings').eq('owner_id',who).maybeSingle();
            if(!error&&(!data||![data.settings?.wallpaper_path,data.settings?.cursor_path].includes(path)))await storage().remove([path]);
        }catch{}
    }

    // A saved theme is an immutable snapshot. Its private assets are stored
    // separately from the active appearance, never as references to live files.
    const themeLibraryStorage=()=>db.storage.from('site-theme-library-assets');
    const themeLibraryFields='id,owner_id,name,settings,wallpaper_path,cursor_path,shared,created_at';
    const themeUuid=/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
    const assetKinds=['wallpaper','cursor'];
    const assetMimes={jpg:'image/jpeg',png:'image/png',webp:'image/webp',gif:'image/gif'};
    function validThemeName(raw){
        const name=String(raw??'').trim();
        if(!name||name.length>60)throw new Error('Nazwa motywu musi mieć od 1 do 60 znaków.');
        return name;
    }
    function requireOwner(who,gen){
        if(owner!==who||generation!==gen)throw new Error('Konto zmieniło się podczas operacji.');
    }
    function libraryConfig(raw,who){
        const s=clean(raw,who);
        // Do not share dormant or private active asset references with the theme.
        s.wallpaper_path=null;s.cursor_path=null;
        return s;
    }
    function assetChosen(settings,kind){
        return kind==='wallpaper'?isWall(settings.background):settings.cursor==='custom';
    }
    function validThemeAsset(row,kind,path){
        if(!themeUuid.test(row.id)||!themeUuid.test(row.owner_id)||typeof path!=='string')return false;
        const prefix=row.owner_id+'/'+row.id+'/';
        if(!path.startsWith(prefix))return false;
        const name=path.slice(prefix.length);
        return kind==='cursor'?name==='cursor.png':/^wallpaper[.](jpg|png|webp|gif)$/.test(name);
    }
    function librarySources(row){
        const settings=libraryConfig(row.settings,row.owner_id),sources={};
        for(const kind of assetKinds){
            if(!assetChosen(settings,kind))continue;
            const path=row[kind+'_path'];
            if(!validThemeAsset(row,kind,path))throw new Error('Motyw nie zawiera poprawnego pliku: '+(kind==='wallpaper'?'tapeta.':'kursor.'));
            sources[kind]={bucket:'site-theme-library-assets',path};
        }
        return {settings,sources};
    }
    function draftSources(settings,previews,who){
        const sources={};
        for(const kind of assetKinds){
            if(!assetChosen(settings,kind))continue;
            const local=previews[kind];
            if(local?.blob){sources[kind]=local;continue;}
            const path=settings[kind+'_path'];
            if(!ownPath(who,path,kind))throw new Error(kind==='wallpaper'?'Najpierw wybierz tapetę.':'Najpierw wybierz plik kursora.');
            sources[kind]={bucket:'site-theme-assets',path};
        }
        return sources;
    }
    async function themeAssetPayload(source,kind){
        if(!source)throw new Error('Brak pliku motywu.');
        let blob,ext;
        if(source.blob){blob=source.blob;ext=source.ext;}
        else{
            ext=String(source.path).split('.').pop();
            const {data,error}=await db.storage.from(source.bucket).download(source.path);
            if(error||!data)throw error||new Error('Nie udało się pobrać pliku motywu.');
            blob=data;
        }
        if(!assetMimes[ext]||(kind==='cursor'&&ext!=='png'))throw new Error('Nieobsługiwany format pliku motywu.');
        if(!blob?.size||blob.size>5*1024*1024)throw new Error('Nieprawidłowy rozmiar pliku motywu.');
        const actual=String(blob.type||'').split(';')[0].toLowerCase(),type=assetMimes[ext];
        if(actual&&actual!=='application/octet-stream'&&actual!==type)throw new Error('Format pliku nie zgadza się z motywem.');
        return {blob:blob.slice(0,blob.size,type),ext,type};
    }
    async function readThemeRow(id){
        const {data,error}=await db.from('site_theme_library').select(themeLibraryFields).eq('id',id).maybeSingle();
        if(error)throw error;
        if(!data)throw new Error('Ten motyw nie jest już dostępny.');
        return data;
    }
    async function cleanupLibraryAssets(who,id,paths){
        if(!paths.length)return;
        try{
            const {data,error}=await db.from('site_theme_library').select('wallpaper_path,cursor_path').eq('id',id).eq('owner_id',who).maybeSingle();
            if(error)return;
            const referenced=[data?.wallpaper_path,data?.cursor_path];
            const unused=paths.filter(path=>!referenced.includes(path));
            if(unused.length)await themeLibraryStorage().remove(unused);
        }catch{}
    }
    async function saveThemeSnapshot(name,settings,sources,who,gen){
        name=validThemeName(name);
        const snapshot=libraryConfig(settings,who);
        const id=crypto.randomUUID(),uploaded=[];
        const row={id,name,settings:snapshot,wallpaper_path:null,cursor_path:null};
        let confirmed=false;
        try{
            for(const kind of assetKinds){
                if(!assetChosen(snapshot,kind))continue;
                const file=await themeAssetPayload(sources[kind],kind);
                requireOwner(who,gen);
                const path=who+'/'+id+'/'+kind+'.'+file.ext;
                uploaded.push(path);
                const {error}=await themeLibraryStorage().upload(path,file.blob,{contentType:file.type,upsert:false});
                if(error)throw error;
                row[kind+'_path']=path;
            }
            requireOwner(who,gen);
            const {data,error}=await db.from('site_theme_library').insert(row).select('id').single();
            if(error)throw error;
            if(!data)throw new Error('Brak potwierdzenia zapisu motywu.');
            confirmed=true;
            return data.id;
        }catch(error){
            if(!confirmed)await cleanupLibraryAssets(who,id,uploaded);
            if(error.code==='23505')throw new Error('Masz już motyw o tej nazwie.');
            throw error;
        }
    }
    async function applyThemeSnapshot(row,who,gen){
        const {settings:next,sources}=librarySources(row);
        const previous={...saved},uploaded=[];
        let confirmed=false;
        try{
            for(const kind of assetKinds){
                if(!assetChosen(next,kind))continue;
                const file=await themeAssetPayload(sources[kind],kind);
                requireOwner(who,gen);
                // Copy to the viewer's own active-theme bucket, not the library.
                const path=who+'/'+kind+'-'+crypto.randomUUID()+'.'+file.ext;
                uploaded.push(path);
                const {error}=await storage().upload(path,file.blob,{contentType:file.type,upsert:false});
                if(error)throw error;
                next[kind+'_path']=path;
            }
            requireOwner(who,gen);
            const {data,error}=await db.from('site_preferences')
                .upsert({owner_id:who,settings:next},{onConflict:'owner_id'}).select('settings').single();
            if(error)throw error;
            if(!data)throw new Error('Brak potwierdzenia zastosowania motywu.');
            confirmed=true;
            requireOwner(who,gen);
            saved=clean(data.settings,who);
            const applied={...saved};
            for(const key of ['wallpaper_path','cursor_path'])if(previous[key]&&previous[key]!==applied[key])await cleanupIfUnused(previous[key],who);
            requireOwner(who,gen);
            return applied;
        }catch(error){
            if(!confirmed)for(const path of uploaded)await cleanupIfUnused(path,who);
            throw error;
        }
    }

    function showSettings(){
        ++settingsVersion;const view=settingsVersion;
        releasePreviews();formState=null;draft=null;root.replaceChildren();root.hidden=false;if(notice)notice.hidden=true;
        if(!owner||!loaded){root.textContent=loadError?'Nie udało się wczytać ustawień: '+loadError:'Wczytywanie ustawień...';if(loadError&&owner){const retry=btn('Spróbuj ponownie',true);retry.onclick=()=>loadOwner(owner);root.append(retry);}return;}
        const who=owner,gen=generation;draft={...saved};
        const active=()=>view===settingsVersion&&owner===who&&gen===generation&&!root.hidden;
        const form=el('form');const controls={};
        const status=el('p','gst-status');status.setAttribute('role','status');
        const section=(title)=>{const box=el('div','gst-section'),grid=el('div','gst-grid');box.append(el('h2','',title),grid);form.append(box);return grid;};
        const field=(parent,key,label,input,wide=false)=>{
            const box=el('label','gst-field'+(wide?' gst-wide':''));box.append(el('span','',label),input);parent.append(box);controls[key]=input;return box;
        };
        function select(parent,key,label,options,wide=false){
            const s=el('select');for(const [value,name] of Object.entries(options)){const op=el('option','',Array.isArray(name)?name[0]:name);op.value=value;s.append(op);}
            return field(parent,key,label,s,wide);
        }
        function color(parent,key,label){const input=el('input');input.type='color';return field(parent,key,label,input);}
        const grid=section('Motyw i kolory');
        select(grid,'mode','Motyw',modes,true);
        const presetRow=el('div','gst-actions gst-wide');
        for(const [key,name] of Object.entries({pink:'Różowy',lavender:'Lawenda',mint:'Mięta',blue:'Błękit',night:'Nocny'})){
            const b=btn(name);b.onclick=()=>previewPreset(presets[key]);presetRow.append(b);
        }
        grid.append(presetRow);
        const colors=el('div','gst-colors');
        color(colors,'accent','Kolor przewodni');color(colors,'menu','Tło menu');color(colors,'panel','Tło paneli');color(colors,'text','Tekst');color(colors,'headTop','Gradient – góra');color(colors,'headBottom','Gradient – dół');grid.append(colors);
        const seasonal=section('Motywy sezonowe');
        const seasonalRow=el('div','gst-season-grid');
        for(const {name,settings} of seasonalPresets){
            const b=btn(name);b.classList.add('gst-season-button');
            const dot=el('span','gst-season-swatch');dot.setAttribute('aria-hidden','true');
            dot.style.setProperty('--gst-season-head',settings.headTop);dot.style.setProperty('--gst-season-bg',settings.backgroundColor);
            b.prepend(dot);b.onclick=()=>previewPreset(settings,true);seasonalRow.append(b);
        }
        seasonal.append(seasonalRow);
        const bg=section('Tło strony');
        select(bg,'background','Sposób wyświetlania',backgrounds,true);
        const bgColor=color(bg,'backgroundColor','Kolor tła');
        const pattern=color(bg,'patternColor','Kolor wzoru');
        const wallpaperRow=el('div','gst-wide');
        const wallpaper=el('input');wallpaper.type='file';wallpaper.accept='image/jpeg,image/png,image/webp,image/gif';
        const wallpaperLabel=el('label','gst-field');wallpaperLabel.append(el('span','','Wgraj tapetę (do 5 MB)'),wallpaper);
        const wallpaperNote=el('p','gst-note');wallpaperRow.append(wallpaperLabel,wallpaperNote);bg.append(wallpaperRow);
        const look=section('Czcionka i kursor');
        select(look,'font','Czcionka',fonts);select(look,'cursor','Kursor',cursors);
        const cursorRow=el('div','gst-wide'),cursor=el('input');cursor.type='file';cursor.accept='image/png';
        const cursorLabel=el('label','gst-field');cursorLabel.append(el('span','','Wgraj kursor PNG (32 × 32 px)'),cursor);
        const cursorNote=el('p','gst-note');cursorRow.append(cursorLabel,cursorNote);look.append(cursorRow);
        const fx=section('Efekty');
        select(fx,'trail','Efekt kursora',effects);select(fx,'fall','Dekoracje tła',effects);
        const animations=el('input');animations.type='checkbox';controls.animations=animations;
        const check=el('label','gst-check gst-wide');check.append(animations,el('span','','Włącz animacje i animowane tapety'));fx.append(check);
        const actions=el('div','gst-actions'),save=btn('Zapisz wygląd ♡',true),reset=btn('Przywróć domyślny wygląd'),cancel=btn('Anuluj zmiany');
        save.type='submit';actions.append(save,reset,cancel);form.append(actions,status);root.append(form);
        formState={wallpaperPreview:null,cursorPreview:null,wallpaperSeq:0,cursorSeq:0,wallpaperPreparing:false,cursorPreparing:false};
        const state=formState;
        function previewPreset(preset,seasonal=false){
            if(!active()||saveBusy)return;
            state.wallpaperSeq++;state.wallpaperPreparing=false;
            if(state.wallpaperPreview)URL.revokeObjectURL(state.wallpaperPreview.url);
            state.wallpaperPreview=null;wallpaper.value='';
            const keys=['mode','accent','menu','panel','text','headTop','headBottom','background','backgroundColor','patternColor'];
            if(seasonal)keys.push('trail','fall');
            for(const k of keys)draft[k]=preset[k];
            // Keep the user's font, cursor and reduced-motion/animation preference.
            fill();displayed();status.textContent='Podgląd motywu. Zapisz wygląd, aby zachować, lub dodaj go do swoich motywów.';
        }
        function discardPreviews(){state.wallpaperSeq++;state.cursorSeq++;state.wallpaperPreparing=false;state.cursorPreparing=false;releasePreviews();wallpaper.value='';cursor.value='';}
        function fill(){
            for(const [key,input] of Object.entries(controls))if(input.type==='checkbox')input.checked=draft[key];else input.value=String(draft[key]);
            sync();
        }
        function sync(){
            save.disabled=saveBusy||state.wallpaperPreparing||state.cursorPreparing;
            saveSnapshotButton.disabled=save.disabled;
            colors.hidden=draft.mode==='original';bgColor.hidden=draft.background==='original'&&draft.mode==='original';
            pattern.hidden=!['dots','grid'].includes(draft.background)&&!(draft.mode!=='original'&&draft.background==='original');
            wallpaperRow.hidden=!isWall(draft.background);cursorRow.hidden=draft.cursor!=='custom';
            wallpaperNote.textContent=state.wallpaperPreview?'Nowa tapeta w podglądzie.':draft.wallpaper_path?'Tapeta jest już zapisana. Wgraj nową, aby ją zastąpić.':'Wybierz plik tapety.';
            cursorNote.textContent=state.cursorPreview?'Nowy kursor w podglądzie.':draft.cursor_path?'Własny kursor jest zapisany.':'Wybierz obraz PNG.';
        }
        function read(){
            const next={...draft};for(const [key,input] of Object.entries(controls))next[key]=input.type==='checkbox'?input.checked:input.value;
            return clean(next,who);
        }
        form.addEventListener('input',event=>{
            if(saveBusy||!active()||event.target===wallpaper||event.target===cursor)return;
            const previousMode=draft.mode;
            draft=read();
            if(event.target===controls.mode && draft.mode!==previousMode && (draft.mode==='dark'||(draft.mode==='light'&&previousMode==='dark'))){
                const preset=draft.mode==='dark'?presets.night:presets.pink;
                for(const k of ['accent','menu','panel','text','headTop','headBottom'])draft[k]=preset[k];
                if(draft.background==='original'||draft.background==='dots'||draft.background==='grid'){draft.backgroundColor=preset.backgroundColor;draft.patternColor=preset.patternColor;}
                fill();
            }else sync();
            displayed();status.textContent='';
        });
        async function preview(kind,input){
            const seq=++state[kind+'Seq'];
            if(!input.files[0])return;
            state[kind+'Preparing']=true;sync();status.textContent='Przygotowywanie pliku...';
            try{
                const p=await prepare(input.files[0],kind);
                if(!active()||seq!==state[kind+'Seq'])return;
                const old=state[kind+'Preview'];if(old)URL.revokeObjectURL(old.url);
                state[kind+'Preview']={...p,url:URL.createObjectURL(p.blob)};sync();displayed();status.textContent='Podgląd gotowy. Zapisz wygląd, aby zachować.';
            }catch(error){if(active()&&seq===state[kind+'Seq']){input.value='';status.textContent='Nie udało się przygotować pliku: '+(error.message||'błąd');}}
            finally{if(active()&&seq===state[kind+'Seq']){state[kind+'Preparing']=false;sync();}}
        }
        wallpaper.onchange=()=>preview('wallpaper',wallpaper);cursor.onchange=()=>preview('cursor',cursor);
        reset.onclick=()=>{discardPreviews();draft={...defaults};fill();displayed();status.textContent='Domyślny wygląd w podglądzie. Zapisz, aby zachować.';};
        cancel.onclick=()=>{discardPreviews();draft={...saved};fill();displayed();status.textContent='Przywrócono zapisany wygląd.';};
        const myThemeBox=el('section','gst-section'),sharedThemeBox=el('section','gst-section');
        const myThemeList=el('div','gst-library-list'),sharedThemeList=el('div','gst-library-list');
        const themeStatus=el('p','gst-status');themeStatus.setAttribute('role','status');
        const newThemeName=el('input');newThemeName.type='text';newThemeName.maxLength=60;
        newThemeName.placeholder='Np. Pink nightmare';newThemeName.setAttribute('aria-label','Nazwa nowego motywu');
        const saveSnapshotButton=btn('Zapisz jako motyw ♡',true);
        const newThemeEntry=el('div','gst-library-entry');
        const nameField=el('label','gst-field');nameField.append(el('span','','Nazwa motywu'),newThemeName);
        newThemeEntry.append(nameField,saveSnapshotButton);
        const mineHeader=el('div','gst-library-header');
        const reloadButton=btn('↻ Odśwież');
        mineHeader.append(el('h2','','Moje motywy'),reloadButton);
        myThemeBox.append(mineHeader,newThemeEntry,myThemeList,themeStatus);
        sharedThemeBox.append(el('h2','','Biblioteka motywów'),sharedThemeList);
        root.prepend(myThemeBox,sharedThemeBox);
        let libraryReadVersion=0,libraryRows=[],libraryNames=new Map();

        function themeMessage(value){if(active())themeStatus.textContent=value;}
        function makeSwatch(row){
            const s=libraryConfig(row.settings,row.owner_id);
            const swatch=el('div','gst-library-preview');
            swatch.setAttribute('aria-hidden','true');
            for(const [key,value] of Object.entries({accent:s.accent,bg:s.backgroundColor,top:s.headTop,bottom:s.headBottom,menu:s.menu,panel:s.panel}))
                swatch.style.setProperty('--gst-preview-'+key,value);
            const head=el('div','gst-library-preview-head'),body=el('div','gst-library-preview-body');
            body.append(el('span'),el('span'));swatch.append(head,body);return swatch;
        }
        async function reloadLibrary(){
            const version=++libraryReadVersion;
            if(!active())return false;
            reloadButton.disabled=true;
            try{
                const [themes,members]=await Promise.all([
                    db.from('site_theme_library').select(themeLibraryFields).order('created_at',{ascending:false}),
                    db.from('profiles').select('id,nickname')
                ]);
                if(!active()||version!==libraryReadVersion)return false;
                if(themes.error)throw themes.error;
                libraryRows=themes.data||[];
                libraryNames=new Map((members.error?[]:members.data||[]).map(row=>[row.id,row.nickname]));
                renderLibrary();
                return true;
            }catch(error){
                if(active()&&version===libraryReadVersion)themeMessage('Nie udało się wczytać biblioteki: '+error.message);
                return false;
            }finally{
                if(active()&&version===libraryReadVersion)reloadButton.disabled=saveBusy;
            }
        }
        function busyNow(){return !active()||saveBusy||state.wallpaperPreparing||state.cursorPreparing;}
        async function libraryOperation(task){
            if(busyNow())return;
            const locked=[...root.querySelectorAll('button,input,select')];
            saveBusy=true;locked.forEach(n=>n.disabled=true);themeMessage('Zapisywanie…');
            try{
                const message=await task();
                if(active()){
                    const refreshed=await reloadLibrary();
                    themeMessage(refreshed?message:message+' Nie udało się odświeżyć biblioteki.');
                }
            }catch(error){
                themeMessage('Nie udało się wykonać operacji: '+(error.code==='23505'?'Masz już motyw o tej nazwie.':error.message||'błąd'));
            }finally{
                if(owner===who&&generation===gen)saveBusy=false;
                if(active()){
                    locked.forEach(n=>n.disabled=false);
                    root.querySelectorAll('.gst-library-card button').forEach(n=>n.disabled=false);
                    reloadButton.disabled=false;sync();
                }else if(owner===who&&generation===gen&&!root.hidden&&menu.classList.contains('active'))showSettings();
            }
        }
        function makeThemeCard(row,mine){
            const card=el('article','gst-library-card'),info=el('div'),buttons=el('div','gst-actions');
            const title=el('div','gst-library-name',row.name);
            const parts=[mine?(row.shared?'Udostępniony':'Prywatny'):'Od: '+(libraryNames.get(row.owner_id)||'Użytkowniczka')];
            if(row.wallpaper_path)parts.push('Tapeta');
            if(row.cursor_path)parts.push('Kursor PNG');
            info.append(title,el('div','gst-note',parts.join(' · ')));
            if(mine){
                const use=btn('Użyj motywu',true);
                use.onclick=()=>{
                    if(busyNow())return;
                    const dirty=JSON.stringify(read())!==JSON.stringify(clean(saved,who))||!!state.wallpaperPreview||!!state.cursorPreview;
                    if(dirty&&!confirm('Masz niezapisane zmiany. Zastosować motyw i odrzucić bieżący podgląd?'))return;
                    libraryOperation(async()=>{
                        const latest=await readThemeRow(row.id);
                        if(latest.owner_id!==who)throw new Error('Najpierw skopiuj ten motyw do swojej kolekcji.');
                        await applyThemeSnapshot(latest,who,gen);
                        requireOwner(who,gen);
                        if(active()){discardPreviews();draft={...saved};fill();status.textContent='';}
                        await downloadAssets(saved,who,gen);
                        if(owner===who&&generation===gen)displayed();
                        return 'Motyw zastosowany ♡';
                    });
                };
                const share=btn(row.shared?'Cofnij udostępnianie':'Udostępnij');
                share.onclick=()=>{
                    if(busyNow())return;
                    if(row.shared){
                        if(!confirm('Cofnąć udostępnianie? Wcześniej utworzone kopie pozostaną u pozostałych osób.'))return;
                    }else if(!confirm('Udostępnić motyw'+(row.wallpaper_path||row.cursor_path?' razem z jego tapetą/kursorem':'')+'? Pozostałe użytkowniczki będą mogły go skopiować.'))return;
                    libraryOperation(async()=>{
                        const {error}=await db.from('site_theme_library').update({shared:!row.shared}).eq('id',row.id).eq('owner_id',who).select('id').single();
                        if(error)throw error;
                        return row.shared?'Udostępnianie cofnięte.':'Motyw udostępniony ♡';
                    });
                };
                const rename=btn('Zmień nazwę');
                rename.onclick=()=>{
                    if(busyNow())return;
                    const name=prompt('Nowa nazwa motywu:',row.name);
                    if(name===null)return;
                    libraryOperation(async()=>{
                        const {error}=await db.from('site_theme_library').update({name:validThemeName(name)}).eq('id',row.id).eq('owner_id',who).select('id').single();
                        if(error)throw error;
                        return 'Nazwa zmieniona.';
                    });
                };
                const remove=btn('Usuń');
                remove.onclick=()=>{
                    if(busyNow()||!confirm('Usunąć zapisany motyw? Aktualny wygląd i wcześniej utworzone kopie pozostaną bez zmian.'))return;
                    libraryOperation(async()=>{
                        const latest=await readThemeRow(row.id);
                        if(latest.owner_id!==who)throw new Error('To nie jest Twój motyw.');
                        const {error}=await db.from('site_theme_library').delete().eq('id',latest.id).eq('owner_id',who).select('id').single();
                        if(error)throw error;
                        const paths=assetKinds.map(kind=>validThemeAsset(latest,kind,latest[kind+'_path'])?latest[kind+'_path']:null).filter(Boolean);
                        if(paths.length){
                            try{const result=await themeLibraryStorage().remove(paths);if(result.error)throw result.error;}
                            catch{return 'Motyw usunięty, ale nie udało się posprzątać jego plików.';}
                        }
                        return 'Motyw usunięty.';
                    });
                };
                buttons.append(use,share,rename,remove);
            }else{
                const copy=btn('Skopiuj do moich motywów',true);
                copy.onclick=()=>{
                    if(busyNow())return;
                    const name=prompt('Nazwa Twojej kopii:',String(row.name).slice(0,51)+' (kopia)');
                    if(name===null)return;
                    libraryOperation(async()=>{
                        const latest=await readThemeRow(row.id);
                        if(!latest.shared||latest.owner_id===who)throw new Error('Ten motyw nie jest już udostępniony.');
                        const {settings,sources}=librarySources(latest);
                        await saveThemeSnapshot(name,settings,sources,who,gen);
                        return 'Kopia zapisana w Twoich motywach ♡';
                    });
                };
                buttons.append(copy);
            }
            info.append(buttons);card.append(makeSwatch(row),info);
            return card;
        }
        function renderLibrary(){
            const mine=libraryRows.filter(row=>row.owner_id===who);
            const shared=libraryRows.filter(row=>row.shared&&row.owner_id!==who);
            myThemeList.replaceChildren();
            sharedThemeList.replaceChildren();
            if(!mine.length)myThemeList.append(el('p','gst-note','Nie masz jeszcze zapisanych motywów.'));
            if(!shared.length)sharedThemeList.append(el('p','gst-note','Nie ma jeszcze udostępnionych motywów od pozostałych użytkowniczek.'));
            mine.forEach(row=>myThemeList.append(makeThemeCard(row,true)));
            shared.forEach(row=>sharedThemeList.append(makeThemeCard(row,false)));
        }
        function saveCurrentAsTheme(){
            if(busyNow())return;
            const settings=read();
            const name=newThemeName.value;
            // Keep Blob references even if the user leaves this page during copying.
            const previews={wallpaper:state.wallpaperPreview,cursor:state.cursorPreview};
            libraryOperation(async()=>{
                const sources=draftSources(settings,previews,who);
                await saveThemeSnapshot(name,settings,sources,who,gen);
                if(active())newThemeName.value='';
                return 'Motyw zapisany w kolekcji ♡';
            });
        }
        saveSnapshotButton.onclick=saveCurrentAsTheme;
        newThemeName.addEventListener('keydown',event=>{if(event.key==='Enter'){event.preventDefault();saveCurrentAsTheme();}});
        reloadButton.onclick=()=>{if(!busyNow()){themeMessage('');reloadLibrary();}};
        myThemeList.append(el('p','gst-note','Wczytywanie motywów…'));
        reloadLibrary();

        form.onsubmit=async event=>{
            event.preventDefault();if(!active()||saveBusy||state.wallpaperPreparing||state.cursorPreparing)return;
            const next=read();
            if(isWall(next.background)&&!state.wallpaperPreview&&!next.wallpaper_path){status.textContent='Najpierw wybierz tapetę.';return;}
            if(next.cursor==='custom'&&!state.cursorPreview&&!next.cursor_path){status.textContent='Najpierw wybierz obraz PNG.';return;}
            // Zwykła zmiana tła/kursora nie kasuje zapisanych plików. Reset do domyślnych usuwa ich referencje.
            const locked=Array.from(root.querySelectorAll('button,input,select'));locked.forEach(n=>n.disabled=true);saveBusy=true;status.textContent='Zapisywanie...';
            const uploaded=[];const previous={...saved};let confirmed=false;
            try{
                for(const kind of ['wallpaper','cursor']){
                    const chosen=kind==='wallpaper'?isWall(next.background):next.cursor==='custom';
                    const p=state[kind+'Preview'];if(!chosen||!p)continue;
                    const path=who+'/'+kind+'-'+crypto.randomUUID()+'.'+p.ext;
                    uploaded.push(path);
                    const {error}=await storage().upload(path,p.blob,{contentType:p.type,upsert:false});
                    if(error)throw error;next[kind+'_path']=path;
                    if(owner!==who||generation!==gen)throw new Error('Konto zmieniło się podczas zapisu.');
                }
                if(owner!==who||generation!==gen)throw new Error('Konto zmieniło się podczas zapisu.');
                const {data:updated,error}=await db.from('site_preferences').upsert({owner_id:who,settings:next},{onConflict:'owner_id'}).select('settings').single();
                if(error)throw error;if(!updated)throw new Error('Brak potwierdzenia zapisu.');
                confirmed=true;
                if(owner===who&&generation===gen){
                    saved=clean(updated.settings,who);
                    if(active()){
                        discardPreviews();draft={...saved};fill();
                        status.textContent='Wygląd zapisany ♡';
                    }
                    // Nie usuwaj wcześniejszych plików, dopóki serwer nie potwierdzi zapisu.
                    for(const k of ['wallpaper_path','cursor_path'])if(previous[k]&&previous[k]!==saved[k])await cleanupIfUnused(previous[k],who);
                    await downloadAssets(saved,who,gen);
                    if(!active()&&!root.hidden&&menu.classList.contains('active')&&owner===who&&generation===gen)showSettings();
                    displayed();
                }
            }catch(error){
                if(!confirmed)for(const path of uploaded)await cleanupIfUnused(path,who);
                if(active())status.textContent='Nie udało się zapisać wyglądu: '+(error.message||'błąd');
            }finally{
                if(owner===who&&generation===gen)saveBusy=false;
                if(active()){locked.forEach(n=>n.disabled=false);sync();}
            }
        };
        fill();displayed();
    }

    menu.addEventListener('click',showSettings);
    document.querySelectorAll('nav button').forEach(button=>{if(button!==menu)button.addEventListener('click',hideSettings);});
    db.auth.onAuthStateChange((_event,session)=>{authSeen=true;const id=session?.user?.id||null,version=++authVersion;setTimeout(()=>{if(version===authVersion)loadOwner(id);},0);});
    db.auth.getSession().then(({data})=>{if(!authSeen)loadOwner(data?.session?.user?.id||null);}).catch(()=>{});
})();
