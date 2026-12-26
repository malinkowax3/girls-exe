
(() => {
    const profileButton =
        document.querySelector('button[data-page="Profile"]');

    const content =
        document.querySelector("#subpage .panel-content");

    const notice = content.querySelector(".notice");

    const profile = document.createElement("div");
    profile.hidden = true;
    content.appendChild(profile);

    const style = document.createElement("style");

    style.textContent = `
        body.girls-profile-page-background {
            background-color: var(--girls-profile-page-color, #ffe4f2) !important;
            background-image: var(--girls-profile-wallpaper, none) !important;
            background-size: auto !important;
            background-repeat: no-repeat !important;
            background-position: center !important;
            background-attachment: fixed !important;
        }

        body.girls-profile-page-background.girls-profile-page-cover {
            background-size: cover !important;
        }

        body.girls-profile-page-background.girls-profile-page-tile {
            background-repeat: repeat !important;
            background-position: left top !important;
        }

        .profile-page-background-settings {
            min-width: 0;
            border: 1px solid #d78ab6;
            padding: 12px;
            margin: 20px 0;
            background: #fff5fb;
        }

        .profile-page-background-settings legend {
            color: #c52380;
            font-weight: bold;
            padding: 0 6px;
        }

        .profile-page-background-settings label {
            display: block;
            margin: 10px 0;
            font-weight: bold;
        }

        .profile-page-background-settings select,
        .profile-page-background-settings input[type="file"] {
            display: block;
            margin: 6px 0;
            max-width: 100%;
            font: inherit;
        }

        .profile-page-background-settings select {
            width: 100%;
            color: #632344;
            background: white;
            border: 1px solid #d78ab6;
            padding: 8px;
        }

        .profile-page-background-settings input[type="color"] {
            display: block;
            width: 80px;
            height: 40px;
            margin-top: 6px;
        }

        #profile-page-background-save {
            color: white;
            background: #c52380;
            border: 0;
            padding: 9px 14px;
            font: inherit;
            font-weight: bold;
            cursor: pointer;
        }

        #profile-page-background-save:disabled {
            opacity: .6;
            cursor: wait;
        }

        #profile-page-background-status {
            color: #a51f6b;
            overflow-wrap: anywhere;
        }

        .profile-page-background-settings [hidden] {
            display: none !important;
        }

        .profile-page-background-settings p {
            color: #8d5d78;
            font-size: 12px;
            line-height: 1.5;
            margin: 8px 0;
        }

        .profile-layout {
            display: grid;
            grid-template-columns: minmax(0, 1fr) minmax(0, 1.4fr);
            gap: 20px;
            align-items: start;
        }

        .profile-picture {
            width: 100%;
            aspect-ratio: 1;
            object-fit: cover;
            border: 2px solid #d78ab6;
        }

        .profile-heading {
            background: #f5cce3;
            padding: 10px;
            margin-bottom: 12px;
            font-weight: bold;
        }

        .profile-row {
    background: #fff0f8;
    padding: 8px 10px;
    margin-bottom: 6px;
    line-height: 1.5;
    overflow-wrap: anywhere;
    white-space: normal;
}

#profile-bio {
    white-space: pre-wrap;
}
        }

        .profile-nickname {
            color: #c52380;
            font-size: 26px;
            margin-bottom: 20px;
            overflow-wrap: anywhere;
        }

        .profile-divider {
            color: #d78ab6;
            text-align: center;
            margin: 20px 0;
        }

        @media (max-width: 650px) {
            .profile-layout {
                grid-template-columns: 1fr;
            }
        }
    `;

    document.head.appendChild(style);
    // GIRLS.EXE — rozbudowana personalizacja (bez zewnętrznych fontów i kodu CSS użytkownika).
    profile.id = 'girls-profile-content';
    const appearanceCss = document.createElement('style');
    appearanceCss.textContent = `
      body.girls-profile-font #girls-profile-content { font-family:var(--girls-p-font) !important; }
      body.girls-profile-font #subpage > .panel > .panel-title,
      body.girls-profile-font #girls-profile-content :is(button,input,textarea,select) { font-family:var(--girls-p-font) !important; }
      body.girls-profile-colors #subpage > .panel { background:var(--girls-p-outer) !important; }
      body.girls-profile-colors #girls-profile-content :is(.profile-layout,.girls-profile-box) { background:var(--girls-p-panel) !important; }
      body.girls-profile-colors #girls-profile-content .profile-row { background:var(--girls-p-row) !important; }
      body.girls-profile-colors #girls-profile-content .profile-heading { background:var(--girls-p-heading) !important; color:var(--girls-p-heading-text) !important; }
      body.girls-profile-colors #girls-profile-content .panel-title,
      body.girls-profile-colors #subpage > .panel > .panel-title { background:var(--girls-p-main-heading) !important; color:var(--girls-p-main-heading-text) !important; }
      body.girls-profile-frame #subpage > .panel,
      body.girls-profile-frame #girls-profile-content .girls-profile-box { border:var(--girls-p-border-size) var(--girls-p-border-style) var(--girls-p-border-color) !important; border-radius:var(--girls-p-radius) !important; }
      body.girls-profile-frame #girls-profile-content :is(.profile-heading,.profile-row) { border-radius:var(--girls-p-radius) !important; }
      body.girls-profile-avatar #girls-profile-content .profile-picture { border:var(--girls-p-avatar-width) var(--girls-p-avatar-style) var(--girls-p-avatar-color) !important; border-radius:var(--girls-p-avatar-radius) !important; box-shadow:var(--girls-p-avatar-shadow) !important; }
      body.girls-profile-cursor { cursor:var(--girls-p-cursor) !important; }
      body.girls-profile-cursor #subpage button,body.girls-profile-cursor #subpage a { cursor:var(--girls-p-cursor) !important; }
      #girls-profile-content .girls-p-status { color:inherit; font-size:13px; overflow-wrap:anywhere; margin:6px 0 15px; line-height:1.45; }
      #girls-profile-content .girls-p-customize, #girls-profile-content .girls-p-quiet, #girls-profile-content .girls-profile-theme-button { background:white;color:#c52380;border:1px solid #d78ab6;padding:10px 12px;font:inherit;cursor:pointer;margin:0 6px 15px 0; }
      #girls-profile-content .girls-p-form { color:#632344 !important; font:13px Verdana,Arial,sans-serif !important; border:1px solid #d78ab6;background:#fff5fb;padding:14px;margin:0 0 16px; }
      #girls-profile-content .girls-p-form [hidden],#girls-profile-content .girls-profile-theme-hidden{ display:none !important; }
      #girls-profile-content .girls-p-form h3 { margin:0 0 12px;color:#a5206c;font-size:15px; }
      #girls-profile-content .girls-p-grid { display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px; }
      #girls-profile-content .girls-p-field { display:flex;flex-direction:column;gap:6px;min-width:0;font-weight:bold; }
      #girls-profile-content .girls-p-full { grid-column:1/-1; }
      #girls-profile-content .girls-p-check { display:flex;flex-direction:row;align-items:center;gap:7px; }
      #girls-profile-content .girls-p-check input { accent-color:#c52380;width:18px;height:18px;margin:0; }
      #girls-profile-content .girls-p-field select,#girls-profile-content .girls-p-field input[type=text] { padding:9px;border:1px solid #d78ab6;background:white;color:#632344;min-width:0;width:100%;font:inherit !important; }
      #girls-profile-content .girls-p-field input[type=color] { display:block;width:100%;height:38px;max-width:100px;border:1px solid #d78ab6;background:white; }
      #girls-profile-content .girls-p-field input[type=range] { width:100%;accent-color:#c52380; }
      #girls-profile-content .girls-p-note { color:#89647a;font-size:11px;line-height:1.55;margin:5px 0; }
      #girls-profile-content .girls-p-actions { display:flex;flex-wrap:wrap;gap:7px;margin-top:12px; }
      #girls-profile-content .girls-p-form button { color:#c52380;background:white;border:1px solid #c52380;padding:9px 12px;cursor:pointer;font:inherit !important; }
      #girls-profile-content .girls-p-form button.girls-p-save { background:#c52380;color:white;font-weight:bold; }
      #girls-profile-content .girls-p-form button:disabled { opacity:.5;cursor:default; }
      #girls-profile-content .girls-p-feedback { color:#a51b69;margin:8px 0 0;overflow-wrap:anywhere; }
      #girls-profile-content .girls-p-feedback:empty { display:none; }
      #girls-profile-content .girls-p-color-fields { display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:9px; }
      #girls-profile-content .girls-p-preview { border:1px solid #d78ab6;background:white;padding:10px;display:grid;grid-template-columns:58px minmax(0,1fr);align-items:center;gap:10px;overflow-wrap:anywhere; }
      #girls-profile-content .girls-p-preview-avatar { width:58px;height:58px;display:grid;place-items:center;background:#f9d1e8;font-size:26px; }
      #girls-profile-content .girls-p-preview-title { padding:6px 8px;font-weight:bold; }
      #girls-profile-content .girls-p-preview-row { padding:6px 8px;margin-top:5px; }
      .girls-p-particles { position:fixed;inset:0;z-index:90;pointer-events:none;overflow:hidden; }
      .girls-p-particle { position:absolute;pointer-events:none;user-select:none;line-height:1;color:#e756a0;text-shadow:0 0 4px #fff; }
      .girls-p-fall { top:-45px;animation:girls-p-fall var(--girls-p-duration,12s) linear infinite; }
      .girls-p-trail { animation:girls-p-trail 850ms ease-out forwards; }
      @keyframes girls-p-fall { 0% {transform:translate(0,-35px) rotate(0deg);opacity:0;} 10% {opacity:.72;} 90% {opacity:.72;} 100% {transform:translate(45px,calc(100vh + 75px)) rotate(90deg);opacity:0;} }
      @keyframes girls-p-trail { from {opacity:.9;transform:translate(-50%,-50%) scale(1);} to {opacity:0;transform:translate(-50%,-85px) scale(.5);} }
      @media (prefers-reduced-motion:reduce) { .girls-p-particles { display:none !important; } }
      @media(max-width:540px) { #girls-profile-content .girls-p-grid,#girls-profile-content .girls-p-color-fields { grid-template-columns:1fr; } }
    `;
    document.head.appendChild(appearanceCss);
    const guestSocialCss = document.createElement('style');
    guestSocialCss.textContent = `
      #girls-profile-content .gb-social{
        --gb-card:var(--girls-p-row,var(--gst-tint,#fff0f8));
        --gb-panel:var(--girls-p-panel,var(--gst-surface,#fff));
        --gb-border:var(--girls-p-border-color,var(--gst-border,#ecc0d9));
        --gb-text:var(--gst-text,#632344);
        --gb-accent:var(--gst-accent,#c52380);
        --gb-accenttext:var(--gst-accenttext,#a5206c);
        --gr-surface:var(--gb-panel);--gr-border:var(--gb-border);
        --gr-accenttext:var(--gb-accenttext);--gr-accent:var(--gb-accent);
        --gr-tint:var(--gb-card);
        color:var(--gb-text);background:var(--gb-panel);min-width:0;
        border-color:var(--gb-border)!important;
      }
      #girls-profile-content .gb-body{padding:15px}
      #girls-profile-content .gb-social textarea{width:100%;min-height:78px;border:1px solid var(--gb-border);background:var(--gb-panel);color:var(--gb-text);font:inherit;padding:10px;resize:vertical;}
      #girls-profile-content .gb-primary,#girls-profile-content .gb-btn{font:inherit;padding:7px 10px;min-height:32px;border:1px solid var(--gb-border);background:var(--gb-panel);color:var(--gb-accenttext);cursor:pointer;border-radius:var(--gst-s-control-r,0px);}
      #girls-profile-content .gb-primary{background:var(--gb-accent);color:var(--gst-onaccent,#fff);font-weight:bold;margin-top:8px;}
      #girls-profile-content .gb-social button:disabled{opacity:.55;cursor:default}
      #girls-profile-content .gb-entry{background:var(--gb-card);border:1px solid var(--gb-border);border-radius:var(--gst-s-card-r,0px);padding:12px;margin-top:10px;overflow-wrap:anywhere;}
      #girls-profile-content .gb-entry-head{display:flex;align-items:baseline;gap:4px 10px;flex-wrap:wrap}
      #girls-profile-content .gb-author{color:var(--gb-accenttext)}
      #girls-profile-content .gb-date{font-size:11px;color:var(--gst-muted,#89647a)}
      #girls-profile-content .gb-message{white-space:pre-wrap;overflow-wrap:anywhere;margin:9px 0;line-height:1.5}
      #girls-profile-content .gb-actions{display:flex;align-items:center;flex-wrap:wrap;gap:5px;margin-top:7px;}
      #girls-profile-content .gb-replies{margin:10px 0 0 12px;border-left:2px solid var(--gb-border);padding-left:10px}
      #girls-profile-content .gb-reply{background:var(--gb-panel);border:1px solid var(--gb-border);border-radius:var(--gst-s-card-r,0px);padding:9px;margin:6px 0}
      #girls-profile-content .gb-reply-form{padding:10px 0 0 12px}
      #girls-profile-content .gb-photo-controls{display:flex;flex-wrap:wrap;align-items:center;gap:7px;margin:8px 0;}
      #girls-profile-content .gb-photo-controls input{font:inherit;max-width:100%;min-width:0;}
      #girls-profile-content .gb-photo{display:block;width:auto;max-width:100%;max-height:300px;object-fit:contain;margin:8px 0;border:1px solid var(--gb-border);border-radius:var(--gst-s-card-r,0px);}
      #girls-profile-content .gb-photo-preview{max-height:130px;}
      #girls-profile-content .gb-photo-status{font-size:12px;overflow-wrap:anywhere;margin:5px 0;}
      #girls-profile-content .gb-social #guestbook-status{font-size:12px;overflow-wrap:anywhere;}
      #girls-profile-content .gb-social #guestbook-status:empty{display:none;}
      #girls-profile-content .gb-social [hidden]{display:none!important}
      @media(max-width:500px){
        #girls-profile-content .gb-body{padding:10px}
        #girls-profile-content .gb-entry{padding:9px}
        #girls-profile-content .gb-replies{margin-left:5px;padding-left:7px}
      }
    `;
    document.head.appendChild(guestSocialCss);


    const appearanceFonts = {
        default: ['Domyślna', 'Verdana, Arial, sans-serif'],
        arial: ['Arial','Arial, sans-serif'], tahoma:['Tahoma','Tahoma, sans-serif'],
        trebuchet:['Trebuchet MS','"Trebuchet MS", sans-serif'], georgia:['Georgia','Georgia, serif'],
        times:['Times New Roman','"Times New Roman", serif'], courier:['Courier New','"Courier New", monospace'],
        comic:['Comic Sans MS','"Comic Sans MS", cursive'], impact:['Impact','Impact, fantasy'],
        palatino:['Palatino','"Palatino Linotype", Palatino, serif'], lucida:['Lucida Console','"Lucida Console", monospace'],
        calibri:['Calibri','Calibri, sans-serif'], century:['Century Gothic','"Century Gothic", sans-serif'],
        segoe:['Segoe UI','"Segoe UI", sans-serif']
    };
    const appearanceFrames = {
        default:['Domyślne','solid','1px','0px'],
        rounded:['Zaokrąglone','solid','2px','12px'],
        dotted:['Kropkowane','dotted','2px','4px'],
        dashed:['Przerywane','dashed','2px','4px'],
        double:['Podwójne','double','4px','3px'],
        thick:['Grube','solid','4px','0px']
    };
    const appearanceAvatars = {
        default:['Domyślna','2px','solid','0px','none'],
        round:['Okrągła','3px','solid','50%','none'],
        roundcorners:['Zaokrąglona','3px','solid','16px','none'],
        polaroid:['Polaroid','8px','solid','0px','3px 4px 0 #e7bfd5'],
        double:['Podwójna','6px','double','4px','none'],
        glow:['Poświata','3px','solid','8px','0 0 14px 5px var(--girls-p-avatar-color)']
    };
    const appearanceCursors = {default:'Domyślny',heart:'Różowe serduszko',star:'Gwiazdka',bow:'Kokardka',sparkle:'Iskierka',cross:'Krzyżyk',custom:'Własny PNG'};
    const appearanceEffects = {none:'Brak',hearts:'Serduszka',stars:'Gwiazdki',sparkles:'Brokat',snow:'Płatki śniegu',bows:'Kokardki'};
    const appearanceDefaults = {font:'default',customColors:false,panel:'#fff0f8',heading:'#c52380',headingText:'#ffffff',opacity:100,frame:'default',border:'#d78ab6',avatar:'default',avatarColor:'#c52380',cursor:'default',trail:'none',fall:'none',status:''};
    const appearanceClasses=['girls-profile-font','girls-profile-colors','girls-profile-frame','girls-profile-avatar','girls-profile-cursor'];
    const appearanceVars=['font','outer','panel','row','heading','heading-text','main-heading','main-heading-text','border-size','border-style','border-color','radius','avatar-width','avatar-style','avatar-radius','avatar-color','avatar-shadow','cursor'];
    const ownKey=(obj,key,fallback)=>typeof key==='string' && Object.prototype.hasOwnProperty.call(obj,key)?key:fallback;
    function appearanceHex(value,fallback){return typeof value==='string'&&/^#[a-f0-9]{6}$/i.test(value)?value.toLowerCase():fallback;}
    function appearanceClean(value){
        const src=value&&typeof value==='object'&&!Array.isArray(value)?value:{};
        const d=appearanceDefaults;
        const opacity=typeof src.opacity==='number'&&Number.isFinite(src.opacity)?Math.max(50,Math.min(100,Math.round(src.opacity))):100;
        return {font:ownKey(appearanceFonts,src.font,d.font),customColors:src.customColors===true,
            panel:appearanceHex(src.panel,d.panel),heading:appearanceHex(src.heading,d.heading),headingText:appearanceHex(src.headingText,d.headingText),opacity,
            frame:ownKey(appearanceFrames,src.frame,d.frame),border:appearanceHex(src.border,d.border),
            avatar:ownKey(appearanceAvatars,src.avatar,d.avatar),avatarColor:appearanceHex(src.avatarColor,d.avatarColor),
            cursor:ownKey(appearanceCursors,src.cursor,d.cursor),trail:ownKey(appearanceEffects,src.trail,d.trail),
            fall:ownKey(appearanceEffects,src.fall,d.fall),status:typeof src.status==='string'?src.status.trim().slice(0,100):''};
    }
    const pNode=(tag,cls,text)=>{const n=document.createElement(tag);if(cls)n.className=cls;if(text!==undefined)n.textContent=text;return n;};
    function pButton(text,cls=''){const n=pNode('button',cls,text);n.type='button';return n;}
    const pMedia=window.matchMedia('(prefers-reduced-motion: reduce)');
    let pQuiet=false;
    try{pQuiet=localStorage.getItem('girls-profile-effects-off')==='1';}catch{}
    let pParticles=null,pPointer=null,pMotionToggle=null,pStatus=null;
    const pTimers=new Set();
    const pCursorCache=new Map();
    let dCursorImage=null,dHasGif=false,dAppearance=null;
    function pCursor(key){
        if(key==='custom')return dCursorImage?'url("'+dCursorImage+'") 0 0, auto':'auto';
        if(key==='cross')return 'crosshair';
        if(key==='default')return 'auto';
        if(pCursorCache.has(key))return pCursorCache.get(key);
        try{
            const c=document.createElement('canvas');c.width=c.height=32;
            const x=c.getContext('2d');if(!x)return 'auto';
            x.fillStyle='#fff';x.strokeStyle='#862354';x.lineWidth=1.5;
            x.beginPath();x.moveTo(2,2);x.lineTo(3,22);x.lineTo(8,16);x.lineTo(13,25);x.lineTo(17,23);x.lineTo(12,14);x.lineTo(20,14);x.closePath();x.fill();x.stroke();
            x.font='18px Arial, sans-serif';x.textAlign='center';x.textBaseline='middle';
            x.fillStyle=key==='star'||key==='sparkle'?'#dca800':'#e52d8d';
            x.fillText({heart:'♥',star:'★',bow:'🎀',sparkle:'✦'}[key]||'♥',23,20);
            const css='url("'+c.toDataURL('image/png')+'") 2 2, auto';
            pCursorCache.set(key,css);return css;
        }catch{return 'auto';}
    }
    const pGlyphs={hearts:['♡','♥'],stars:['☆','★'],sparkles:['✦','✧'],snow:['❄','❅'],bows:['🎀']};
    function pClearMotion(){
        if(pPointer)document.removeEventListener('pointermove',pPointer);
        pPointer=null;
        pTimers.forEach(timer=>clearTimeout(timer));pTimers.clear();
        pParticles?.remove();pParticles=null;
    }
    function pStartMotion(s){
        pClearMotion();
        document.body.classList.toggle("girls-decoration-motion-off",pQuiet||pMedia.matches);
        if(pQuiet||pMedia.matches||(s.trail==='none'&&s.fall==='none'))return;
        const layer=pNode('div','girls-p-particles');layer.setAttribute('aria-hidden','true');
        document.body.append(layer);pParticles=layer;
        if(s.fall!=='none'){
            for(let i=0;i<11;i++){
                const glyphs=pGlyphs[s.fall];const n=pNode('span','girls-p-particle girls-p-fall',glyphs[i%glyphs.length]);
                n.style.left=((i*31)%98)+'%';n.style.fontSize=(14+i%4*3)+'px';
                n.style.setProperty('--girls-p-duration',(12+i%5*2)+'s');n.style.animationDelay=(-i*2.7)+'s';
                if(s.fall==='snow')n.style.color='#ffffff';
                layer.append(n);
            }
        }
        if(s.trail!=='none'){
            let last=0;
            pPointer=event=>{
                if(document.hidden||pMedia.matches||event.pointerType!=='mouse'||performance.now()-last<85)return;
                last=performance.now();
                const glyphs=pGlyphs[s.trail];
                const n=pNode('span','girls-p-particle girls-p-trail',glyphs[Math.floor(Math.random()*glyphs.length)]);
                n.style.left=event.clientX+'px';n.style.top=event.clientY+'px';n.style.fontSize='17px';
                if(s.trail==='snow')n.style.color='#ffffff';
                layer.append(n);
                const timer=setTimeout(()=>{n.remove();pTimers.delete(timer);},900);pTimers.add(timer);
            };
            document.addEventListener('pointermove',pPointer,{passive:true});
        }
    }
    function resetProfileAppearance(){
        pClearMotion();
        document.body.classList.remove(...appearanceClasses);
        appearanceVars.forEach(name=>document.body.style.removeProperty('--girls-p-'+name));
        pMotionToggle?.remove();pMotionToggle=null;pStatus?.remove();pStatus=null;
    }
    function pAlpha(hex,opacity){return hex+Math.round(opacity*255/100).toString(16).padStart(2,'0');}
    function pMix(a,b,share){
        const x=parseInt(a.slice(1),16),y=parseInt(b.slice(1),16);
        return '#'+[16,8,0].map(shift=>Math.round(((x>>shift)&255)*share+((y>>shift)&255)*(1-share)).toString(16).padStart(2,'0')).join('');
    }
    function applyProfileAppearance(raw,data){
        const s=appearanceClean(raw), copied=!!data.__fullTheme;
        dAppearance=s;
        resetProfileAppearance();
        const body=document.body, set=(key,v)=>body.style.setProperty('--girls-p-'+key,v);
        const theme=appearanceHex(data.theme_color,'#c52380'), base=appearanceHex(data.background_color,'#ffe4f2');
        if(!copied&&s.font!=='default'){body.classList.add('girls-profile-font');set('font',appearanceFonts[s.font][1]);}
        if(!copied&&(s.customColors||s.opacity!==100)){
            body.classList.add('girls-profile-colors');
            set('outer',pAlpha(s.customColors?s.panel:'#ffffff',s.opacity));
            set('panel',pAlpha(s.customColors?s.panel:base,s.opacity));
            set('row',pAlpha(s.customColors?pMix(s.panel,'#ffffff',.68):pMix(theme,'#ffffff',.08),s.opacity));
            set('heading',pAlpha(s.customColors?s.heading:pMix(theme,base,.25),s.opacity));
            set('heading-text',s.customColors?s.headingText:appearanceHex(data.text_color,'#632344'));
            set('main-heading',s.customColors?pAlpha(s.heading,s.opacity):'linear-gradient('+pAlpha('#ed80bd',s.opacity)+','+pAlpha('#c82b84',s.opacity)+')');
            set('main-heading-text',s.customColors?s.headingText:'#ffffff');
        }
        if(!copied&&s.frame!=='default'){
            body.classList.add('girls-profile-frame');const f=appearanceFrames[s.frame];
            set('border-size',f[2]);set('border-style',f[1]);set('border-color',s.border);set('radius',f[3]);
        }
        if(s.avatar!=='default'){
            body.classList.add('girls-profile-avatar');const a=appearanceAvatars[s.avatar];
            set('avatar-width',a[1]);set('avatar-style',a[2]);set('avatar-radius',a[3]);set('avatar-color',s.avatarColor);set('avatar-shadow',a[4]);
        }
        if(!copied&&s.cursor!=='default'){
            body.classList.add('girls-profile-cursor');set('cursor',pCursor(s.cursor));
        }
        const nick=profile.querySelector('.profile-nickname');
        if(nick&&s.status){pStatus=pNode('p','girls-p-status',s.status);nick.after(pStatus);}
        const themeMotion=copied&&data.__fullTheme.animations!==false&&(
            (data.__fullTheme.trail&&data.__fullTheme.trail!=='none')||
            (data.__fullTheme.fall&&data.__fullTheme.fall!=='none')||
            data.__fullTheme.wallpaper_path?.endsWith('.gif'));
        if(nick&&(themeMotion||(!copied&&(s.trail!=='none'||s.fall!=='none'))||dHasGif)){
            pMotionToggle=pButton(pQuiet?'Włącz efekty':'Wyłącz efekty','girls-p-quiet');
            pMotionToggle.setAttribute('aria-pressed',String(pQuiet));
            pMotionToggle.onclick=()=>{
                pQuiet=!pQuiet;try{localStorage.setItem('girls-profile-effects-off',pQuiet?'1':'0');}catch{}
                pMotionToggle.textContent=pQuiet?'Włącz efekty':'Wyłącz efekty';
                pMotionToggle.setAttribute('aria-pressed',String(pQuiet));
                pStartMotion(copied?{...s,trail:'none',fall:'none'}:s);
                if(copied)window.GirlsSiteTheme?.setProfileQuiet(pQuiet);
            };
            (pStatus||nick).after(pMotionToggle);
        }
        pStartMotion(copied?{...s,trail:'none',fall:'none'}:s);
        if(copied)window.GirlsSiteTheme?.setProfileQuiet(pQuiet);
        return s;
    }

    function mountProfileAppearance(client,data,currentRequest,editButton,cancelButton){
        const copied=!!data.__fullTheme;
        const button=pButton(copied?'🎀 Avatar i status':'🎀 Personalizuj profil','girls-p-customize');
        const themeButton=pButton(copied?'🎨 Edytuj motyw profilu':'🎨 Motyw profilu','girls-profile-theme-button');
        themeButton.onclick=()=>window.GirlsSiteTheme?.editProfile();
        const panel=pNode('form','girls-p-form');panel.hidden=true;
        const grid=pNode('div','girls-p-grid');
        const controls={};let busy=false, original=appearanceClean(data.profile_style);
        const makeField=(key,label,input,wide=false,parent=grid)=>{
            const box=pNode('label','girls-p-field'+(wide?' girls-p-full':''));
            box.append(pNode('span','',label),input);parent.append(box);controls[key]=input;return box;
        };
        const select=(key,label,values,wide=false)=>{
            const input=pNode('select');for(const [v,descriptor] of Object.entries(values)){
                const o=pNode('option','',Array.isArray(descriptor)?descriptor[0]:descriptor);o.value=v;input.append(o);
            }
            return makeField(key,label,input,wide);
        };
        const color=(key,label,parent=grid)=>{const input=pNode('input');input.type='color';return makeField(key,label,input,false,parent);};
        const statusInput=pNode('input');statusInput.type='text';statusInput.maxLength=100;statusInput.placeholder='Twój status...';
        makeField('status','Status pod nickiem',statusInput,true);
        select('font','Czcionka',appearanceFonts);
        select('cursor','Kursor',appearanceCursors);
        const custom=pNode('input');custom.type='checkbox';
        const colorCheck=pNode('label','girls-p-check girls-p-full');colorCheck.append(custom,pNode('span','','Własne kolory paneli i nagłówków'));grid.append(colorCheck);controls.customColors=custom;
        const colorFields=pNode('div','girls-p-color-fields girls-p-full');grid.append(colorFields);
        color('panel','Tło paneli',colorFields);color('heading','Nagłówki',colorFields);color('headingText','Tekst nagłówków',colorFields);
        const range=pNode('input');range.type='range';range.min='50';range.max='100';range.step='5';
        const rangeField=makeField('opacity','Krycie paneli',range,true);
        const rangeNote=pNode('span','girls-p-note','100%');rangeField.append(rangeNote);
        select('frame','Styl ramek paneli',appearanceFrames);
        const borderField=color('border','Kolor ramek');
        select('avatar','Ramka profilowego',appearanceAvatars);
        const avatarColorField=color('avatarColor','Kolor ramki profilowego');
        select('trail','Efekt kursora',appearanceEffects);
        select('fall','Dekoracje tła',appearanceEffects);
        const preview=pNode('div','girls-p-preview girls-p-full');
        const prevAvatar=pNode('div','girls-p-preview-avatar','♡');
        const prevContent=pNode('div');
        const prevTitle=pNode('div','girls-p-preview-title','♡ O MNIE ♡');
        const prevRow=pNode('div','girls-p-preview-row',data.nickname||'Profil');
        prevContent.append(prevTitle,prevRow);preview.append(prevAvatar,prevContent);grid.append(preview);
        const note=pNode('p','girls-p-note',copied?'Kolory, tło, czcionkę i efekty zmienisz w Edytuj motyw profilu. Tutaj ustawiasz avatar i status.':'Zmiany widać od razu. Czcionki zależą od urządzenia, a efekty ruchu można wyłączyć podczas oglądania profilu.');
        const actions=pNode('div','girls-p-actions');
        const save=pButton('Zapisz wygląd ♡','girls-p-save');save.type='submit';
        const reset=pButton('Przywróć domyślne');
        const cancel=pButton('Zamknij');
        actions.append(save,reset,cancel);
        const feedback=pNode('p','girls-p-feedback');feedback.setAttribute('role','status');
        panel.append(pNode('h3','','Personalizacja profilu'),grid,note,actions,feedback);
        editButton.after(themeButton,button,panel);
        if(!window.GirlsSiteTheme)themeButton.hidden=true;
        const isCurrent=()=>currentRequest===requestId&&!profile.hidden;
        function read(){
            const values={};
            for(const [key,input] of Object.entries(controls))values[key]=input.type==='checkbox'?input.checked:key==='opacity'?Number(input.value):input.value;
            return appearanceClean(copied?{...original,status:values.status,avatar:values.avatar,avatarColor:values.avatarColor}:values);
        }
        function renderPreview(s){
            colorFields.hidden=!s.customColors;
            borderField.hidden=s.frame==='default';avatarColorField.hidden=s.avatar==='default';
            rangeNote.textContent=s.opacity+'%';
            if(copied){
                for(const key of ['font','cursor','frame','trail','fall'])controls[key].closest('.girls-p-field').hidden=true;
                colorCheck.hidden=true;colorFields.hidden=true;rangeField.hidden=true;borderField.hidden=true;
                // This preview is the avatar/style fallback; the actual profile uses its full theme.
                preview.hidden=true;
            }
            const theme=appearanceHex(data.theme_color,'#c52380'),base=appearanceHex(data.background_color,'#ffe4f2');
            preview.style.fontFamily=appearanceFonts[s.font][1];
            preview.style.backgroundColor=pAlpha(s.customColors?s.panel:base,s.opacity);
            preview.style.borderStyle=appearanceFrames[s.frame][1];preview.style.borderWidth=appearanceFrames[s.frame][2];preview.style.borderRadius=appearanceFrames[s.frame][3];preview.style.borderColor=s.frame==='default'?theme:s.border;
            prevTitle.style.backgroundColor=pAlpha(s.customColors?s.heading:pMix(theme,base,.25),s.opacity);
            prevTitle.style.color=s.customColors?s.headingText:appearanceHex(data.text_color,'#632344');
            prevRow.style.backgroundColor=pAlpha(s.customColors?pMix(s.panel,'#ffffff',.68):pMix(theme,'#ffffff',.08),s.opacity);
            prevRow.style.color=appearanceHex(data.text_color,'#632344');
            prevAvatar.style.border=appearanceAvatars[s.avatar][1]+' '+appearanceAvatars[s.avatar][2]+' '+(s.avatar==='default'?theme:s.avatarColor);
            prevAvatar.style.borderRadius=appearanceAvatars[s.avatar][3];
            prevAvatar.style.boxShadow=s.avatar==='glow'?'0 0 12px '+s.avatarColor:appearanceAvatars[s.avatar][4];
        }
        function fill(s){
            for(const [key,input] of Object.entries(controls)){
                if(input.type==='checkbox')input.checked=s[key];else input.value=String(s[key]);
            }
            renderPreview(s);
        }
        function close(){
            panel.hidden=true;button.hidden=false;feedback.textContent='';
            applyProfileAppearance(original,data);
        }
        button.onclick=()=>{fill(original);panel.hidden=false;button.hidden=true;feedback.textContent='';};
        panel.addEventListener('input',()=>{
            if(busy||!isCurrent())return;
            const s=read();renderPreview(s);applyProfileAppearance(s,data);feedback.textContent='';
        });
        reset.onclick=()=>{const next=copied?{...original,status:appearanceDefaults.status,avatar:appearanceDefaults.avatar,avatarColor:appearanceDefaults.avatarColor}:appearanceDefaults;fill(next);applyProfileAppearance(next,data);feedback.textContent='Domyślny wygląd w podglądzie. Zapisz, aby zachować.';};
        cancel.onclick=close;
        editButton.addEventListener('click',()=>{if(!panel.hidden)close();button.hidden=true;themeButton.hidden=true;});
        cancelButton.addEventListener('click',()=>{button.hidden=false;themeButton.hidden=!window.GirlsSiteTheme;});
        panel.onsubmit=async event=>{
            event.preventDefault();if(busy||!isCurrent())return;
            const next=read();
            // Nie usuwaj ewentualnych przyszłych pól personalizacji.
            const raw=data.profile_style&&typeof data.profile_style==='object'&&!Array.isArray(data.profile_style)?data.profile_style:{};
            const value={...raw,...next};
            busy=true;
            const locked=[save,reset,cancel,button,editButton,...Object.values(controls)];
            locked.forEach(x=>x.disabled=true);feedback.textContent='Zapisywanie...';
            try{
                const {data:updated,error}=await client.from('profiles').update({profile_style:value}).eq('id',data.id).select('id,profile_style').maybeSingle();
                if(error)throw error;
                if(!updated)throw new Error('Nie udało się potwierdzić zapisu profilu.');
                if(!isCurrent())return;
                data.profile_style=updated.profile_style;original=appearanceClean(updated.profile_style);
                fill(original);applyProfileAppearance(original,data);feedback.textContent='Wygląd zapisany! ♡';
            }catch(error){if(isCurrent())feedback.textContent='Nie udało się zapisać wyglądu: '+(error.message||'błąd');}
            finally{locked.forEach(x=>x.disabled=false);busy=false;}
        };
        fill(original);
        applyProfileAppearance(original,data);
    }

    // Dekoracje profili — prywatne pliki, ograniczone miejsca i bez dowolnego HTML.
    const decorationCss=document.createElement('style');
    decorationCss.textContent=`
        #girls-profile-content .girls-d-open { background:white;color:#c52380;border:1px solid #d78ab6;padding:10px 12px;font:inherit;cursor:pointer;margin:0 6px 15px 0; }
        #girls-profile-content .girls-d-tray { display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:7px;min-width:0;margin:6px 0 12px; }
        #girls-profile-content .girls-d-tray[hidden],#girls-profile-content .girls-d-panel[hidden],#girls-profile-content .girls-d-panel [hidden] { display:none !important; }
        #girls-profile-content .girls-d-badges { padding:8px 0; }
        #girls-profile-content .girls-d-image { display:inline-flex;flex:0 1 auto;max-width:100%;min-width:0;align-items:center;justify-content:center; }
        #girls-profile-content .girls-d-image img { display:block;max-width:100%;width:100%;height:auto;max-height:240px;object-fit:contain; }
        #girls-profile-content .girls-d-image .girls-d-still { display:none;font:11px Verdana,Arial,sans-serif;color:#8c4270;border:1px dotted #d78ab6;background:#fff5fb;padding:8px;text-align:center; }
        body.girls-decoration-motion-off .girls-d-gif img { display:none !important; }
        body.girls-decoration-motion-off .girls-d-gif .girls-d-still { display:block !important; }
        @media(prefers-reduced-motion:reduce) { .girls-d-gif img { display:none !important; } .girls-d-gif .girls-d-still { display:block !important; } }
        #girls-profile-content .girls-d-panel { border:1px solid #d78ab6;background:#fff5fb;color:#632344 !important;padding:13px;margin:0 0 16px;font:13px Verdana,Arial,sans-serif !important; }
        #girls-profile-content .girls-d-panel h3 { margin:0 0 12px;color:#a5206c;font-size:15px; }
        #girls-profile-content .girls-d-fields { display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px; }
        #girls-profile-content .girls-d-field { display:flex;flex-direction:column;gap:5px;font-weight:bold;min-width:0; }
        #girls-profile-content .girls-d-wide { grid-column:1/-1; }
        #girls-profile-content .girls-d-field :is(select,input:not([type=range])) { border:1px solid #d78ab6;background:white;padding:8px;max-width:100%;width:100%;min-width:0;color:#632344;font:inherit !important; }
        #girls-profile-content .girls-d-field input[type=range] { width:100%;accent-color:#c52380; }
        #girls-profile-content .girls-d-note { margin:5px 0;color:#8c647a;font-size:11px;line-height:1.55;overflow-wrap:anywhere; }
        #girls-profile-content .girls-d-actions { display:flex;gap:6px;flex-wrap:wrap;margin-top:10px;align-items:center; }
        #girls-profile-content .girls-d-panel button { border:1px solid #c52380;background:white;color:#c52380;padding:7px 10px;cursor:pointer;font:inherit !important; }
        #girls-profile-content .girls-d-panel button.girls-d-primary { background:#c52380;color:white;font-weight:bold; }
        #girls-profile-content .girls-d-panel button:disabled { opacity:.45;cursor:default; }
        #girls-profile-content .girls-d-list { margin-top:14px;display:grid;gap:8px; }
        #girls-profile-content .girls-d-row { background:white;border:1px solid #e6b7d1;padding:8px;display:grid;grid-template-columns:64px minmax(0,1fr);gap:9px;align-items:center; }
        #girls-profile-content .girls-d-thumb { min-width:0;max-width:64px;max-height:60px; }
        #girls-profile-content .girls-d-thumb .girls-d-image { width:64px !important; }
        #girls-profile-content .girls-d-thumb img { max-height:56px;object-fit:contain; }
        #girls-profile-content .girls-d-info { min-width:0;overflow-wrap:anywhere; }
        #girls-profile-content .girls-d-info strong { color:#a51b69; }
        #girls-profile-content .girls-d-info .girls-d-actions { margin-top:5px; }
        #girls-profile-content .girls-d-feedback { margin:8px 0;color:#a51b69;overflow-wrap:anywhere; }
        #girls-profile-content .girls-d-feedback:empty { display:none; }
        @media(max-width:540px){#girls-profile-content .girls-d-fields{grid-template-columns:1fr;}}
    `;
    document.head.append(decorationCss);
    const dKinds={sticker:'Naklejka',blinkie:'Blinkie',stamp:'Stamp',gif:'Dekoracyjny GIF',cursor:'Własny kursor PNG'};
    const dPlaces={status:'Pod nickiem / statusem',avatar:'Pod profilowym',bio:'Pod opisem',gallery:'Nad galerią profilu',badges:'Kolekcja znaczków'};
    const dTypes={'image/jpeg':'jpg','image/png':'png','image/webp':'webp','image/gif':'gif'};
    const dDefaultPlaces={sticker:'status',blinkie:'badges',stamp:'badges',gif:'gallery',cursor:'cursor'};
    const dDefaultWidths={sticker:110,blinkie:150,stamp:100,gif:130,cursor:32};
    const dMax=20;
    let dVersion=0;
    const dUrls=new Map();
    function resetProfileDecorations(){
        ++dVersion;
        dUrls.forEach(url=>URL.revokeObjectURL(url));dUrls.clear();
        dCursorImage=null;dHasGif=false;dAppearance=null;
        document.body.classList.remove('girls-decoration-motion-off');
    }
    const dPathValid=(owner,path)=>typeof path==='string'&&path.startsWith(owner+'/')&&/^[0-9a-f-]{36}\.(jpg|png|webp|gif)$/.test(path.slice(owner.length+1));
    const dWidth=n=>Math.min(240,Math.max(32,Math.round(Number(n)||100)));
    function dItem(row,url,thumb=false){
        const wrap=pNode('span','girls-d-image'+(row.file_path.endsWith('.gif')?' girls-d-gif':''));
        wrap.style.width=(thumb?Math.min(dWidth(row.width),64):dWidth(row.width))+'px';
        if(!url){wrap.textContent='♡';return wrap;}
        const img=pNode('img');img.src=url;img.alt=dKinds[row.kind]||'Dekoracja';img.decoding='async';
        wrap.append(img);
        if(row.file_path.endsWith('.gif'))wrap.append(pNode('span','girls-d-still','GIF ukryty'));
        return wrap;
    }
    async function prepareDecoration(file,kind){
        if(!file||!dTypes[file.type])throw new Error('Wybierz JPG, PNG, WEBP lub GIF.');
        if(file.size>5*1024*1024)throw new Error('Plik może mieć maks. 5 MB.');
        if(kind==='cursor'&&file.type!=='image/png')throw new Error('Kursor musi być w formacie PNG.');
        if(kind==='gif'&&file.type!=='image/gif')throw new Error('Wybierz animowany plik GIF.');
        const url=URL.createObjectURL(file);
        try{
            const img=new Image();img.src=url;await img.decode();
            const w=img.naturalWidth,h=img.naturalHeight;
            if(!w||!h||w>4096||h>4096||w*h>16000000)throw new Error('Obraz jest za duży (maks. 4096 px na bok).');
            // GIF pozostaje animowany, pozostałe pliki skalujemy i usuwamy metadane.
            if(file.type==='image/gif')return {blob:file,ext:'gif',type:'image/gif'};
            const canvas=document.createElement('canvas'),limit=kind==='cursor'?32:720;
            const ratio=kind==='cursor'?Math.min(limit/w,limit/h):Math.min(1,limit/w,limit/h);
            const dw=Math.max(1,Math.round(w*ratio)),dh=Math.max(1,Math.round(h*ratio));
            canvas.width=kind==='cursor'?32:dw;canvas.height=kind==='cursor'?32:dh;
            const ctx=canvas.getContext('2d');if(!ctx)throw new Error('Nie udało się przygotować obrazu.');
            ctx.drawImage(img,kind==='cursor'?Math.floor((32-dw)/2):0,kind==='cursor'?Math.floor((32-dh)/2):0,dw,dh);
            const type=kind==='cursor'?'image/png':file.type;
            const blob=await new Promise(resolve=>canvas.toBlob(resolve,type,.92));
            if(!blob||!dTypes[blob.type]||blob.size>5*1024*1024)throw new Error('Nie udało się przygotować pliku.');
            return {blob,ext:dTypes[blob.type],type:blob.type};
        }catch(error){throw new Error(error.message||'Nie udało się odczytać obrazu.');}
        finally{URL.revokeObjectURL(url);}
    }

    function mountProfileDecorations(client,data,currentRequest,editButton=null,cancelButton=null){
        const version=++dVersion, owner=!!editButton;
        const active=()=>currentRequest===requestId&&version===dVersion&&!profile.hidden;
        const storage=client.storage.from('profile-decorations');
        let rows=[],busy=false,editing=null,loadSerial=0,panel=null,list=null,feedback=null,form=null;
        const trays={};
        let badgeSection=null;
        const nickname=profile.querySelector('.profile-nickname'),layout=profile.querySelector('.profile-layout');
        const avatar=profile.querySelector('.profile-picture'),bio=profile.querySelector('#profile-bio')?.closest('.profile-row');
        const gallery=profile.querySelector('.girls-profile-gallery');
        const targets={status:nickname,avatar,bio,badges:layout,gallery};
        for(const [place,target] of Object.entries(targets)){
            if(!target)continue;
            const tray=pNode('div','girls-d-tray'+(place==='badges'?' girls-d-badges':''));
            tray.hidden=true;tray.setAttribute('aria-label',place==='badges'?'Blinkies i stamps':'Dekoracje profilu');
            if(place==='badges'){
                badgeSection=pNode('section','girls-sections-badges');
                badgeSection.dataset.profileSection='badges';
                badgeSection.hidden=true;
                const heading=pNode('div','profile-heading',sectionTitle(cleanProfileSections(data.profile_sections),'badges'));
                heading.dataset.sectionHeading='badges';
                heading.style.backgroundColor=`color-mix(in srgb, ${appearanceHex(data.theme_color,'#c52380')} 25%, ${appearanceHex(data.background_color,'#ffe4f2')})`;
                heading.style.color=appearanceHex(data.text_color,'#632344');
                badgeSection.append(heading,tray);
                target.after(badgeSection);
            }else if(place==='gallery')target.before(tray);else target.after(tray);
            trays[place]=tray;
        }

        function cleanRows(result){
            return (result||[]).filter(row=>row.owner_id===data.id&&Object.prototype.hasOwnProperty.call(dKinds,row.kind)&&
                dPathValid(data.id,row.file_path)&&((row.kind==='cursor'&&row.placement==='cursor'&&row.file_path.endsWith('.png'))||
                (row.kind!=='cursor'&&Object.prototype.hasOwnProperty.call(dPlaces,row.placement))))
                .sort((a,b)=>a.sort_order-b.sort_order||String(a.created_at).localeCompare(String(b.created_at))||String(a.id).localeCompare(String(b.id)));
        }
        async function renderDecorations(serial){
            const used=new Set(rows.map(row=>row.file_path));
            for(const [path,url] of dUrls)if(!used.has(path)){URL.revokeObjectURL(url);dUrls.delete(path);}
            // Pobieraj w małych partiach, aby nie przeciążać telefonu.
            const snapshot=rows.slice();
            for(let i=0;i<snapshot.length;i+=4){
                await Promise.all(snapshot.slice(i,i+4).map(async row=>{
                    if(dUrls.has(row.file_path))return;
                    try{
                        const {data:blob,error}=await storage.download(row.file_path);
                        if(error||!blob||!active()||serial!==loadSerial)return;
                        if(!dUrls.has(row.file_path))dUrls.set(row.file_path,URL.createObjectURL(blob));
                    }catch(error){console.warn('Nie udało się pobrać dekoracji:',error);}
                }));
                if(!active()||serial!==loadSerial)return;
            }
            if(!active()||serial!==loadSerial)return;
            for(const [place,tray] of Object.entries(trays)){
                tray.replaceChildren();
                const items=rows.filter(row=>row.placement===place);
                for(const row of items)tray.append(dItem(row,dUrls.get(row.file_path)));
                tray.hidden=!items.length;
                if(place==='badges'&&badgeSection)badgeSection.hidden=!items.length;
            }
            const cursor=rows.find(row=>row.kind==='cursor');
            dCursorImage=cursor?dUrls.get(cursor.file_path)||null:null;
            dHasGif=rows.some(row=>row.kind!=='cursor'&&row.file_path.endsWith('.gif'));
            // Wczytanie prywatnego PNG albo GIF-a nie nadpisuje niezapisanej personalizacji.
            applyProfileAppearance(dAppearance||data.profile_style,data);
            renderList();
        }
        async function reload(){
            const serial=++loadSerial;
            const {data:result,error}=await client.from('profile_decorations').select('id,owner_id,file_path,kind,placement,width,sort_order,created_at')
                .eq('owner_id',data.id).order('sort_order').order('created_at').limit(32);
            if(!active()||serial!==loadSerial)return;
            if(error)throw error;
            rows=cleanRows(result);await renderDecorations(serial);
        }

        let kindSelect,placeSelect,sizeInput,sizeLabel,fileInput,fileLabel,saveButton,cancelEdit,heading,placeField,sizeField,note,openButton;
        const tell=message=>{if(feedback&&active())feedback.textContent=message;};
        const currentCursor=()=>rows.find(row=>row.kind==='cursor');
        function setBusy(value){
            busy=value;
            if(!owner)return;
            panel.querySelectorAll('button,input,select').forEach(e=>e.disabled=value);
            if(!value){syncFields();panel.querySelectorAll('button[data-edge]').forEach(e=>e.disabled=e.dataset.edge==='true');}
        }
        function syncFields(){
            if(!owner)return;
            const kind=kindSelect.value;
            const isCursor=kind==='cursor';
            kindSelect.disabled=busy||!!editing;
            placeField.hidden=isCursor;sizeField.hidden=isCursor;
            fileLabel.hidden=!!editing&&!isCursor;
            fileInput.accept=isCursor?'image/png':kind==='gif'?'image/gif':'image/jpeg,image/png,image/webp,image/gif';
            fileInput.required=!editing;
            sizeLabel.textContent=sizeInput.value+' px';
            saveButton.textContent=editing?'Zapisz zmiany':isCursor&&currentCursor()?'Zastąp własny kursor':'Dodaj dekorację ♡';
            cancelEdit.hidden=!editing;
            note.textContent=isCursor?'PNG zostanie przeskalowany do 32 × 32 px. Po wgraniu wybierz „Własny PNG” w Personalizuj profil.':
                'Maksymalnie '+dMax+' dekoracji na profil. Plik do 5 MB; GIF zachowuje animację.';
        }
        function resetForm(){
            if(!owner)return;
            editing=null;kindSelect.value='sticker';placeSelect.value='status';sizeInput.value='110';fileInput.value='';
            heading.textContent='Dodaj dekorację';syncFields();
        }
        function editRow(row){
            editing=row;kindSelect.value=row.kind;placeSelect.value=row.placement==='cursor'?'status':row.placement;sizeInput.value=String(dWidth(row.width));fileInput.value='';
            heading.textContent='Edytuj dekorację';syncFields();form.scrollIntoView({block:'nearest'});
        }
        async function perform(task,success){
            if(busy||!active())return;
            setBusy(true);tell('Zapisywanie...');
            try{await task();if(!active())return;await reload();tell(success);}
            catch(error){if(active()){tell('Nie udało się zapisać: '+(error.message||'błąd'));try{await reload();}catch{}}}
            finally{if(active())setBusy(false);}
        }
        async function updateRow(id,payload){
            const {data:updated,error}=await client.from('profile_decorations').update(payload).eq('id',id).eq('owner_id',data.id).select('id,file_path').single();
            if(error)throw error;if(!updated)throw new Error('Brak potwierdzenia zapisu.');return updated;
        }
        async function safeRemove(path){
            if(!dPathValid(data.id,path))return false;
            const {error}=await storage.remove([path]);return !error;
        }
        async function cleanUnused(path){
            try{
                const {data:found,error}=await client.from('profile_decorations').select('id').eq('file_path',path).maybeSingle();
                if(!error&&!found)await safeRemove(path);
            }catch{}
        }
        async function move(row,delta){
            const group=rows.filter(x=>x.placement===row.placement);
            const idx=group.findIndex(x=>x.id===row.id),other=group[idx+delta];
            if(!other)return;
            await perform(async()=>{
                if(row.sort_order!==other.sort_order){
                    // Kolejność zapisywana pojedynczymi aktualizacjami, wartości mogą się powtarzać.
                    await updateRow(row.id,{sort_order:other.sort_order});
                    await updateRow(other.id,{sort_order:row.sort_order});
                }else{
                    const order=group.slice();[order[idx],order[idx+delta]]=[order[idx+delta],order[idx]];
                    for(let i=0;i<order.length;i++)await updateRow(order[i].id,{sort_order:(i+1)*100});
                }
            },'Kolejność zapisana ♡');
        }
        function renderList(){
            if(!owner||!list)return;
            list.replaceChildren();
            if(!rows.length){list.append(pNode('p','girls-d-note','Nie masz jeszcze dekoracji.'));return;}
            for(const row of rows){
                const card=pNode('div','girls-d-row'),thumb=pNode('div','girls-d-thumb'),info=pNode('div','girls-d-info'),actions=pNode('div','girls-d-actions');
                thumb.append(dItem(row,dUrls.get(row.file_path),true));
                info.append(pNode('strong','',dKinds[row.kind]),pNode('p','girls-d-note',row.kind==='cursor'?'32 × 32 px · wybierz w ustawieniach kursora':dPlaces[row.placement]+' · '+dWidth(row.width)+' px'));
                if(row.kind!=='cursor'){
                    const edit=pButton('✎ Edytuj'),up=pButton('↑'),down=pButton('↓');
                    const group=rows.filter(x=>x.placement===row.placement),idx=group.findIndex(x=>x.id===row.id);
                    up.setAttribute('aria-label','Przesuń dekorację wcześniej');down.setAttribute('aria-label','Przesuń dekorację później');
                    up.disabled=busy||idx===0;down.disabled=busy||idx===group.length-1;
                    // Blokady krańcowe są odtwarzane po zakończeniu zapisu.
                    up.dataset.edge=String(idx===0);down.dataset.edge=String(idx===group.length-1);
                    edit.onclick=()=>editRow(row);up.onclick=()=>move(row,-1);down.onclick=()=>move(row,1);
                    edit.disabled=busy;actions.append(edit,up,down);
                }
                const remove=pButton('Usuń');remove.disabled=busy;
                remove.onclick=async()=>{
                    if(!window.confirm('Usunąć tę dekorację z profilu?'))return;
                    let fileFailed=false;
                    await perform(async()=>{
                        const {data:deleted,error}=await client.from('profile_decorations').delete().eq('id',row.id).eq('owner_id',data.id).select('id').single();
                        if(error)throw error;if(!deleted)throw new Error('Nie potwierdzono usunięcia.');
                        try{fileFailed=!(await safeRemove(row.file_path));}catch{fileFailed=true;}
                        if(editing?.id===row.id)resetForm();
                    },'Dekoracja usunięta.');
                    if(fileFailed)tell('Dekoracja usunięta z profilu, ale nie udało się usunąć pliku.');
                };
                actions.append(remove);info.append(actions);card.append(thumb,info);list.append(card);
            }
        }

        if(owner){
            openButton=pButton('✨ Dekoracje','girls-d-open');
            panel=pNode('div','girls-d-panel');panel.hidden=true;
            form=pNode('form');
            heading=pNode('h3','','Dodaj dekorację');
            const fields=pNode('div','girls-d-fields');
            const field=(label,input,wide=false)=>{
                const box=pNode('label','girls-d-field'+(wide?' girls-d-wide':''));
                box.append(pNode('span','',label),input);fields.append(box);return box;
            };
            const select=(values)=>{const s=pNode('select');for(const [v,label] of Object.entries(values)){const o=pNode('option','',label);o.value=v;s.append(o);}return s;};
            kindSelect=select(dKinds);field('Typ dekoracji',kindSelect);
            placeSelect=select(dPlaces);placeField=field('Miejsce na profilu',placeSelect);
            sizeInput=pNode('input');sizeInput.type='range';sizeInput.min='32';sizeInput.max='240';sizeInput.step='1';
            sizeField=field('Szerokość',sizeInput,true);sizeLabel=pNode('span','girls-d-note');sizeField.append(sizeLabel);
            fileInput=pNode('input');fileInput.type='file';fileLabel=field('Wgraj plik',fileInput,true);
            note=pNode('p','girls-d-note');feedback=pNode('p','girls-d-feedback');feedback.setAttribute('role','status');
            const actions=pNode('div','girls-d-actions');
            saveButton=pButton('Dodaj dekorację ♡','girls-d-primary');saveButton.type='submit';
            cancelEdit=pButton('Anuluj edycję');const close=pButton('Zamknij');
            actions.append(saveButton,cancelEdit,close);
            form.append(heading,fields,note,actions,feedback);
            list=pNode('div','girls-d-list');
            panel.append(form,pNode('h3','','Twoje dekoracje'),list);
            const customize=profile.querySelector('.girls-p-customize');
            (customize||editButton).after(openButton,panel);
            openButton.onclick=()=>{panel.hidden=false;openButton.hidden=true;};
            close.onclick=()=>{if(busy)return;panel.hidden=true;openButton.hidden=false;resetForm();tell('');};
            cancelEdit.onclick=()=>{resetForm();tell('');};
            editButton.addEventListener('click',()=>{panel.hidden=true;openButton.hidden=true;resetForm();});
            cancelButton?.addEventListener('click',()=>{openButton.hidden=false;});
            kindSelect.onchange=()=>{
                const kind=kindSelect.value;
                if(kind!=='cursor')placeSelect.value=dDefaultPlaces[kind];
                sizeInput.value=String(dDefaultWidths[kind]);fileInput.value='';syncFields();
            };
            sizeInput.oninput=()=>{sizeLabel.textContent=sizeInput.value+' px';};
            form.onsubmit=async event=>{
                event.preventDefault();if(busy||!active())return;
                const kind=kindSelect.value,existing=editing||(kind==='cursor'?currentCursor():null);
                const placement=kind==='cursor'?'cursor':placeSelect.value;
                const width=kind==='cursor'?32:dWidth(sizeInput.value);
                const file=fileInput.files[0];
                if(!existing&&rows.filter(x=>x.kind!=='cursor').length>=dMax&&kind!=='cursor'){tell('Osiągnięto limit '+dMax+' dekoracji.');return;}
                if(!existing&&!file){tell('Wybierz plik.');return;}
                if(kind==='cursor'&&!file){tell('Wybierz PNG.');return;}
                let warning='';
                await perform(async()=>{
                    let path=null,recorded=false;
                    try{
                        if(file){
                            const prepared=await prepareDecoration(file,kind);
                            if(!active())return;
                            path=data.id+'/'+crypto.randomUUID()+'.'+prepared.ext;
                            const {error}=await storage.upload(path,prepared.blob,{contentType:prepared.type,upsert:false});
                            if(error)throw error;
                        }
                        if(!active()){if(path)await cleanUnused(path);return;}
                        if(existing){
                            const values={placement,width};
                            if(path)values.file_path=path;
                            await updateRow(existing.id,values);recorded=true;
                            if(path&&path!==existing.file_path){
                                try{if(!await safeRemove(existing.file_path))warning='Nie udało się usunąć poprzedniego pliku.';}catch{warning='Nie udało się usunąć poprzedniego pliku.';}
                            }
                        }else{
                            const sort_order=Math.max(0,...rows.map(x=>Number(x.sort_order)||0))+100;
                            const {data:added,error}=await client.from('profile_decorations').insert({file_path:path,kind,placement,width,sort_order}).select('id').single();
                            if(error)throw error;if(!added)throw new Error('Brak potwierdzenia zapisu.');
                            recorded=true;
                        }
                    }catch(error){if(path&&!recorded)await cleanUnused(path);throw error;}
                    if(active())resetForm();
                },kind==='cursor'?'Kursor zapisany. Wybierz „Własny PNG” w Personalizuj profil.':'Dekoracja zapisana ♡');
                if(warning)tell(warning);
            };
            resetForm();setBusy(true);
        }
        reload().catch(error=>{
            if(owner)tell('Nie udało się wczytać dekoracji: '+(error.message||'błąd'));
            else console.warn('Nie udało się wczytać dekoracji:',error);
        }).finally(()=>{if(active()&&owner){setBusy(false);renderList();}});
    }

    // Independent profile section layout and safe plain-text heading labels.
    const sectionDefinitions = {
        about: { label: 'O mnie', title: '♡ O MNIE ♡' },
        dollz: { label: 'DOLLZ.EXE', title: 'DOLLZ.EXE' },
        favorites: { label: 'Moje rzeczy', title: '☆ MOJE RZECZY ☆' },
        music: { label: 'Nutka na profilu', title: '💿 NUTKA NA PROFILU' },
        badges: { label: 'Kolekcja znaczków', title: '🎀 KOLEKCJA ZNACZKÓW' },
        guestbook: { label: 'Księga gości', title: '♡ KSIĘGA GOŚCI ♡' },
        gallery: { label: 'Moje foteczki', title: '📷 MOJE FOTECZKI ♡' }
    };
    const defaultSectionOrder = Object.keys(sectionDefinitions);
    const sectionStyle = document.createElement('style');
    sectionStyle.textContent = `
        #girls-profile-content .girls-sections-button {
            background:white;color:#c52380;border:1px solid #d78ab6;padding:10px 12px;
            font:inherit;cursor:pointer;margin:0 6px 15px 0;
        }
        #girls-profile-content .girls-sections-editor {
            color:#632344 !important;font:13px Verdana,Arial,sans-serif !important;
            border:1px solid #d78ab6;background:#fff5fb;padding:14px;margin:0 0 16px;
        }
        #girls-profile-content .girls-sections-editor [hidden],#girls-profile-content .girls-sections-flow[hidden],
        #girls-profile-content .girls-sections-info[hidden],#girls-profile-content .girls-sections-badges[hidden] {display:none!important;}
        #girls-profile-content .girls-sections-editor h3 {margin:0 0 12px;color:#a5206c;font-size:15px;}
        #girls-profile-content .girls-sections-mode {display:flex;flex-direction:column;gap:6px;margin-bottom:12px;font-weight:bold;}
        #girls-profile-content .girls-sections-mode select,#girls-profile-content .girls-sections-name {
            width:100%;min-width:0;box-sizing:border-box;font:inherit!important;
            border:1px solid #d78ab6;background:white;color:#632344;padding:8px;
        }
        #girls-profile-content .girls-sections-list {display:grid;gap:7px;}
        #girls-profile-content .girls-sections-row {
            display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.3fr) auto;align-items:center;
            gap:8px;padding:8px;border:1px solid #e6b7d1;background:white;
        }
        #girls-profile-content .girls-sections-label {font-weight:bold;color:#a5206c;overflow-wrap:anywhere;}
        #girls-profile-content .girls-sections-buttons,#girls-profile-content .girls-sections-actions {
            display:flex;flex-wrap:wrap;gap:5px;align-items:center;
        }
        #girls-profile-content .girls-sections-editor button {
            border:1px solid #c52380;background:white;color:#c52380;padding:7px 10px;
            cursor:pointer;font:inherit!important;
        }
        #girls-profile-content .girls-sections-editor button.girls-sections-save {background:#c52380;color:white;font-weight:bold;}
        #girls-profile-content .girls-sections-editor button:disabled {opacity:.5;cursor:default;}
        #girls-profile-content .girls-sections-actions {margin-top:12px;}
        #girls-profile-content .girls-sections-feedback {margin:8px 0 0;color:#a51b69;overflow-wrap:anywhere;}
        #girls-profile-content .girls-sections-feedback:empty {display:none;}
        #girls-profile-content .girls-sections-note {font-size:11px;color:#89647a;line-height:1.55;margin:6px 0 12px;}
        #girls-profile-content .girls-sections-badges {margin:8px 0;min-width:0;}
        #girls-profile-content [data-profile-section] {min-width:0;overflow-wrap:anywhere;}
        #girls-profile-content .profile-layout.girls-sections-custom {
            display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.4fr);gap:16px;align-items:start;
        }
        #girls-profile-content .girls-sections-custom .girls-sections-avatar {grid-column:1;grid-row:1;min-width:0;}
        #girls-profile-content .girls-sections-custom .girls-sections-flow {display:contents;}
        #girls-profile-content .girls-sections-custom .girls-sections-flow > [data-profile-section] {
            grid-column:1/-1;min-width:0;margin:0!important;
        }
        #girls-profile-content .girls-sections-custom .girls-sections-flow > [data-profile-section]:nth-child(1 of :not([hidden])) {
            grid-column:2;grid-row:1;
        }
        #girls-profile-content .girls-sections-custom .girls-sections-flow .girls-profile-gallery {margin-top:0!important;}
        #girls-profile-content .girls-sections-custom #profile-music {margin-top:0!important;}
        @media(max-width:650px){
            #girls-profile-content .profile-layout.girls-sections-custom {grid-template-columns:minmax(0,1fr);}
            #girls-profile-content .girls-sections-custom .girls-sections-avatar,
            #girls-profile-content .girls-sections-custom .girls-sections-flow > [data-profile-section] {
                grid-column:1!important;grid-row:auto!important;
            }
            #girls-profile-content .girls-sections-row {grid-template-columns:minmax(0,1fr) auto;}
            #girls-profile-content .girls-sections-name {grid-row:2;grid-column:1/-1;}
            #girls-profile-content .girls-sections-buttons {grid-row:1;grid-column:2;}
        }
    `;
    document.head.append(sectionStyle);

    function cleanProfileSections(raw) {
        const input=raw&&typeof raw==='object'&&!Array.isArray(raw)?raw:{};
        const order=[];
        for(const key of (Array.isArray(input.order)?input.order:[])) {
            if(typeof key==='string'&&defaultSectionOrder.includes(key)&&!order.includes(key))order.push(key);
        }
        for(const key of defaultSectionOrder)if(!order.includes(key))order.push(key);
        const titles={};
        const given=input.titles&&typeof input.titles==='object'&&!Array.isArray(input.titles)?input.titles:{};
        for(const key of defaultSectionOrder){
            if(typeof given[key]==='string'){
                const value=given[key].trim().slice(0,80);
                if(value)titles[key]=value;
            }
        }
        return {mode:input.mode==='custom'?'custom':'classic',order,titles,dollzHidden:input.dollzHidden===true};
    }
    function sectionTitle(settings,key) {
        return settings.titles[key]||sectionDefinitions[key].title;
    }
    function mountProfileSections(client,data,currentRequest,editButton=null,cancelButton=null) {
        const layout=profile.querySelector('.profile-layout');
        const info=profile.querySelector('.girls-sections-info');
        if(!layout||!info)return;
        const slots=new Map();
        for(const key of defaultSectionOrder){
            const node=profile.querySelector('[data-profile-section="'+key+'"]');
            if(!node)continue;
            const anchor=document.createComment('profile-section:'+key);
            node.before(anchor);
            slots.set(key,{node,anchor});
        }
        const flow=pNode('div','girls-sections-flow');
        flow.hidden=true;
        layout.append(flow);
        let mode='classic';
        function apply(raw) {
            const settings=cleanProfileSections(raw);
            for(const [key,{node}] of slots){
                if(key==='dollz'){
                    node.dataset.dollzHidden=String(settings.dollzHidden);
                    node.hidden=settings.dollzHidden||node.dataset.dollzReady!=='true';
                }
                const heading=node.querySelector('[data-section-heading="'+key+'"]');
                if(heading){
                    heading.textContent=sectionTitle(settings,key);
                    heading.style.textTransform=settings.titles[key]?'none':'';
                }
            }
            if(settings.mode==='custom'){
                // Only move originals when needed; never duplicate input IDs,
                // album dialogs, guestbook forms or the embedded music player.
                const ordered=settings.order.map(key=>slots.get(key)?.node).filter(Boolean);
                if(ordered.length!==flow.children.length||ordered.some((node,index)=>flow.children[index]!==node)){
                    for(const node of ordered)flow.append(node);
                }
                info.hidden=true;
                flow.hidden=false;
                layout.classList.add('girls-sections-custom');
                mode='custom';
            }else if(mode==='custom'){
                for(const {node,anchor} of slots.values())anchor.after(node);
                info.hidden=false;
                flow.hidden=true;
                layout.classList.remove('girls-sections-custom');
                mode='classic';
            }
        }
        let saved=cleanProfileSections(data.profile_sections);
        apply(saved);
        if(!editButton)return;

        const open=pButton('🎀 Układ profilu','girls-sections-button');
        const panel=pNode('form','girls-sections-editor');
        panel.hidden=true;
        const modeField=pNode('label','girls-sections-mode','Układ sekcji');
        const modeSelect=pNode('select');
        for(const [value,label] of [['classic','Klasyczny (domyślny)'],['custom','Własna kolejność']]){
            const opt=pNode('option','',label);opt.value=value;modeSelect.append(opt);
        }
        modeField.append(modeSelect);
        const note=pNode('p','girls-sections-note','Możesz zmienić nazwy także w klasycznym układzie. We własnym układzie pierwsza widoczna sekcja znajdzie się obok profilowego na komputerze, pozostałe pod nim.');
        const hideDollzLabel=pNode('label','girls-sections-note',' Ukryj moduł DOLLZ.EXE na profilu');
        const hideDollz=pNode('input');hideDollz.type='checkbox';hideDollzLabel.prepend(hideDollz);
        const list=pNode('div','girls-sections-list');
        const actions=pNode('div','girls-sections-actions');
        const save=pButton('Zapisz układ ♡','girls-sections-save');save.type='submit';
        const reset=pButton('Przywróć domyślne');
        const close=pButton('Zamknij');
        const feedback=pNode('p','girls-sections-feedback');feedback.setAttribute('role','status');
        actions.append(save,reset,close);
        panel.append(pNode('h3','','Układ i nazwy sekcji'),modeField,note,hideDollzLabel,list,actions,feedback);
        const anchor=profile.querySelector('.girls-d-open')||profile.querySelector('.girls-p-customize')||editButton;
        anchor.after(open,panel);
        let draft=cleanProfileSections(saved),busy=false;
        const current=()=>currentRequest===requestId&&!profile.hidden&&panel.isConnected;
        function renderList(focusKey=null,dir=null) {
            list.replaceChildren();
            modeSelect.value=draft.mode;
            hideDollz.checked=draft.dollzHidden;
            draft.order.forEach((key,index)=>{
                const row=pNode('div','girls-sections-row');
                const label=pNode('label','girls-sections-label',sectionDefinitions[key].label);
                const input=pNode('input','girls-sections-name');
                input.type='text';input.id='girls-section-title-'+key;input.maxLength=80;
                label.htmlFor=input.id;
                input.placeholder=sectionDefinitions[key].title;
                input.value=draft.titles[key]||'';
                input.oninput=()=>{
                    if(input.value.trim())draft.titles[key]=input.value;
                    else delete draft.titles[key];
                    feedback.textContent='';
                };
                const arrows=pNode('div','girls-sections-buttons');
                for(const [change,symbol] of [[-1,'↑'],[1,'↓']]){
                    const button=pButton(symbol);
                    button.title=(change<0?'Przenieś wyżej: ':'Przenieś niżej: ')+sectionDefinitions[key].label;
                    button.setAttribute('aria-label',button.title);
                    button.disabled=busy||index+change<0||index+change>=draft.order.length;
                    button.onclick=()=>{
                        if(button.disabled||busy)return;
                        const other=index+change;
                        [draft.order[index],draft.order[other]]=[draft.order[other],draft.order[index]];
                        draft.mode='custom';
                        feedback.textContent='';
                        renderList(key,change);
                    };
                    arrows.append(button);
                    if(key===focusKey&&change===dir&&!button.disabled)requestAnimationFrame(()=>button.focus());
                }
                row.append(label,input,arrows);list.append(row);
            });
        }
        function closePanel(){
            if(busy)return;
            panel.hidden=true;open.hidden=false;
            draft=cleanProfileSections(saved);feedback.textContent='';
        }
        modeSelect.onchange=()=>{draft.mode=modeSelect.value;feedback.textContent='';};
        hideDollz.onchange=()=>{draft.dollzHidden=hideDollz.checked;feedback.textContent='';};
        open.onclick=()=>{draft=cleanProfileSections(saved);renderList();panel.hidden=false;open.hidden=true;feedback.textContent='';};
        close.onclick=closePanel;
        reset.onclick=()=>{draft=cleanProfileSections({});renderList();feedback.textContent='Domyślny układ gotowy do zapisania.';};
        editButton.addEventListener('click',()=>{if(!busy){panel.hidden=true;open.hidden=true;draft=cleanProfileSections(saved);}});
        cancelButton?.addEventListener('click',()=>{open.hidden=false;});
        panel.onsubmit=async event=>{
            event.preventDefault();
            if(busy||!current())return;
            const next=cleanProfileSections(draft);
            busy=true;
            const locked=[...panel.querySelectorAll('button,input,select'),editButton];
            locked.forEach(node=>node.disabled=true);
            feedback.textContent='Zapisywanie…';
            try{
                const {data:updated,error}=await client.from('profiles')
                    .update({profile_sections:next})
                    .eq('id',data.id).select('id,profile_sections').maybeSingle();
                if(error)throw error;
                if(!updated)throw new Error('Nie udało się potwierdzić zapisu.');
                if(!current())return;
                data.profile_sections=updated.profile_sections;
                saved=cleanProfileSections(updated.profile_sections);
                draft=cleanProfileSections(saved);
                apply(saved);
                feedback.textContent='Układ zapisany! ♡';
            }catch(error){if(current())feedback.textContent='Błąd zapisu: '+error.message;}
            finally{
                busy=false;
                if(current()){locked.forEach(node=>node.disabled=false);renderList();}
            }
        };
        renderList();
    }

function parseProfileMusicLink(value) {

    try {

        const url = new URL(value.trim());

        if (
            url.protocol !== "https:" ||
            url.username ||
            url.password
        ) return null;

        const host = url.hostname;

        // SPOTIFY

        if (host === "open.spotify.com") {

            const match = url.pathname.match(
                /^\/(?:intl-[a-z-]+\/)?(?:embed\/)?track\/([a-zA-Z0-9]{22})\/?$/
            );

            if (!match) return null;

            return {
                name: "Spotify",
                link: "https://open.spotify.com/track/" + match[1],
                embed: "https://open.spotify.com/embed/track/" + match[1],
                height: 152
            };

        }

        // APPLE MUSIC

        if (
            host === "music.apple.com" ||
            host === "embed.music.apple.com"
        ) {

            const match = url.pathname.match(
                /^\/[a-z]{2}\/(album|song)\/[^/]+\/[0-9]+\/?$/i
            );

            if (!match) return null;

            const track = url.searchParams.get("i");

            if (match[1] === "album" && !/^[0-9]+$/.test(track || "")) {
                return null;
            }

            const path = url.pathname +
                (track ? "?i=" + encodeURIComponent(track) : "");

            return {
                name: "Apple Music",
                link: "https://music.apple.com" + path,
                embed: "https://embed.music.apple.com" + path,
                height: 175
            };

        }

        // YOUTUBE / YOUTUBE MUSIC

        if ([
            "music.youtube.com",
            "www.youtube.com",
            "youtube.com",
            "youtu.be"
        ].includes(host)) {

            const id = host === "youtu.be"
                ? url.pathname.slice(1)
                : url.searchParams.get("v");

            if (!/^[a-zA-Z0-9_-]{11}$/.test(id || "")) {
                return null;
            }

            return {
                name: "YouTube",
                link: "https://" +
                    (host === "music.youtube.com"
                        ? host
                        : "www.youtube.com") +
                    "/watch?v=" + id,
                embed: "https://www.youtube.com/embed/" + id,
                height: 220
            };

        }

    } catch (error) {
        return null;
    }

    return null;

}
async function renderProfileMusic(data) {
    const card = document.getElementById("profile-music");

    if (!card || !data.id) return;

    const db = window.girlsDb;

    const { data: userData } = await db.auth.getUser();
    const own = userData?.user?.id === data.id;

    const { data: record, error } = await db
        .from("profiles")
        .select("profile_music_url")
        .eq("id", data.id)
        .single();

    if (!card.isConnected) return;
    if (error) throw error;

    let current = record.profile_music_url || "";

    if (!own && !parseProfileMusicLink(current)) return;

    card.hidden = false;
    card.style.cssText = "margin-top:15px; min-width:0;";

    const heading = document.createElement("div");
    heading.className = "profile-heading";
    heading.dataset.sectionHeading = "music";
    const musicSections = cleanProfileSections(data.profile_sections);
    heading.textContent = sectionTitle(musicSections,"music");
    if (musicSections.titles.music) heading.style.textTransform = "none";

    const player = document.createElement("div");

    card.append(heading, player);

    function showMusic() {
        player.replaceChildren();

        const music = parseProfileMusicLink(current);

        if (!music) {
            player.textContent = "Nie dodano jeszcze piosenki.";
            return;
        }

        const iframe = document.createElement("iframe");

        iframe.src = music.embed;
        iframe.title = "Odtwarzacz " + music.name;
        iframe.loading = "lazy";
        iframe.allow = "autoplay; encrypted-media; fullscreen; picture-in-picture";
        iframe.allowFullscreen = true;
        iframe.style.cssText = "width:100%; border:0; border-radius:8px;";
        iframe.height = music.height;

        const link = document.createElement("a");

        link.href = music.link;
        link.target = "_blank";
        link.rel = "noopener noreferrer";
        link.textContent = "Otwórz w " + music.name + " ↗";
        link.style.cssText = "display:block; font-size:11px; color:inherit;";

        player.append(iframe, link);
    }

    showMusic();

    if (!own) return;

    function makeButton(text) {
        const button = document.createElement("button");

        button.type = "button";
        button.textContent = text;

        button.style.cssText = `
            background: white;
            color: inherit;
            border: 1px solid currentColor;
            padding: 7px 10px;
            margin: 8px 5px 0 0;
            cursor: pointer;
            font: inherit;
        `;

        return button;
    }

    const edit = makeButton("✎ Zmień nutkę");
    const editor = document.createElement("div");

    editor.hidden = true;

    const input = document.createElement("input");

    input.type = "url";
    input.maxLength = 2000;
    input.placeholder = "Wklej link do utworu...";
    input.value = current;

    input.style.cssText = `
        width:100%;
        box-sizing:border-box;
        padding:9px;
        margin-top:8px;
        border:1px solid #d78ab6;
    `;

    const save = makeButton("Zapisz ♡");
    const remove = makeButton("Usuń nutkę");
    const status = document.createElement("p");

    edit.onclick = () => {
        input.value = current;
        editor.hidden = !editor.hidden;
    };

    async function saveMusic(value) {
        const music = value
            ? parseProfileMusicLink(value)
            : null;

        if (value && !music) {
            status.textContent = "Wklej poprawny link do utworu.";
            return;
        }

        save.disabled = true;
        remove.disabled = true;

        try {
            const { data: saved, error } = await db
                .from("profiles")
                .update({
                    profile_music_url: music?.link || ""
                })
                .eq("id", data.id)
                .select("profile_music_url")
                .single();

            if (error) throw error;
            if (!card.isConnected) return;

            current = saved.profile_music_url;
            input.value = current;

            showMusic();

            editor.hidden = true;
            status.textContent = "Zapisano! ♡";

        } catch (error) {
            status.textContent = "Błąd: " + error.message;

        } finally {
            save.disabled = false;
            remove.disabled = false;
        }
    }

    save.onclick = () => saveMusic(input.value.trim());

    remove.onclick = () => {
        if (confirm("Usunąć piosenkę z profilu?")) {
            saveMusic("");
        }
    };

    editor.append(input, save, remove);
    card.append(edit, editor, status);
}
    function showProfile(data) {

        profile.innerHTML = `
            <h2 class="profile-nickname"
                id="profile-nickname"></h2>

            <div class="profile-layout">

                <div class="girls-sections-avatar">
                    <img
                        class="profile-picture"
                        alt="Zdjęcie profilowe"
                    >
                    <div id="profile-music" data-profile-section="music" hidden></div>
                </div>

                <div class="girls-sections-info">
                    <div class="girls-dollz-about-row">
                    <section data-profile-section="about">
                    <div class="profile-heading" data-section-heading="about">
                        ♡ O MNIE ♡
                    </div>

                    <div class="profile-row">
                        <b>Imię:</b>
                        <span id="profile-name"></span>
                    </div>

                    <div class="profile-row">
                        <b>Wiek:</b>
                        <span id="profile-age"></span>
                    </div>

                    <div class="profile-row">
                        <b>Opis:</b>
                        <br>
                        <span id="profile-bio"></span>
                    </div>

                    </section>
                    <section data-profile-section="dollz" class="girls-dollz-profile" hidden>
                        <div class="profile-heading" data-section-heading="dollz">DOLLZ.EXE</div>
                        <div class="dz-profile-host"></div>
                    </section>
                    </div>
                    <div class="profile-divider">
                        ♡ ───────────── ♡
                    </div>

                    <section data-profile-section="favorites">
                    <div class="profile-heading" data-section-heading="favorites">
                        ☆ MOJE RZECZY ☆
                    </div>

                    <div class="profile-row">
                        <b>💿 Ulubiona piosenka:</b>
                        <span id="profile-song"></span>
                    </div>

                    <div class="profile-row">
                        <b>🎨 Ulubiony kolor:</b>
                        <span id="profile-color"></span>
                    </div>

                    <div class="profile-row">
                        <b>🎬 Ulubiony film:</b>
                        <span id="profile-movie"></span>
                    </div>

                    <div class="profile-row">
                        <b>🐾 Ulubione zwierzę:</b>
                        <span id="profile-animal"></span>
                    </div>

                    <div class="profile-row">
                        <b>💀 Najbardziej znienawidzona rzecz ever:</b>
                        <span id="profile-hated"></span>
                    </div>
                    </section>
                </div>

            </div>
        `;
renderProfileMusic(data).catch(error => {
    console.warn("Błąd muzyki na profilu:", error);
});
        const fields = {
            "profile-nickname": data.nickname,
            "profile-name": data.display_name,
            "profile-age": data.age,
            "profile-bio": data.bio,
            "profile-song": data.favorite_song,
            "profile-color": data.favorite_color,
            "profile-movie": data.favorite_movie,
            "profile-animal": data.favorite_animal,
            "profile-hated": data.most_hated
        };

        Object.entries(fields).forEach(([id, value]) => {
            document.getElementById(id).textContent =
                value ?? "";

            if (value === null || value === undefined || value === "") {
                document.getElementById(id).textContent =
                    "Do uzupełnienia";
            }
        });
        window.girlsPresence?.attach(document.getElementById("profile-nickname"),data.id);
    }

    let requestId = 0;
    // Same standalone viewer in both galleries; no additional script or public URLs.
    function createPhotoViewer({photos,index,initialBlob,loadPhoto,valid,onDelete,onDeleted,onClose}){
        if(!photos.length||index<0||index>=photos.length||!valid())return null;
        const el=(tag,cls,label)=>{const n=document.createElement(tag);if(cls)n.className=cls;if(label!==undefined)n.textContent=label;return n;};
        if(!document.getElementById('girls-photo-viewer-css')){
            const style=el('style');style.id='girls-photo-viewer-css';
            style.textContent=`
                .girls-photo-viewer{box-sizing:border-box;width:min(94vw,980px);max-width:94vw;max-height:95vh;max-height:95dvh;padding:12px;border:2px solid var(--gst-border,#d78ab6);background:var(--gst-surface,#fff);color:var(--gst-text,#632344);font:inherit;overflow:auto;}
                .girls-photo-viewer::backdrop{background:rgba(22,12,23,.82);}
                .girls-photo-viewer .gpv-toolbar{display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:7px;margin-bottom:8px;}
                .girls-photo-viewer .gpv-tools{display:flex;align-items:center;flex-wrap:wrap;gap:6px;margin-left:auto;}
                .girls-photo-viewer button{font:inherit;cursor:pointer;background:var(--gst-tint,#fff0f8);color:var(--gst-accenttext,#a52169);border:1px solid var(--gst-border,#d78ab6);padding:7px 10px;}
                .girls-photo-viewer button:focus-visible{outline:2px solid var(--gst-accent,#c52380);outline-offset:2px;}
                .girls-photo-viewer button:disabled{opacity:.35;cursor:default;}
                .girls-photo-viewer .gpv-counter{font-weight:bold;font-variant-numeric:tabular-nums;}
                .girls-photo-viewer .gpv-stage{display:grid;grid-template-columns:42px minmax(0,1fr) 42px;gap:7px;align-items:center;}
                .girls-photo-viewer .gpv-arrow{font-size:23px;padding:8px 0;min-height:44px;width:100%;}
                .girls-photo-viewer .gpv-frame{height:min(71vh,720px);height:min(71dvh,720px);min-width:0;display:grid;grid-template:minmax(0,1fr)/minmax(0,1fr);place-items:center;overflow:hidden;touch-action:pan-y pinch-zoom;background:var(--gst-alt,#fdf5fa);}
                .girls-photo-viewer .gpv-frame img{display:block;width:100%;height:100%;min-width:0;min-height:0;object-fit:contain;user-select:none;-webkit-user-drag:none;}
                .girls-photo-viewer .gpv-message{margin:0;text-align:center;padding:8px;overflow-wrap:anywhere;color:var(--gst-muted,#89647a);}
                .girls-photo-viewer .gpv-caption{margin:8px 0 0;white-space:pre-wrap;overflow-wrap:anywhere;max-height:16vh;overflow:auto;}
                .girls-photo-viewer [hidden]{display:none!important;}
                @media(max-width:540px){.girls-photo-viewer{width:96vw;max-width:96vw;padding:8px;}.girls-photo-viewer .gpv-stage{grid-template-columns:36px minmax(0,1fr) 36px;gap:4px;}.girls-photo-viewer .gpv-frame{height:65vh;height:65dvh;}.girls-photo-viewer .gpv-toolbar button{font-size:12px;padding:6px;}}
                @media(max-height:500px){.girls-photo-viewer .gpv-frame{height:55vh;height:55dvh;}}
            `;
            document.head.append(style);
        }
        const dialog=el('dialog','girls-photo-viewer');dialog.setAttribute('aria-label','Podgląd zdjęć');
        const toolbar=el('div','gpv-toolbar'),counter=el('span','gpv-counter'),tools=el('div','gpv-tools');
        counter.setAttribute('aria-live','polite');
        function button(label,aria,cls=''){
            const b=el('button',cls,label);b.type='button';b.setAttribute('aria-label',aria);return b;
        }
        const closeButton=button('✕ Zamknij','Zamknij podgląd');
        const remove=onDelete?button('Usuń zdjęcie','Usuń aktualnie wyświetlane zdjęcie'):null;
        if(remove)tools.append(remove);
        tools.append(closeButton);toolbar.append(counter,tools);
        const stage=el('div','gpv-stage'),frame=el('div','gpv-frame'),prev=button('❮','Poprzednie zdjęcie','gpv-arrow'),next=button('❯','Następne zdjęcie','gpv-arrow');
        const caption=el('p','gpv-caption'),status=el('p','gpv-message');status.setAttribute('role','status');
        stage.append(prev,frame,next);dialog.append(toolbar,stage,caption,status);
        document.body.append(dialog);

        let current=index,version=0,disposed=false,deleting=false,url=null,gesture=null;
        const viewer={dialog,close,move};
        function release(){
            if(url){URL.revokeObjectURL(url);url=null;}
        }
        function close(){
            if(disposed)return;disposed=true;version++;gesture=null;
            release();frame.replaceChildren();if(dialog.open)dialog.close();dialog.remove();onClose?.(viewer);
        }
        function available(){return !disposed&&valid();}
        function refreshButtons(){
            prev.disabled=deleting||current===0;
            next.disabled=deleting||current===photos.length-1;
            if(remove)remove.disabled=deleting;
            if((document.activeElement===prev&&prev.disabled)||(document.activeElement===next&&next.disabled))closeButton.focus({preventScroll:true});
        }
        function showMessage(label){
            frame.replaceChildren(el('p','gpv-message',label));
        }
        async function show(i,blob){
            if(!available()||deleting||i<0||i>=photos.length)return;
            current=i;
            const token=++version,photo=photos[i];
            release();
            counter.textContent=(i+1)+' / '+photos.length;
            caption.textContent=photo.caption||'';caption.hidden=!caption.textContent;
            status.textContent='';refreshButtons();showMessage('Wczytywanie zdjęcia…');
            try{
                const file=blob||await loadPhoto(photo);
                if(!available()||version!==token)return;
                if(!file||!file.size)throw new Error('Brak pliku.');
                const src=URL.createObjectURL(file);url=src;
                const image=el('img');image.alt=photo.caption||'Zdjęcie '+(i+1);image.draggable=false;
                image.addEventListener('error',()=>{
                    if(!available()||version!==token)return;
                    release();showMessage('Nie udało się wyświetlić zdjęcia.');
                },{once:true});
                frame.replaceChildren(image);image.src=src;
            }catch(error){
                if(available()&&version===token){release();showMessage('Nie udało się wczytać zdjęcia.');}
            }
        }
        function move(step){
            if(available()&&!deleting){const i=current+step;if(i>=0&&i<photos.length)show(i);}
        }
        prev.onclick=()=>move(-1);next.onclick=()=>move(1);closeButton.onclick=close;
        dialog.addEventListener('close',close);
        dialog.addEventListener('keydown',event=>{
            if(event.key==='ArrowLeft'||event.key==='ArrowRight'){
                event.preventDefault();move(event.key==='ArrowLeft'?-1:1);
            }
        });
        frame.addEventListener('pointerdown',event=>{
            if(!available()||deleting||event.pointerType==='mouse'||event.isPrimary===false){gesture=null;return;}
            gesture={id:event.pointerId,x:event.clientX,y:event.clientY};
            try{frame.setPointerCapture(event.pointerId);}catch{}
        });
        frame.addEventListener('pointerup',event=>{
            const start=gesture;gesture=null;
            if(!start||start.id!==event.pointerId||!available()||deleting)return;
            const dx=event.clientX-start.x,dy=event.clientY-start.y;
            if(Math.abs(dx)>=45&&Math.abs(dx)>Math.abs(dy)*1.3)move(dx<0?1:-1);
        });
        frame.addEventListener('pointercancel',()=>{gesture=null;});
        if(remove)remove.onclick=async()=>{
            if(!available()||deleting||!confirm('Czy na pewno trwale usunąć to zdjęcie?'))return;
            const photo=photos[current];
            deleting=true;refreshButtons();status.textContent='Usuwanie zdjęcia…';
            try{
                const warning=await onDelete(photo);
                if(valid()&&warning)alert(warning);
                close();
                if(valid())onDeleted?.(photo);
            }catch(error){
                if(available()){
                    deleting=false;refreshButtons();status.textContent='Nie udało się usunąć zdjęcia: '+(error.message||'błąd');
                }
            }
        };
        try{dialog.showModal();closeButton.focus({preventScroll:true});show(index,initialBlob);}
        catch(error){close();throw error;}
        return viewer;
    }

    let activeProfilePhotoPreview=null;
    function closeProfilePhotoPreview(){
        if(activeProfilePhotoPreview)activeProfilePhotoPreview.close();
        activeProfilePhotoPreview=null;
    }


    // Tapeta jest przechowywana w prywatnym magazynie avatars.
    let pageBackgroundVersion = 0;
    let pageBackgroundUrl = null;
    const wallpaperExtensions = {
        "image/jpeg": "jpg",
        "image/png": "png",
        "image/webp": "webp",
        "image/gif": "gif"
    };
    const usesWallpaper = mode => mode === "cover" || mode === "tile";
    const validPageMode = value =>
        ["default", "color", "cover", "tile"].includes(value)
            ? value
            : "default";
    const validPageColor = value =>
        /^#[0-9a-f]{6}$/i.test(value || "") ? value : "#ffe4f2";

    function ownWallpaperPath(id, path) {
        const prefix = id + "/wallpaper-";
        return typeof path === "string" &&
            path.startsWith(prefix) &&
            /^[0-9a-f-]{36}\.(jpg|png|webp|gif)$/.test(path.slice(prefix.length));
    }

    function resetPageBackground() {
        pageBackgroundVersion++;
        document.body.classList.remove(
            "girls-profile-page-background",
            "girls-profile-page-cover",
            "girls-profile-page-tile"
        );
        document.body.style.removeProperty("--girls-profile-page-color");
        document.body.style.removeProperty("--girls-profile-wallpaper");
        if (pageBackgroundUrl) {
            URL.revokeObjectURL(pageBackgroundUrl);
            pageBackgroundUrl = null;
        }
    }

    async function applyPageBackground(client, data, currentRequest) {
        if (currentRequest !== requestId) return;
        resetPageBackground();
        if(data.__fullTheme)return true;

        const mode = validPageMode(data.page_background_mode);
        if (mode === "default") return true;

        document.body.classList.add("girls-profile-page-background");
        document.body.style.setProperty(
            "--girls-profile-page-color", validPageColor(data.page_background_color)
        );

        if (!usesWallpaper(mode)) return true;
        if (!ownWallpaperPath(data.id, data.page_background_path)) return false;

        document.body.classList.add("girls-profile-page-" + mode);
        const version = pageBackgroundVersion;
        let url = null;

        try {
            const { data: file, error } = await client.storage
                .from("avatars")
                .download(data.page_background_path);
            if (error) throw error;
            if (currentRequest !== requestId || version !== pageBackgroundVersion) return;

            url = URL.createObjectURL(file);
            const image = new Image();
            image.src = url;
            await image.decode();
            if (currentRequest !== requestId || version !== pageBackgroundVersion) return;

            pageBackgroundUrl = url;
            document.body.style.setProperty("--girls-profile-wallpaper", 'url("' + url + '")');
            return true;
        } catch (error) {
            // Nieudane pobranie nie blokuje profilu: pozostaje kolor tła.
            if (currentRequest === requestId && version === pageBackgroundVersion) {
                console.warn("Nie udało się wczytać tapety profilu:", error);
            }
            return false;
        } finally {
            if (url && url !== pageBackgroundUrl) URL.revokeObjectURL(url);
        }
    }

    async function validateWallpaper(file) {
        if (!wallpaperExtensions[file.type]) {
            throw new Error("Wybierz obraz JPG, PNG, WEBP lub GIF.");
        }
        if (file.size > 5 * 1024 * 1024) {
            throw new Error("Tapeta może mieć maksymalnie 5 MB.");
        }
        const url = URL.createObjectURL(file);
        try {
            const image = new Image();
            image.src = url;
            await image.decode();
            if (!image.naturalWidth || !image.naturalHeight) {
                throw new Error("Nieprawidłowy obraz.");
            }
        } catch {
            throw new Error("Nie udało się odczytać obrazu tapety.");
        } finally {
            URL.revokeObjectURL(url);
        }
    }

    function markProfileVisit(active) {
        document.body.classList.toggle("girls-profile-open",active);
        window.GirlsSiteTheme?.clearViewedProfile();
        document.dispatchEvent(new Event("girls-profile-theme-change"));
    }

    async function loadProfile(profileId) {
        closeProfilePhotoPreview();
        markProfileVisit(true);

        const currentRequest = ++requestId;
        resetProfileAppearance();
        resetProfileDecorations();
        resetPageBackground();

        notice.hidden = true;
        profile.hidden = false;
        profile.textContent = "Wczytywanie profilu...";

        try {

            const client = window.girlsDb;

            if (!client) {
                throw new Error("Brak połączenia z bazą.");
            }

            const { data: userData, error: userError } =
                await client.auth.getUser();

            if (userError || !userData.user) {
                throw new Error("Nie jesteś zalogowana.");
            }

            const targetId=profileId||userData.user.id;
            const [{data,error},themeResult]=await Promise.all([
                client.from("profiles").select("*").eq("id",targetId).maybeSingle(),
                window.GirlsSiteTheme
                    ?client.from("profile_theme_preferences").select("settings").eq("owner_id",targetId).maybeSingle()
                    :Promise.resolve({data:null,error:null})
            ]);

            if (currentRequest !== requestId) return;

            if (error) throw error;

            if (!data) {
                markProfileVisit(false);
                profile.textContent = "Nie znaleziono profilu.";
                return;
            }

           

// Do not change any profile data: the selected full theme is a separate snapshot.
if(themeResult.error)console.warn("Nie udało się wczytać pełnego motywu profilu:",themeResult.error.message);
data.__fullTheme=themeResult.error?null:themeResult.data?.settings||null;
showProfile(data);
const dollzNode=profile.querySelector('[data-profile-section="dollz"]');
if(dollzNode){
    dollzNode.dataset.dollzHidden=String(data.profile_sections?.dollzHidden===true);
    window.GirlsDollz?.mountProfile(dollzNode,data,()=>currentRequest===requestId&&!profile.hidden&&dollzNode.isConnected);
}
if(data.__fullTheme)window.GirlsSiteTheme?.showViewedProfile(data.id,data.__fullTheme);
applyPageBackground(client, data, currentRequest);

const guestbook = document.createElement("section");
guestbook.classList.add("girls-profile-box", "gb-social");
guestbook.dataset.profileSection = "guestbook";
guestbook.style.cssText = "margin-top:25px;border:1px solid var(--gst-border,#d78ab6);background:var(--gst-surface,#fff);";

guestbook.innerHTML = `
    <div class="panel-title" data-section-heading="guestbook">♡ KSIĘGA GOŚCI ♡</div>
    <div class="gb-body">
        <form id="guestbook-form">
            <textarea id="guestbook-message" placeholder="Zostaw po sobie ślad..." maxlength="2000" required aria-label="Nowy wpis"></textarea>
            <div class="gb-photo-controls">
                <label for="guestbook-photo">📷 Zdjęcie (opcjonalnie)</label>
                <input id="guestbook-photo" type="file" accept="image/*">
                <button id="guestbook-photo-clear" type="button" class="gb-btn" hidden>Usuń wybrane zdjęcie</button>
            </div>
            <img id="guestbook-photo-preview" class="gb-photo gb-photo-preview" alt="Podgląd wybranego zdjęcia" hidden>
            <p id="guestbook-photo-status" class="gb-photo-status" role="status" hidden></p>
            <button type="submit" class="gb-primary">Dodaj wpis ♡</button>
        </form>
        <p id="guestbook-status" role="status" aria-live="polite"></p>
        <div id="guestbook-entries"></div>
    </div>
`;
profile.appendChild(guestbook);

const guestForm = guestbook.querySelector("#guestbook-form");
const guestInput = guestbook.querySelector("#guestbook-message");
const guestStatus = guestbook.querySelector("#guestbook-status");
const guestEntries = guestbook.querySelector("#guestbook-entries");
const guestSubmit = guestForm.querySelector('button[type="submit"]');
const guestPhotoInput = guestbook.querySelector("#guestbook-photo");
const guestPhotoClear = guestbook.querySelector("#guestbook-photo-clear");
const guestPhotoPreview = guestbook.querySelector("#guestbook-photo-preview");
const guestPhotoStatus = guestbook.querySelector("#guestbook-photo-status");
const guestPhotoStorage = client.storage.from("guestbook-images");
const guestOwner = userData.user.id;
const guestActive = () => currentRequest === requestId && !profile.hidden && guestbook.isConnected;
const guestNodes = (tag, cls, text) => pNode(tag, cls, text);
const guestButton = (text, cls = "gb-btn") => pButton(text, cls);
const guestDate = value => new Date(value).toLocaleString("pl-PL");
const replyProjection = "id,entry_id,author_id,content,created_at,author:profiles!guestbook_replies_author_id_fkey(nickname)";
const reactionProjection = "owner_id,emoji,member:profiles!guestbook_reactions_owner_id_fkey(nickname)";
let guestLoadVersion = 0;
let guestbookReady = false;

    const PHOTO_SOURCE_LIMIT = 30 * 1024 * 1024;
    const PHOTO_EXTENSIONS = Object.freeze({
        'image/jpeg': 'jpg', 'image/png': 'png',
        'image/webp': 'webp', 'image/gif': 'gif'
    });

    function readPhotoWithReader(blob, method) {
        return new Promise((resolve, reject) => {
            const reader = new FileReader();
            reader.onload = () => resolve(reader.result);
            reader.onerror = () => reject(reader.error || new Error('Nie można odczytać danych zdjęcia.'));
            reader.onabort = () => reject(new Error('Odczyt zdjęcia został przerwany.'));
            try { reader[method](blob); } catch (error) { reject(error); }
        });
    }

    function photoMime(bytes) {
        const at = (offset, ...expected) => expected.every((value, i) => bytes[offset + i] === value);
        const ascii = (offset, length) => String.fromCharCode(...bytes.subarray(offset, offset + length));
        if (at(0, 0xff, 0xd8, 0xff)) return 'image/jpeg';
        if (at(0, 0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a)) return 'image/png';
        if (ascii(0, 4) === 'RIFF' && ascii(8, 4) === 'WEBP') return 'image/webp';
        if (['GIF87a', 'GIF89a'].includes(ascii(0, 6))) return 'image/gif';
        if (ascii(0, 2) === 'BM') return 'image/bmp';
        if (at(0, 0x49, 0x49, 0x2a, 0) || at(0, 0x4d, 0x4d, 0, 0x2a)) return 'image/tiff';
        if (ascii(4, 4) === 'ftyp') {
            const brands = [ascii(8, 4)];
            for (let i = 16; i + 4 <= Math.min(bytes.length, 64); i += 4) brands.push(ascii(i, 4));
            if (brands.some(x => ['avif', 'avis'].includes(x))) return 'image/avif';
            if (brands.some(x => ['heic', 'heix', 'hevc', 'hevx'].includes(x))) return 'image/heic';
            if (brands.some(x => ['mif1', 'msf1', 'heif'].includes(x))) return 'image/heif';
        }
        return null;
    }

    async function readSelectedPhoto(file) {
        if (!file) throw new Error('Najpierw wybierz zdjęcie.');
        if (file.size > PHOTO_SOURCE_LIMIT) throw new Error('Zdjęcie jest za duże (maks. 30 MB przed kompresją).');
        let data;
        try {
            if (typeof file.arrayBuffer !== 'function') throw new Error('Brak odczytu ArrayBuffer.');
            data = await file.arrayBuffer();
            if (!data?.byteLength) throw new Error('Pusty plik.');
        } catch (_) {
            try { data = await readPhotoWithReader(file, 'readAsArrayBuffer'); }
            catch (_) {
                throw new Error('Telefon nie udostępnił danych zdjęcia. Wybierz lokalny plik z aplikacji Pliki zamiast z Galerii.');
            }
        }
        if (!data?.byteLength) throw new Error('Telefon przekazał pusty plik. Wybierz zapisane na urządzeniu zdjęcie.');
        if (data.byteLength > PHOTO_SOURCE_LIMIT) throw new Error('Zdjęcie jest za duże (maks. 30 MB przed kompresją).');
        const mime = photoMime(new Uint8Array(data));
        if (!mime) throw new Error('Nie rozpoznano formatu zdjęcia. Zapisz kopię jako JPG lub PNG i wybierz ją ponownie.');
        return new Blob([data], { type: mime });
    }

    function loadPhotoImage(src) {
        return new Promise((resolve, reject) => {
            const image = new Image();
            const cleanup = () => { clearTimeout(timer); image.onload = null; image.onerror = null; };
            const failed = () => {
                cleanup();
                image.removeAttribute('src');
                reject(new Error('Nie można zdekodować obrazu.'));
            };
            const timer = setTimeout(failed, 15000);
            image.onload = () => {
                if (!image.naturalWidth || !image.naturalHeight) return failed();
                cleanup();
                resolve(image);
            };
            image.onerror = failed;
            try { image.src = src; } catch (_) { failed(); }
        });
    }

    // Try all three browser image-loading routes. No external conversion services.
    // Canvas encoding happens within the callback, so drawing failures also retry.
    async function withDecodedPhoto(blob, work) {
        let preparationFailure;
        const rememberFailure = error => {
            if (error?.photoPreparationError) preparationFailure = error;
        };
        let url, image;
        try {
            url = URL.createObjectURL(blob);
            image = await loadPhotoImage(url);
            return await work(image, image.naturalWidth, image.naturalHeight);
        } catch (error) { rememberFailure(error); }
        finally {
            if (image) image.removeAttribute('src');
            if (url) URL.revokeObjectURL(url);
        }

        if (typeof createImageBitmap === 'function') {
            let bitmap;
            try {
                bitmap = await createImageBitmap(blob);
                if (!bitmap.width || !bitmap.height) throw new Error('Nieprawidłowy rozmiar zdjęcia.');
                return await work(bitmap, bitmap.width, bitmap.height);
            } catch (error) { rememberFailure(error); }
            finally { bitmap?.close?.(); }
        }

        // A data URL avoids relying on the browser's blob-URL image loader.
        // Limit this last-resort base64 representation to avoid excessive phone memory.
        if (blob.size <= 15 * 1024 * 1024) {
            let image;
            try {
                const dataUrl = await readPhotoWithReader(blob, 'readAsDataURL');
                image = await loadPhotoImage(dataUrl);
                return await work(image, image.naturalWidth, image.naturalHeight);
            } catch (error) { rememberFailure(error); }
            finally { if (image) image.removeAttribute('src'); }
        }

        if (preparationFailure) throw preparationFailure;
        if (blob.type === 'image/heic' || blob.type === 'image/heif') {
            throw new Error('To zdjęcie jest w formacie HEIC/HEIF. Przeglądarka nie umie go odczytać. Zapisz kopię w formacie JPG.');
        }
        throw new Error('Przeglądarka nie może odczytać zdjęcia. Spróbuj wybrać plik z aplikacji Pliki albo zapisać jego kopię w Galerii.');
    }

    function photoPreparationError(message) {
        const error = new Error(message);
        error.photoPreparationError = true;
        return error;
    }

    function canvasPhoto(canvas, type, quality) {
        return new Promise((resolve, reject) => {
            try { canvas.toBlob(resolve, type, quality); }
            catch (_) { reject(photoPreparationError('Nie udało się przygotować obrazu.')); }
        });
    }

    function scaledPhotoCanvas(image, width, height, white = false) {
        if (!width || !height || !Number.isFinite(width) || !Number.isFinite(height)) {
            throw photoPreparationError('Nieprawidłowy rozmiar zdjęcia.');
        }
        const scale = Math.min(1, 1600 / Math.max(width, height));
        const canvas = document.createElement('canvas');
        canvas.width = Math.max(1, Math.round(width * scale));
        canvas.height = Math.max(1, Math.round(height * scale));
        const ctx = canvas.getContext('2d');
        if (!ctx) throw photoPreparationError('Nie udało się przygotować obrazu.');
        try {
            if (white) {
                ctx.fillStyle = '#ffffff';
                ctx.fillRect(0, 0, canvas.width, canvas.height);
            }
            ctx.drawImage(image, 0, 0, canvas.width, canvas.height);
            return { canvas, scale };
        } catch (error) {
            canvas.width = canvas.height = 1;
            throw error;
        }
    }


    async function prepareGuestPhoto(file) {
        const blob = await readSelectedPhoto(file);
        // Keep existing support for GIF and WebP animations, rather than flattening
        // them into a single canvas frame as part of this compatibility update.
        if (blob.type === 'image/gif' || blob.type === 'image/webp') {
            if (blob.size > 10 * 1024 * 1024) throw new Error('Zdjęcie przekracza 10 MB.');
            return blob;
        }
        return withDecodedPhoto(blob, async (image, width, height) => {
            const { canvas, scale } = scaledPhotoCanvas(image, width, height);
            try {
                let compressed = await canvasPhoto(canvas, 'image/webp', 0.8);
                // Some browsers fall back to PNG if their WebP encoder is unavailable.
                if (!compressed || !PHOTO_EXTENSIONS[compressed.type] ||
                    (compressed.type === 'image/png' && blob.type !== 'image/png')) {
                    const result = scaledPhotoCanvas(image, width, height, blob.type !== 'image/png');
                    try {
                        compressed = await canvasPhoto(result.canvas, blob.type === 'image/png' ? 'image/png' : 'image/jpeg', 0.82);
                    } finally { result.canvas.width = result.canvas.height = 1; }
                }
                if (compressed && PHOTO_EXTENSIONS[compressed.type] && compressed.size > 0 &&
                    compressed.size <= 10 * 1024 * 1024 &&
                    (compressed.size < blob.size || scale < 1 || !PHOTO_EXTENSIONS[blob.type] || blob.size > 10 * 1024 * 1024)) {
                    return compressed;
                }
                // Same size/quality behavior as before: retain small, decoded originals.
                if (PHOTO_EXTENSIONS[blob.type] && blob.size <= 10 * 1024 * 1024) return blob;
                throw photoPreparationError('Nie udało się zmniejszyć zdjęcia do 10 MB. Wybierz mniejszy plik.');
            } finally { canvas.width = canvas.height = 1; }
        });
    }


let guestPhotoBatch = null;
let guestPreviewUrl = null;
function clearGuestPreview() {
    if (guestPreviewUrl) URL.revokeObjectURL(guestPreviewUrl);
    guestPreviewUrl = null;
    guestPhotoPreview.onload = guestPhotoPreview.onerror = null;
    guestPhotoPreview.removeAttribute("src");
    guestPhotoPreview.hidden = true;
}
function resetGuestPhoto() {
    guestPhotoBatch = null;
    clearGuestPreview();
    guestPhotoInput.value = "";
    guestPhotoClear.hidden = true;
    guestPhotoStatus.hidden = true;
    guestPhotoStatus.textContent = "";
}
function prepareSelectedGuestPhoto() {
    const file = guestPhotoInput.files?.[0];
    if (!file) { resetGuestPhoto(); return null; }
    clearGuestPreview();
    const batch = { promise: null };
    guestPhotoBatch = batch;
    guestPhotoClear.hidden = false;
    guestPhotoStatus.hidden = false;
    guestPhotoStatus.textContent = "Przygotowywanie zdjęcia…";
    // Start reading bytes immediately when the phone returns from the picker.
    batch.promise = prepareGuestPhoto(file).then(blob => {
        if (guestPhotoBatch === batch && guestActive()) {
            guestPhotoStatus.textContent = "Zdjęcie gotowe do dodania.";
            try {
                const url = URL.createObjectURL(blob);
                guestPreviewUrl = url;
                guestPhotoPreview.onload = () => { URL.revokeObjectURL(url); if (guestPreviewUrl === url) guestPreviewUrl = null; };
                guestPhotoPreview.onerror = () => { URL.revokeObjectURL(url); if (guestPreviewUrl === url) clearGuestPreview(); };
                guestPhotoPreview.src = url;
                guestPhotoPreview.hidden = false;
            } catch (_) {}
        }
        return { blob };
    }).catch(error => {
        if (guestPhotoBatch === batch && guestActive()) guestPhotoStatus.textContent = error.message || "Nie udało się przygotować zdjęcia.";
        return { error };
    });
    return batch;
}
guestPhotoInput.addEventListener("change", prepareSelectedGuestPhoto);
guestPhotoClear.addEventListener("click", resetGuestPhoto);

async function renderGuestPhoto(entry, card) {
    if (!entry.image_path) return;
    const prefix = data.id + "/" + entry.author_id + "/";
    if (!entry.image_path.startsWith(prefix)) return;
    const caption = guestNodes("p", "gb-photo-status", "Wczytywanie zdjęcia…");
    card.append(caption);
    try {
        const { data: blob, error } = await guestPhotoStorage.download(entry.image_path);
        if (!guestActive() || !card.isConnected) return;
        if (error || !blob) throw error || new Error("Brak zdjęcia.");
        const image = guestNodes("img", "gb-photo");
        image.alt = "Zdjęcie dodane do wpisu";
        const url = URL.createObjectURL(blob);
        image.onload = () => URL.revokeObjectURL(url);
        image.onerror = () => {
            URL.revokeObjectURL(url);
            if (card.isConnected) image.replaceWith(guestNodes("p", "gb-photo-status", "Nie udało się wyświetlić zdjęcia."));
        };
        caption.replaceWith(image);
        image.src = url;
    } catch (error) {
        if (guestActive() && card.isConnected) caption.textContent = "Nie udało się wczytać zdjęcia.";
    }
}

async function removeGuestPhoto(path) {
    if (!path) return true;
    try {
        const {error} = await guestPhotoStorage.remove([path]);
        return !error;
    } catch (_) { return false; }
}


function guestError(message) {
    if (guestActive()) guestStatus.textContent = message;
}
function guestEmpty() {
    if (!guestEntries.children.length) guestEntries.append(guestNodes("p", "gb-empty", "Nie ma jeszcze żadnych wpisów."));
}

async function loadGuestbook() {
    const version = ++guestLoadVersion;
    const { data: entries, error } = await client
        .from("guestbook")
        .select(`
            id,author_id,message,created_at,image_path,
            author:profiles!guestbook_author_id_fkey(nickname),
            replies:guestbook_replies(${replyProjection}),
            reactions:guestbook_reactions(${reactionProjection})
        `)
        .eq("profile_id", data.id)
        .order("created_at", { ascending: false });

    if (!guestActive() || version !== guestLoadVersion) return;
    if (error) {
        guestError("Nie udało się wczytać księgi gości: " + error.message);
        return;
    }
    guestbookReady = true;
    guestEntries.replaceChildren();
    for (const entry of entries || []) guestEntries.append(renderGuestEntry(entry));
    guestEmpty();
}

function renderGuestEntry(entry) {
    const card = guestNodes("article", "gb-entry");
    let reactions = Array.isArray(entry.reactions) ? [...entry.reactions] : [];
    let replies = Array.isArray(entry.replies) ? [...entry.replies].sort((a,b) => String(a.created_at).localeCompare(String(b.created_at))) : [];
    let reactionBusy = false, replyBusy = false, deleting = false;
    const valid = () => guestActive() && card.isConnected && !deleting;

    const header = guestNodes("div", "gb-entry-head");
    header.append(
        guestNodes("b", "gb-author", entry.author?.nickname || "Użytkowniczka"),
        guestNodes("time", "gb-date", guestDate(entry.created_at))
    );
    const message = guestNodes("p", "gb-message", entry.message || "");
    card.append(header, message);
    if (entry.image_path) void renderGuestPhoto(entry, card);

    const social = guestNodes("div", "gb-actions");
    const chips = guestNodes("div", "girls-reaction-chip-list");
    const reactionButton = guestButton("☺ Reaguj", "girls-reaction-action");
    const replyButton = guestButton("💬 Odpowiedz");
    const people = guestNodes("p", "girls-reaction-people");
    social.append(chips, reactionButton, replyButton);
    if (entry.author_id === guestOwner || data.id === guestOwner) {
        const del = guestButton("Usuń wpis");
        del.addEventListener("click", async () => {
            if (!valid() || reactionBusy || replyBusy || !confirm("Czy usunąć ten wpis wraz z odpowiedziami i reakcjami?")) return;
            deleting = true;
            del.disabled = true;
            try {
                const { error } = await client.from("guestbook")
                    .delete().eq("id", entry.id).select("id").single();
                if (error) throw error;
                if (guestActive()) { card.remove(); guestEmpty(); }
                const removed = await removeGuestPhoto(entry.image_path);
                if (!removed) guestError("Wpis usunięto, ale nie udało się usunąć pliku zdjęcia.");
            } catch (error) {
                guestError("Błąd usuwania: " + error.message);
                deleting = false;
                del.disabled = false;
            }
        });
        social.append(del);
    }
    card.append(social, people);

    const repliesBox = guestNodes("div", "gb-replies");
    const form = guestNodes("form", "gb-reply-form");
    form.hidden = true;
    const textarea = guestNodes("textarea");
    textarea.placeholder = "Napisz odpowiedź…";
    textarea.maxLength = 2000;
    textarea.required = true;
    textarea.setAttribute("aria-label", "Odpowiedź na wpis");
    const formActions = guestNodes("div", "gb-actions");
    const submit = guestNodes("button", "gb-primary", "Wyślij odpowiedź");
    submit.type = "submit";
    const cancel = guestButton("Anuluj");
    cancel.addEventListener("click", () => {
        if (replyBusy) return;
        form.hidden = true;
        replyButton.setAttribute("aria-expanded", "false");
    });
    formActions.append(submit, cancel);
    form.append(textarea, formActions);
    replyButton.setAttribute("aria-expanded", "false");
    replyButton.addEventListener("click", () => {
        if (!valid()) return;
        form.hidden = !form.hidden;
        replyButton.setAttribute("aria-expanded", String(!form.hidden));
        if (!form.hidden) textarea.focus();
    });
    card.append(repliesBox, form);

    function renderReactions() {
        const own = reactions.find(row => row.owner_id === guestOwner);
        reactionButton.textContent = own ? own.emoji + " Zmień reakcję" : "☺ Reaguj";
        reactionButton.disabled = reactionBusy || !window.GirlsReactions;
        reactionButton.setAttribute("aria-pressed", String(!!own));
        window.GirlsReactions?.render({
            container: chips, people, rows: reactions, ownerId: guestOwner,
            onChoose: changeReaction, disabled: reactionBusy
        });
    }

    reactionButton.addEventListener("click", () => {
        if (!valid() || reactionBusy) return;
        window.GirlsReactions?.open({
            current: reactions.find(row => row.owner_id === guestOwner)?.emoji,
            valid,
            onChoose: changeReaction
        });
    });

    async function changeReaction(emoji) {
        if (!valid() || reactionBusy) return;
        reactionBusy = true;
        renderReactions();
        guestError("");
        try {
            const previous = reactions.find(row => row.owner_id === guestOwner);
            const table = client.from("guestbook_reactions");
            if (previous && (!emoji || previous.emoji === emoji)) {
                const { error } = await table.delete().eq("entry_id", entry.id).eq("owner_id", guestOwner);
                if (error) throw error;
                reactions = reactions.filter(row => row.owner_id !== guestOwner);
            } else if (emoji) {
                const result = previous
                    ? await table.update({ emoji }).eq("entry_id", entry.id).eq("owner_id", guestOwner).select(reactionProjection).single()
                    : await table.insert({ entry_id: entry.id, emoji }).select(reactionProjection).single();
                if (result.error) throw result.error;
                reactions = reactions.filter(row => row.owner_id !== guestOwner);
                reactions.push(result.data);
            }
        } catch (error) {
            guestError("Błąd reakcji: " + error.message);
        } finally {
            reactionBusy = false;
            if (valid()) renderReactions();
        }
    }

    function renderReplies() {
        repliesBox.replaceChildren();
        repliesBox.hidden = !replies.length;
        replyButton.textContent = "💬 Odpowiedz" + (replies.length ? " · " + replies.length : "");
        for (const reply of replies) {
            const item = guestNodes("div", "gb-reply");
            const head = guestNodes("div", "gb-entry-head");
            head.append(
                guestNodes("b", "gb-author", reply.author?.nickname || "Użytkowniczka"),
                guestNodes("time", "gb-date", guestDate(reply.created_at))
            );
            item.append(head, guestNodes("p", "gb-message", reply.content || ""));
            if (reply.author_id === guestOwner || data.id === guestOwner) {
                const delReply = guestButton("Usuń odpowiedź");
                delReply.addEventListener("click", async () => {
                    if (!valid() || replyBusy || !confirm("Czy usunąć tę odpowiedź?")) return;
                    replyBusy = true;
                    delReply.disabled = true;
                    try {
                        const { error } = await client.from("guestbook_replies")
                            .delete().eq("id", reply.id).select("id").single();
                        if (error) throw error;
                        replies = replies.filter(row => row.id !== reply.id);
                        guestError("");
                        if (valid()) renderReplies();
                    } catch (error) { guestError("Błąd usuwania odpowiedzi: " + error.message); }
                    finally { replyBusy = false; delReply.disabled = false; }
                });
                item.append(delReply);
            }
            repliesBox.append(item);
        }
    }

    form.addEventListener("submit", async event => {
        event.preventDefault();
        const text = textarea.value.trim();
        if (!valid() || replyBusy || !text || text.length > 2000) return;
        replyBusy = true;
        submit.disabled = true;
        guestError("");
        try {
            const { data: reply, error } = await client.from("guestbook_replies")
                .insert({ entry_id: entry.id, content: text })
                .select(replyProjection).single();
            if (error) throw error;
            if (!valid()) return;
            replies.push(reply);
            textarea.value = "";
            form.hidden = true;
            replyButton.setAttribute("aria-expanded", "false");
            renderReplies();
        } catch (error) {
            guestError("Błąd odpowiedzi: " + error.message);
        } finally {
            replyBusy = false;
            submit.disabled = false;
        }
    });
    renderReactions();
    renderReplies();
    return card;
}

guestForm.addEventListener("submit", async event => {
    event.preventDefault();
    const message = guestInput.value.trim();
    if (!guestActive() || !message || message.length > 2000 || guestSubmit.disabled) return;
    let batch = guestPhotoBatch;
    if (!batch && guestPhotoInput.files?.length) batch = prepareSelectedGuestPhoto();
    guestSubmit.disabled = guestInput.disabled = guestPhotoInput.disabled = guestPhotoClear.disabled = true;
    guestError("Dodawanie wpisu...");
    let path = null, uploaded = false, committed = false;
    try {
        if (batch) {
            const result = await batch.promise;
            if (result.error) throw result.error;
            if (!result.blob || !PHOTO_EXTENSIONS[result.blob.type]) throw new Error("Nieprawidłowy format zdjęcia.");
            path = data.id + "/" + guestOwner + "/" + crypto.randomUUID() + "." + PHOTO_EXTENSIONS[result.blob.type];
            const { error: uploadError } = await guestPhotoStorage.upload(path, result.blob,
                { contentType: result.blob.type, upsert: false, cacheControl: "60" });
            if (uploadError) throw uploadError;
            uploaded = true;
        }
        const payload = { profile_id: data.id, message };
        if (path) payload.image_path = path;
        const { data: entry, error } = await client.from("guestbook")
            .insert(payload)
            .select("id,author_id,message,created_at,image_path,author:profiles!guestbook_author_id_fkey(nickname)")
            .single();
        if (error) throw error;
        committed = true;
        if (!guestActive()) return;
        guestInput.value = "";
        resetGuestPhoto();
        guestError("");
        if (guestbookReady) {
            guestEntries.querySelector(".gb-empty")?.remove();
            guestEntries.prepend(renderGuestEntry(entry));
        } else {
            await loadGuestbook();
        }
    } catch (error) {
        if (uploaded && !committed) {
            // A request can time out after the INSERT committed. Never delete a
            // possibly referenced object until a fresh SELECT proves no row exists.
            try {
                const result = await client.from("guestbook").select("id").eq("image_path",path).maybeSingle();
                if (!result.error && !result.data) await removeGuestPhoto(path);
                if (!result.error && result.data) {
                    if (guestActive()) { guestInput.value=""; resetGuestPhoto(); guestError("Wpis zapisany."); await loadGuestbook(); }
                    return;
                }
            } catch (_) {}
        }
        guestError("Błąd: " + error.message);
    }
    finally { guestSubmit.disabled = guestInput.disabled = guestPhotoInput.disabled = guestPhotoClear.disabled = false; }
});

loadGuestbook().catch(error => guestError(error.message));





const gallery = document.createElement("section");
gallery.classList.add("girls-profile-box","girls-profile-gallery");

gallery.style.cssText = `
    margin-top: 25px;
    border: 1px solid #d78ab6;
    background: white;
`;

gallery.innerHTML = `
    <div class="panel-title" data-section-heading="gallery">
        📷 MOJE FOTECZKI ♡
    </div>

    <div style="padding: 15px;">

        <form id="gallery-form">

            <label>
                <b>Wybierz zdjęcie</b>
                <input
                    id="gallery-file"
                    type="file"
                    accept="image/jpeg,image/png,image/webp,image/gif"
                    required
                    style="display:block; width:100%; margin:10px 0;"
                >
            </label>

            <input
                id="gallery-caption"
                placeholder="Podpis zdjęcia (opcjonalnie)"
                maxlength="500"
                style="
                    width:100%;
                    padding:10px;
                    border:1px solid #d78ab6;
                    background:#fff5fb;
                    font:inherit;
                "
            >

            <button type="submit"
                style="
                    background:#c52380;
                    color:white;
                    border:none;
                    padding:10px 15px;
                    margin-top:10px;
                    cursor:pointer;
                ">
                ＋ Dodaj zdjęcie
            </button>

        </form>

        <p id="gallery-status" role="status"></p>

        <div class="photos" id="gallery-grid"></div>

    </div>
`;

const galleryGroup = document.createElement("div");
galleryGroup.dataset.profileSection = "gallery";
galleryGroup.append(gallery);
profile.appendChild(galleryGroup);

const galleryForm = gallery.querySelector("#gallery-form");
const galleryFile = gallery.querySelector("#gallery-file");
const galleryCaption = gallery.querySelector("#gallery-caption");
const galleryStatus = gallery.querySelector("#gallery-status");
const galleryGrid = gallery.querySelector("#gallery-grid");
const gallerySubmit = galleryForm.querySelector("button");

const galleryStorage = client.storage.from("profile-gallery");

const galleryIsOwner = data.id === userData.user.id;

galleryForm.hidden = !galleryIsOwner;

function gallerySmallButton(title) {

    const button = document.createElement("button");

    button.type = "button";
    button.textContent = title;

    button.style.cssText = `
        background:white;
        color:#c52380;
        border:1px solid #d78ab6;
        padding:6px 8px;
        margin:3px;
        cursor:pointer;
        font-size:11px;
    `;

    return button;
}

async function compressGalleryImage(file) {

    if (file.type === "image/gif") {
        return file;
    }

    const url = URL.createObjectURL(file);

    try {

        const image = new Image();
        image.src = url;

        await image.decode();

        const scale = Math.min(
            1,
            1600 / Math.max(image.naturalWidth, image.naturalHeight)
        );

        const canvas = document.createElement("canvas");

        canvas.width = Math.max(
            1, Math.round(image.naturalWidth * scale)
        );

        canvas.height = Math.max(
            1, Math.round(image.naturalHeight * scale)
        );

        const ctx = canvas.getContext("2d");

        ctx.fillStyle = "white";
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        ctx.drawImage(
            image, 0, 0, canvas.width, canvas.height
        );

        const compressed = await new Promise(resolve => {
            canvas.toBlob(resolve, "image/jpeg", 0.82);
        });

        if (!compressed) {
            throw new Error("Nie udało się przygotować zdjęcia.");
        }

        return compressed;

    } finally {

        URL.revokeObjectURL(url);

    }
}

function galleryDataUrl(blob) {

    return new Promise((resolve, reject) => {

        const reader = new FileReader();

        reader.onload = () => resolve(reader.result);
        reader.onerror = reject;

        reader.readAsDataURL(blob);

    });
}

let galleryLoadId = 0;

async function loadGallery() {
    if(currentRequest!==requestId||profile.hidden)return;
    closeProfilePhotoPreview();

    const loadId = ++galleryLoadId;

    const { data: photos, error } = await client
        .from("profile_photos")
        .select("*")
        .eq("profile_id", data.id)
        .order("created_at", { ascending: false }).order("id", { ascending: false });

    if (currentRequest !== requestId ||
        loadId !== galleryLoadId) return;

    if (error) throw error;

    galleryGrid.replaceChildren();

    if (!photos.length) {
        galleryGrid.textContent = "Nie ma jeszcze żadnych zdjęć.";
        return;
    }

    photos.forEach(photo => {

        const card = document.createElement("div");

        card.style.cssText = `
            border:1px solid #d78ab6;
            background:#fff5fb;
            min-width:0;
        `;

        const picture = document.createElement("img");

        picture.alt = photo.caption || "Zdjęcie z galerii";

        picture.style.cssText = `
            display:block;
            width:100%;
            aspect-ratio:1;
            object-fit:cover;
            background:#fce2f1;
            cursor:pointer;
        `;

        const caption = document.createElement("div");

        caption.textContent = photo.caption;

        caption.style.cssText = `
            padding:8px;
            overflow-wrap:anywhere;
            white-space:pre-wrap;
        `;

        card.append(picture, caption);

        galleryStorage.download(photo.photo_path)
            .then(async ({ data: file, error }) => {

                if (error) throw error;

                const src = await galleryDataUrl(file);

                if (currentRequest !== requestId ||
                    loadId !== galleryLoadId) return;

                picture.src = src;

                picture.tabIndex=0;
                picture.setAttribute('role','button');
                picture.setAttribute('aria-label','Powiększ zdjęcie'+(photo.caption?': '+photo.caption:''));
                picture.addEventListener('click',()=>{
                    if(currentRequest!==requestId||loadId!==galleryLoadId||profile.hidden)return;
                    closeProfilePhotoPreview();
                    activeProfilePhotoPreview=createPhotoViewer({
                        photos,index:photos.findIndex(p=>p.id===photo.id),initialBlob:file,
                        valid:()=>currentRequest===requestId&&loadId===galleryLoadId&&!profile.hidden&&gallery.isConnected,
                        loadPhoto:async p=>{
                            const {data,error}=await galleryStorage.download(p.photo_path);
                            if(error)throw error;
                            return data;
                        },
                        onClose:viewer=>{if(activeProfilePhotoPreview===viewer)activeProfilePhotoPreview=null;}
                    });
                });
                picture.addEventListener('keydown',event=>{
                    if(event.key==='Enter'||event.key===' '){event.preventDefault();picture.click();}
                });

            })
            .catch(() => {
                picture.alt = "Nie udało się wczytać zdjęcia.";
            });

        if (galleryIsOwner) {

            const editCaption =
                gallerySmallButton("✎ Edytuj podpis");

            editCaption.addEventListener("click", async () => {

                const text = prompt(
                    "Nowy podpis zdjęcia:",
                    photo.caption
                );

                if (text === null) return;

                if (text.length > 500) {
                    galleryStatus.textContent =
                        "Podpis jest za długi.";
                    return;
                }

                editCaption.disabled = true;

                try {

                    const { error } = await client
                        .from("profile_photos")
                        .update({ caption: text.trim() })
                        .eq("id", photo.id)
                        .select("id")
                        .single();

                    if (error) throw error;

                    await loadGallery();

                } catch (error) {

                    galleryStatus.textContent = error.message;

                } finally {

                    editCaption.disabled = false;

                }
            });

            const deletePhoto =
                gallerySmallButton("Usuń");

            deletePhoto.addEventListener("click", async () => {

                if (!confirm("Czy usunąć to zdjęcie?")) return;

                deletePhoto.disabled = true;

                try {

                    const { error } = await client
                        .from("profile_photos")
                        .delete()
                        .eq("id", photo.id)
                        .select("id")
                        .single();

                    if (error) throw error;

                    const { error: fileError } =
                        await galleryStorage.remove([
                            photo.photo_path
                        ]);

                    galleryStatus.textContent = fileError
                        ? "Usunięto wpis, ale nie plik z pamięci."
                        : "Zdjęcie usunięte.";

                    await loadGallery();

                } catch (error) {

                    galleryStatus.textContent = error.message;

                } finally {

                    deletePhoto.disabled = false;

                }
            });

            card.append(editCaption, deletePhoto);
        }

        galleryGrid.appendChild(card);

    });
}

galleryForm.addEventListener("submit", async event => {

    event.preventDefault();

    if (!galleryIsOwner) return;

    const original = galleryFile.files[0];

    if (!original) return;

    const allowed = [
        "image/jpeg",
        "image/png",
        "image/webp",
        "image/gif"
    ];

    if (!allowed.includes(original.type)) {

        galleryStatus.textContent = "Nieobsługiwany format.";
        return;

    }

    gallerySubmit.disabled = true;
    galleryFile.disabled = true;
    galleryCaption.disabled = true;

    galleryStatus.textContent = "Przygotowywanie zdjęcia...";

    try {

        const file = await compressGalleryImage(original);

        if (file.size > 10 * 1024 * 1024) {

            throw new Error("Zdjęcie przekracza limit 10 MB.");

        }

        const extension =
            file.type === "image/gif" ? "gif" : "jpg";

        const path =
            data.id + "/" +
            crypto.randomUUID() + "." + extension;

        galleryStatus.textContent = "Przesyłanie zdjęcia...";

        const { error: uploadError } =
            await galleryStorage.upload(path, file, {
                contentType: file.type,
                upsert: false
            });

        if (uploadError) throw uploadError;

        const { error: insertError } = await client
            .from("profile_photos")
            .insert({
                photo_path: path,
                caption: galleryCaption.value.trim()
            });

        if (insertError) {

            throw new Error(
                "Plik przesłany, ale nie zapisano wpisu: " +
                insertError.message
            );

        }

        galleryFile.value = "";
        galleryCaption.value = "";

        galleryStatus.textContent = "Zdjęcie dodane! ♡";

        await loadGallery();

    } catch (error) {

        galleryStatus.textContent = "Błąd: " + error.message;

    } finally {

        gallerySubmit.disabled = false;
        galleryFile.disabled = false;
        galleryCaption.disabled = false;

    }

});

loadGallery().catch(error => {
    galleryStatus.textContent = error.message;
});

if (!data.avatar_path) {
    const picture = profile.querySelector(".profile-picture");
    picture.removeAttribute("src");
    picture.alt = "Brak zdjęcia profilowego";
    picture.style.background = "#f5cce3";
}


if (data.id !== userData.user.id) {

    function validColor(value, fallback) {
        return /^#[0-9a-f]{6}$/i.test(value)
            ? value
            : fallback;
    }

    const visitorTheme = validColor(
        data.theme_color, "#c52380"
    );

    const visitorBackground = validColor(
        data.background_color, "#ffe4f2"
    );

    const visitorText = validColor(
        data.text_color, "#632344"
    );

    const visitorLayout =
        profile.querySelector(".profile-layout");

    visitorLayout.style.backgroundColor = visitorBackground;
    visitorLayout.style.color = visitorText;
    visitorLayout.style.padding = "12px";

    profile.querySelector(".profile-nickname")
        .style.color = visitorTheme;

    profile.querySelectorAll(".profile-heading")
        .forEach(element => {

            element.style.backgroundColor =
                `color-mix(in srgb, ${visitorTheme} 25%, ${visitorBackground})`;

        });

    profile.querySelectorAll(".profile-row")
        .forEach(element => {

            element.style.backgroundColor =
                `color-mix(in srgb, ${visitorTheme} 8%, white)`;

        });

    const visitorPicture =
        profile.querySelector(".profile-picture");

    visitorPicture.style.borderColor = visitorTheme;

    const visitorCover = document.createElement("img");

    visitorCover.alt = "Okładka profilu";
    visitorCover.hidden = true;

    visitorCover.style.cssText = `
        display: block;
        width: 100%;
        aspect-ratio: 4 / 1;
        object-fit: cover;
        border: 2px solid ${visitorTheme};
        margin-bottom: 20px;
    `;

    profile.prepend(visitorCover);

    async function loadVisitorImage(path, element) {

        if (!path) return;

        const { data: file, error } = await client
            .storage
            .from("avatars")
            .download(path);

        if (error) throw error;

        if (currentRequest !== requestId) return;

        const url = URL.createObjectURL(file);

        try {

            element.src = url;

            await element.decode();

            if (currentRequest === requestId) {
                element.hidden = false;
            }

        } finally {

            URL.revokeObjectURL(url);

        }
    }

    loadVisitorImage(data.avatar_path, visitorPicture)
        .catch(() => {
            visitorPicture.alt =
                "Nie udało się wczytać zdjęcia.";
        });

    loadVisitorImage(data.cover_path, visitorCover)
        .catch(() => {
            visitorCover.hidden = true;
        });

    applyProfileAppearance(data.profile_style, data);
    mountProfileDecorations(client, data, currentRequest);
    mountProfileSections(client,data,currentRequest);
    return;
}


const editButton = document.createElement("button");

editButton.textContent = "✎ Edytuj profil";
editButton.type = "button";
editButton.style.cssText = `
    background: #c52380;
    color: white;
    border: none;
    padding: 10px 15px;
    margin-bottom: 15px;
    cursor: pointer;
`;

const editor = document.createElement("form");
editor.hidden = true;
editor.style.cssText = `
    background: #fff0f8;
    border: 1px solid #d78ab6;
    padding: 15px;
    margin-bottom: 15px;
`;

const profileLayout =
    profile.querySelector(".profile-layout");

profile.querySelector(".profile-nickname")
    .after(editButton, editor);

const editFields = [
    ["nickname", "Nick"],
    ["display_name", "Imię"],
    ["age", "Wiek (opcjonalnie)"],
    ["bio", "Opis o sobie"],
    ["favorite_song", "Ulubiona piosenka"],
    ["favorite_color", "Ulubiony kolor"],
    ["favorite_movie", "Ulubiony film"],
    ["favorite_animal", "Ulubione zwierzę"],
    ["most_hated", "Najbardziej znienawidzona rzecz ever"]
];

const inputs = {};

editFields.forEach(([key, title]) => {

    const label = document.createElement("label");
    label.textContent = title;
    label.style.cssText = `
        display: block;
        font-weight: bold;
        margin: 10px 0 5px;
    `;

    const input = document.createElement(
        key === "bio" ? "textarea" : "input"
    );

    input.value = data[key] ?? "";

    input.style.cssText = `
        display: block;
        width: 100%;
        padding: 10px;
        margin-bottom: 10px;
        border: 1px solid #d78ab6;
        background: white;
        font: inherit;
        color: #632344;
    `;

    if (key === "nickname") {
        input.required = true;
        input.maxLength = 40;
    }

    if (key === "age") {
        input.type = "number";
        input.min = 1;
        input.max = 120;
        input.step = 1;
    }

    if (key === "bio") {
        input.rows = 4;
    }

    inputs[key] = input;
    label.appendChild(input);
    editor.appendChild(label);

});

const colorFields = [
    ["theme_color", "Kolor nagłówków", "#c52380"],
    ["background_color", "Kolor tła profilu", "#ffe4f2"],
    ["text_color", "Kolor tekstu", "#632344"]
];

const colors = {};

colorFields.forEach(([key, title, fallback]) => {

    const label = document.createElement("label");
    label.textContent = title;

    label.style.cssText = `
        display: block;
        font-weight: bold;
        margin: 15px 0;
    `;

    const input = document.createElement("input");
    input.type = "color";

    input.value = /^#[0-9a-f]{6}$/i.test(data[key])
        ? data[key]
        : fallback;

    input.style.cssText = `
        display: block;
        width: 80px;
        height: 40px;
        margin-top: 8px;
        cursor: pointer;
    `;

    colors[key] = input.value;
    if(!data.__fullTheme){
        inputs[key] = input;
        editFields.push([key, title]);
        label.appendChild(input);
        editor.appendChild(label);
    }

});

// Tło całej strony jest niezależne od dotychczasowych kolorów profilu.
const backgroundSettings = document.createElement("fieldset");
backgroundSettings.className = "profile-page-background-settings";
backgroundSettings.innerHTML = `
    <legend>🎨 Tło całej strony</legend>
    <label>
        Sposób wyświetlania
        <select id="profile-page-background-mode">
            <option value="default">Domyślny różowy wzorek</option>
            <option value="color">Jednolity kolor</option>
            <option value="cover">Tapeta na cały ekran</option>
            <option value="tile">Powtarzający się wzorek</option>
        </select>
    </label>
    <label id="profile-page-background-color-label">
        Kolor tła strony
        <input id="profile-page-background-color" type="color">
    </label>
    <div id="profile-page-background-file-row">
        <label>
            Wgraj tapetę (JPG, PNG, WEBP, GIF; do 5 MB)
            <input id="profile-page-background-file" type="file"
                accept="image/jpeg,image/png,image/webp,image/gif">
        </label>
        <p id="profile-page-background-file-note"></p>
    </div>
    <p id="profile-page-background-note"></p>
    <button type="button" id="profile-page-background-save">Zapisz tło strony</button>
    <p id="profile-page-background-status" role="status" aria-live="polite"></p>
`;
editor.appendChild(backgroundSettings);
if(data.__fullTheme){
    backgroundSettings.classList.add('girls-profile-theme-hidden');
    const hint=pNode('p','girls-p-note','Motyw profilu (kolory, tło, czcionkę i efekty) zmienisz w osobnym edytorze motywu.');
    editor.append(hint);
}

const pageMode = backgroundSettings.querySelector("#profile-page-background-mode");
const pageColor = backgroundSettings.querySelector("#profile-page-background-color");
const pageFile = backgroundSettings.querySelector("#profile-page-background-file");
const pageColorLabel = backgroundSettings.querySelector("#profile-page-background-color-label");
const pageFileRow = backgroundSettings.querySelector("#profile-page-background-file-row");
const pageFileNote = backgroundSettings.querySelector("#profile-page-background-file-note");
const pageNote = backgroundSettings.querySelector("#profile-page-background-note");
const pageSaveButton = backgroundSettings.querySelector("#profile-page-background-save");
const pageSaveStatus = backgroundSettings.querySelector("#profile-page-background-status");

function syncBackgroundSettings() {
    const mode = pageMode.value;
    const hasWallpaper = ownWallpaperPath(data.id, data.page_background_path);
    pageColorLabel.hidden = mode !== "color";
    pageFileRow.hidden = !usesWallpaper(mode);

    if (usesWallpaper(mode)) {
        pageFileNote.textContent = pageFile.files[0]
            ? "Nowa tapeta zostanie zapisana razem z profilem."
            : hasWallpaper
                ? "Masz już tapetę. Wgraj nową tylko jeśli chcesz ją zmienić."
                : "Wybierz obrazek, który ma być tapetą.";
        pageNote.textContent = mode === "tile"
            ? "Obrazek będzie powtarzany. Najlepiej sprawdza się mały wzór."
            : "Tapeta wypełni ekran bez rozciągania proporcji.";
    } else {
        pageFile.value = "";
        pageNote.textContent = hasWallpaper
            ? "Po zapisaniu obecna tapeta zostanie usunięta."
            : "To tło będzie widoczne wyłącznie podczas oglądania Twojego profilu.";
    }
}

function resetBackgroundSettings() {
    pageMode.value = validPageMode(data.page_background_mode);
    pageColor.value = validPageColor(data.page_background_color);
    pageFile.value = "";
    syncBackgroundSettings();
}

pageMode.addEventListener("change", () => {
    pageSaveStatus.textContent = "";
    syncBackgroundSettings();
});
pageFile.addEventListener("change", () => {
    pageSaveStatus.textContent = "";
    syncBackgroundSettings();
});
pageColor.addEventListener("input", () => pageSaveStatus.textContent = "");
resetBackgroundSettings();

profileLayout.style.backgroundColor = colors.background_color;
profileLayout.style.color = colors.text_color;
profileLayout.style.padding = "12px";

profile.querySelector(".profile-nickname").style.color =
    colors.theme_color;

profile.querySelectorAll(".profile-heading").forEach(element => {
    element.style.backgroundColor =
        `color-mix(in srgb, ${colors.theme_color} 25%, ${colors.background_color})`;
});

profile.querySelectorAll(".profile-row").forEach(element => {
    element.style.backgroundColor =
        `color-mix(in srgb, ${colors.theme_color} 8%, white)`;
});

profile.querySelector(".profile-picture").style.borderColor =
    colors.theme_color;

const saveButton = document.createElement("button");
saveButton.type = "submit";
saveButton.textContent = "Zapisz zmiany";
saveButton.style.cssText = `
    background: #c52380;
    color: white;
    border: none;
    padding: 10px 15px;
    cursor: pointer;
`;

const cancelButton = document.createElement("button");
cancelButton.type = "button";
cancelButton.textContent = "Anuluj";
cancelButton.style.cssText = `
    background: white;
    color: #c52380;
    border: 1px solid #d78ab6;
    padding: 10px 15px;
    margin-left: 10px;
    cursor: pointer;
`;

const status = document.createElement("p");
status.setAttribute("role", "status");


const avatarLabel = document.createElement("label");
avatarLabel.textContent = "Zdjęcie profilowe";
avatarLabel.style.cssText = `
    display: block;
    font-weight: bold;
    margin: 20px 0 10px;
`;

const avatarInput = document.createElement("input");
avatarInput.type = "file";
avatarInput.accept = "image/jpeg,image/png,image/webp,image/gif";
avatarInput.style.cssText = `
    display: block;
    width: 100%;
    margin: 10px 0;
`;

const avatarButton = document.createElement("button");
avatarButton.type = "button";
avatarButton.textContent = "Zapisz nowe zdjęcie";
avatarButton.style.cssText = `
    background: #c52380;
    color: white;
    border: none;
    padding: 10px 15px;
    margin-bottom: 20px;
    cursor: pointer;
`;

const avatarStatus = document.createElement("p");
avatarStatus.setAttribute("role", "status");

avatarLabel.appendChild(avatarInput);

editor.append(
    avatarLabel,
    avatarButton,
    avatarStatus,
    saveButton,
    cancelButton,
    status
);


const avatarStorage = client.storage.from("avatars");

const coverPicture = document.createElement("img");

coverPicture.alt = "Okładka profilu";
coverPicture.hidden = true;

coverPicture.style.cssText = `
    display: block;
    width: 100%;
    aspect-ratio: 4 / 1;
    object-fit: cover;
    border: 2px solid ${colors.theme_color};
    margin-bottom: 20px;
`;

profile.prepend(coverPicture);

const coverLabel = document.createElement("label");
coverLabel.textContent = "Okładka profilu";
coverLabel.style.cssText = `
    display: block;
    font-weight: bold;
    margin: 20px 0 10px;
`;

const coverInput = document.createElement("input");

coverInput.type = "file";
coverInput.accept = "image/jpeg,image/png,image/webp,image/gif";

coverInput.style.cssText = `
    display: block;
    width: 100%;
    margin: 10px 0;
`;

const coverButton = document.createElement("button");

coverButton.type = "button";
coverButton.textContent = "Zapisz nową okładkę";

coverButton.style.cssText = `
    background: #c52380;
    color: white;
    border: none;
    padding: 10px 15px;
    margin-bottom: 20px;
    cursor: pointer;
`;

const coverStatus = document.createElement("p");
coverStatus.setAttribute("role", "status");

coverLabel.appendChild(coverInput);

editor.insertBefore(coverLabel, saveButton);
editor.insertBefore(coverButton, saveButton);
editor.insertBefore(coverStatus, saveButton);

async function refreshCover() {

    const path = data.cover_path;

    if (!path) return;

    const { data: file, error } =
        await avatarStorage.download(path);

    if (error) throw error;

    if (currentRequest !== requestId ||
        path !== data.cover_path) return;

    const url = URL.createObjectURL(file);

    coverPicture.src = url;

    try {
        await coverPicture.decode();

        if (currentRequest === requestId) {
            coverPicture.hidden = false;
        }
    } finally {
        URL.revokeObjectURL(url);
    }
}

refreshCover().catch(() => {
    coverStatus.textContent =
        "Nie udało się wczytać okładki.";
});

coverButton.addEventListener("click", async () => {

    if (saveButton.disabled) return;

    const file = coverInput.files[0];

    if (!file) {
        coverStatus.textContent = "Najpierw wybierz zdjęcie.";
        return;
    }

    const extensions = {
        "image/jpeg": "jpg",
        "image/png": "png",
        "image/webp": "webp",
        "image/gif": "gif"
    };

    if (!extensions[file.type]) {
        coverStatus.textContent = "Nieobsługiwany format.";
        return;
    }

    if (file.size > 5 * 1024 * 1024) {
        coverStatus.textContent = "Maksymalny rozmiar to 5 MB.";
        return;
    }

    coverButton.disabled = true;
    coverInput.disabled = true;
    avatarButton.disabled = true;
    avatarInput.disabled = true;
    saveButton.disabled = true;
    cancelButton.disabled = true;

    coverStatus.textContent = "Przesyłanie okładki...";

    try {

        const oldPath = data.cover_path;

        const newPath =
            data.id + "/cover-" +
            crypto.randomUUID() + "." +
            extensions[file.type];

        const { error: uploadError } =
            await avatarStorage.upload(newPath, file, {
                contentType: file.type,
                upsert: false
            });

        if (uploadError) throw uploadError;

        const { error: updateError } = await client
            .from("profiles")
            .update({ cover_path: newPath })
            .eq("id", data.id)
            .select("id")
            .single();

        if (updateError) throw updateError;

        data.cover_path = newPath;

        coverStatus.textContent = "Okładka zapisana! ♡";
        coverInput.value = "";

        if (oldPath &&
            oldPath !== newPath &&
            oldPath !== data.avatar_path) {

            const { error: deleteError } =
                await avatarStorage.remove([oldPath]);

            if (deleteError) {
                coverStatus.textContent =
                    "Okładka zapisana, ale nie usunięto starego pliku.";
            }
        }

        try {
            await refreshCover();
        } catch {
            coverStatus.textContent =
                "Okładka zapisana. Odśwież stronę.";
        }

    } catch (error) {

        coverStatus.textContent =
            "Błąd: " + error.message;

    } finally {

        coverButton.disabled = false;
        coverInput.disabled = false;
        avatarButton.disabled = false;
        avatarInput.disabled = false;
        saveButton.disabled = false;
        cancelButton.disabled = false;

    }

});


async function refreshAvatar() {

    const path = data.avatar_path;

    if (!path) return;

    const { data: file, error } =
        await avatarStorage.download(path);

    if (error) throw error;

    if (currentRequest !== requestId ||
        path !== data.avatar_path) return;

    const picture =
        profile.querySelector(".profile-picture");

    if (!picture) return;

    const url = URL.createObjectURL(file);

    picture.src = url;

    try {
        await picture.decode();
    } finally {
        URL.revokeObjectURL(url);
    }
}

refreshAvatar().catch(() => {
    avatarStatus.textContent =
        "Nie udało się wczytać zdjęcia.";
});

avatarButton.addEventListener("click", async () => {

    if (saveButton.disabled) return;
    const file = avatarInput.files[0];

    if (!file) {
        avatarStatus.textContent = "Najpierw wybierz zdjęcie.";
        return;
    }

    const extensions = {
        "image/jpeg": "jpg",
        "image/png": "png",
        "image/webp": "webp",
        "image/gif": "gif"
    };

    if (!extensions[file.type]) {
        avatarStatus.textContent = "Nieobsługiwany format zdjęcia.";
        return;
    }

    if (file.size > 5 * 1024 * 1024) {
        avatarStatus.textContent = "Zdjęcie jest większe niż 5 MB.";
        return;
    }

    avatarButton.disabled = true;
    avatarInput.disabled = true;
    saveButton.disabled = true;
    cancelButton.disabled = true;

    avatarStatus.textContent = "Przesyłanie zdjęcia...";

    try {

        const oldPath = data.avatar_path;

        const newPath =
            data.id + "/" +
            crypto.randomUUID() + "." +
            extensions[file.type];

        const { error: uploadError } =
            await avatarStorage.upload(newPath, file, {
                contentType: file.type,
                upsert: false
            });

        if (uploadError) throw uploadError;

        const { error: updateError } = await client
            .from("profiles")
            .update({ avatar_path: newPath })
            .eq("id", data.id)
            .select("id")
            .single();

        if (updateError) throw updateError;

        data.avatar_path = newPath;

        avatarStatus.textContent = "Zdjęcie zapisane! ♡";
        avatarInput.value = "";

        if (oldPath && oldPath !== newPath) {
            const { error: deleteError } =
                await avatarStorage.remove([oldPath]);

            if (deleteError) {
                avatarStatus.textContent =
                    "Zdjęcie zapisane, ale nie usunięto starego pliku.";
            }
        }

        try {
            await refreshAvatar();
        } catch {
            avatarStatus.textContent =
                "Zdjęcie zapisane. Odśwież stronę.";
        }

    } catch (error) {

        avatarStatus.textContent =
            "Błąd: " + error.message;

    } finally {

        avatarButton.disabled = false;
        avatarInput.disabled = false;
        saveButton.disabled = false;
        cancelButton.disabled = false;

    }

});


editButton.addEventListener("click", () => {
    editor.hidden = false;
    profileLayout.hidden = true;
    editButton.hidden = true;
});

cancelButton.addEventListener("click", () => {
    editor.hidden = true;
    profileLayout.hidden = false;
    editButton.hidden = false;

    editFields.forEach(([key]) => {
        inputs[key].value = data[key] ?? "";
    });

    resetBackgroundSettings();
    pageSaveStatus.textContent = "";
    status.textContent = "";
});

// Jeden mechanizm zapisuje tło zarówno po kliknięciu dedykowanego przycisku,
// jak i przy zwykłym zapisywaniu całego formularza.
async function saveProfileSettings(profileChanges = null) {
    if (saveButton.disabled || pageSaveButton.disabled) return;

    const feedback = profileChanges ? status : pageSaveStatus;
    const mode = validPageMode(pageMode.value);
    const color = mode === "color"
        ? validPageColor(pageColor.value)
        : validPageColor(data.page_background_color);
    const oldPath = ownWallpaperPath(data.id, data.page_background_path)
        ? data.page_background_path
        : null;
    const file = !data.__fullTheme&&usesWallpaper(mode) ? pageFile.files[0] : null;
    let nextPath = usesWallpaper(mode) ? oldPath : null;

    if (!data.__fullTheme && usesWallpaper(mode) && !file && !nextPath) {
        const message = "Najpierw wybierz obrazek na tapetę.";
        feedback.textContent = message;
        pageSaveStatus.textContent = message;
        return;
    }

    const backgroundChanged = !data.__fullTheme&&(Boolean(file) ||
        mode !== validPageMode(data.page_background_mode) ||
        color.toLowerCase() !== validPageColor(data.page_background_color).toLowerCase() ||
        nextPath !== (data.page_background_path ?? null));

    if (!profileChanges && !backgroundChanged) {
        pageSaveStatus.textContent = "Tło jest już zapisane. ♡";
        await applyPageBackground(client, data, currentRequest);
        return;
    }

    const locked = [saveButton, cancelButton, avatarButton, avatarInput,
        coverButton, coverInput, ...Object.values(inputs),
        pageMode, pageColor, pageFile, pageSaveButton];
    locked.forEach(element => element.disabled = true);
    feedback.textContent = file ? "Przesyłanie tapety..." : "Zapisywanie...";

    let uploadedPath = null;
    let saved = false;
    let warning = "";
    const changes = {...(profileChanges || {})};

    try {
        if (file) {
            await validateWallpaper(file);
            nextPath = data.id + "/wallpaper-" +
                crypto.randomUUID() + "." + wallpaperExtensions[file.type];

            const { error: uploadError } = await avatarStorage.upload(nextPath, file, {
                contentType: file.type,
                upsert: false
            });
            if (uploadError) throw uploadError;
            uploadedPath = nextPath;
        }

        feedback.textContent = "Zapisywanie...";
        if (backgroundChanged) {
            changes.page_background_mode = mode;
            changes.page_background_color = color;
            changes.page_background_path = nextPath;
        }

        let query = client.from("profiles")
            .update(changes)
            .eq("id", data.id);
        // Nie nadpisuj ustawień tapety zapisanych z innej karty.
        if (backgroundChanged && data.page_background_mode != null) {
            query = query
                .eq("page_background_mode", data.page_background_mode)
                .eq("page_background_color", data.page_background_color);
            query = data.page_background_path == null
                ? query.is("page_background_path", null)
                : query.eq("page_background_path", data.page_background_path);
        }

        const { data: updated, error } = await query.select(backgroundChanged
            ? "id, page_background_mode, page_background_color, page_background_path"
            : "id").maybeSingle();
        if (error) throw error;
        if (!updated) throw new Error("Profil zmienił się w innej karcie. Odśwież stronę.");

        if (backgroundChanged) {
            // Potwierdź, że serwer rzeczywiście zapisał nowe wartości.
            if (updated.page_background_mode !== mode ||
                String(updated.page_background_color).toLowerCase() !== color.toLowerCase() ||
                (updated.page_background_path ?? null) !== nextPath) {
                throw new Error("Baza nie zwróciła zapisanych ustawień tła.");
            }
            Object.assign(data, updated);
        }

        saved = true;

        // Usuwamy tylko wcześniejszą tapetę tego profilu, nigdy awatar ani okładkę.
        if (backgroundChanged && oldPath && oldPath !== nextPath &&
            oldPath !== data.avatar_path && oldPath !== data.cover_path) {
            try {
                const { error: deleteError } = await avatarStorage.remove([oldPath]);
                if (deleteError) throw deleteError;
            } catch {
                warning = "Nie udało się usunąć poprzedniej tapety.";
            }
        }

        if (currentRequest === requestId) {
            if (profileChanges) {
                await loadProfile(data.id);
                if (warning && requestId === currentRequest + 1 && !profile.hidden) {
                    const message = document.createElement("p");
                    message.setAttribute("role", "status");
                    message.textContent = "Profil zapisano. " + warning;
                    profile.prepend(message);
                }
            } else {
                resetBackgroundSettings();
                const displayed = await applyPageBackground(client, data, currentRequest);
                pageSaveStatus.textContent = "Tło zapisane! ♡" +
                    (displayed === false
                        ? " Nie udało się wyświetlić tapety. Odśwież stronę."
                        : "") + (warning ? " " + warning : "");
            }
        }
    } catch (error) {
        if (uploadedPath && !saved) {
            try {
                const { data: latest, error: checkError } = await client
                    .from("profiles")
                    .select("page_background_path")
                    .eq("id", data.id)
                    .maybeSingle();
                if (!checkError && latest && latest.page_background_path !== uploadedPath) {
                    await avatarStorage.remove([uploadedPath]);
                }
            } catch {
                // Bez potwierdzenia nie ryzykuj usunięcia zapisanej tapety.
            }
        }
        const message = error.code === "23505"
            ? "Ten nick jest już zajęty."
            : "Nie udało się zapisać zmian: " + error.message;
        feedback.textContent = message;
        if (backgroundChanged) pageSaveStatus.textContent = message;
        console.warn("Błąd zapisu profilu/tła:", error);
    } finally {
        locked.forEach(element => element.disabled = false);
    }
}

pageSaveButton.addEventListener("click", () => saveProfileSettings());

editor.addEventListener("submit", async event => {
    event.preventDefault();
    if (saveButton.disabled) return;
    const changes = {};
    editFields.forEach(([key]) => {
        changes[key] = inputs[key].value.trim();
    });
    changes.age = changes.age === "" ? null : Number(changes.age);
    if (!changes.nickname) {
        status.textContent = "Nick nie może być pusty.";
        return;
    }
    await saveProfileSettings(changes);
});

mountProfileAppearance(client, data, currentRequest, editButton, cancelButton);
mountProfileDecorations(client, data, currentRequest, editButton, cancelButton);
mountProfileSections(client,data,currentRequest,editButton,cancelButton);

        } catch (error) {

            if (currentRequest !== requestId) return;
            closeProfilePhotoPreview();
            resetProfileAppearance();
            resetProfileDecorations();
            resetPageBackground();
            markProfileVisit(false);
            profile.textContent =
                "Nie udało się wczytać profilu: " + error.message;
        }
    }

    function clearProfile() {
        closeProfilePhotoPreview();
        markProfileVisit(false);
        requestId++;
        resetProfileAppearance();
        resetProfileDecorations();
        resetPageBackground();
        profile.hidden = true;
        profile.replaceChildren();
        notice.hidden = false;
    }

    
async function showProfileMenu() {
        closeProfilePhotoPreview();
    markProfileVisit(false);

    const currentRequest = ++requestId;
    resetProfileAppearance();
    resetProfileDecorations();
    resetPageBackground();
    notice.hidden = true;
    profile.hidden = false;
    profile.textContent = "Wczytywanie profili...";

    try {

        const client = window.girlsDb;

        const { data: userData, error: userError } =
            await client.auth.getUser();

        if (userError || !userData.user) {
            throw new Error("Nie jesteś zalogowana.");
        }

        const { data: members, error } = await client
            .from("profiles")
            .select("id, nickname, avatar_path")
            .order("created_at");

        if (currentRequest !== requestId) return;

        if (error) throw error;

        profile.replaceChildren();

        const heading = document.createElement("h2");

        heading.textContent = "Wybierz profil ♡";

        heading.style.cssText = `
            text-align: center;
            margin-bottom: 20px;
        `;

        profile.appendChild(heading);

        const grid = document.createElement("div");

        grid.style.cssText = `
            display: grid;
            grid-template-columns: repeat(
                auto-fit, minmax(min(100%, 150px), 1fr)
            );
            gap: 15px;
        `;

        profile.appendChild(grid);

        members.forEach(member => {

            const card = document.createElement("div");

            card.style.cssText = `
                background: #fff5fb;
                border: 1px solid #d78ab6;
                padding: 12px;
                text-align: center;
                min-width: 0;
            `;

            const avatar = document.createElement("div");

            avatar.className = "avatar";
            avatar.textContent = "♡";

            const nickname = document.createElement("p");

            nickname.className = "member-name";
            nickname.textContent = member.nickname;
            window.girlsPresence?.attach(nickname,member.id);

            const description = document.createElement("p");

            description.textContent =
                member.id === userData.user.id
                    ? "Twój profil ♡"
                    : "";

            const openButton = document.createElement("button");

            openButton.textContent = "Otwórz profil";

            openButton.style.cssText = `
                background: #c52380;
                color: white;
                border: none;
                padding: 10px;
                width: 100%;
                cursor: pointer;
            `;

            openButton.addEventListener("click", () => {
                loadProfile(member.id);
            });

            card.append(
                avatar,
                nickname,
                description,
                openButton
            );

            grid.appendChild(card);

            if (member.avatar_path) {

                client.storage
                    .from("avatars")
                    .download(member.avatar_path)
                    .then(async ({ data: file, error }) => {

                        if (error) return;

                        if (currentRequest !== requestId) return;

                        const picture =
                            document.createElement("img");

                        const url = URL.createObjectURL(file);

                        try {

                            picture.src = url;
                            picture.alt = member.nickname;

                            await picture.decode();

                            if (currentRequest === requestId) {
                                avatar.replaceChildren(picture);
                            }

                        } finally {

                            URL.revokeObjectURL(url);

                        }

                    })
                    .catch(() => {});

            }

        });

    } catch (error) {

        if (currentRequest !== requestId) return;

        profile.textContent =
            "Nie udało się wczytać profili: " +
            error.message;

    }

}


const homeSlots = ["monika", "ola", "magda"]
    .map(slot => {

        const avatar =
            document.getElementById(slot + "-avatar");

        if (!avatar) return null;

        const nickname =
            avatar.parentElement.querySelector(".member-name");

        return {
            slot,
            avatar,
            nickname,
            original: avatar.innerHTML,
            originalNickname: nickname?.textContent,
            memberId: null
        };

    })
    .filter(Boolean);

let homeRefreshId = 0;

homeSlots.forEach(item => {

    function openHomeProfile() {

        if (!item.memberId) return;

        profileButton.click();

        loadProfile(item.memberId);

    }

    item.avatar.addEventListener("click", openHomeProfile);

    item.avatar.addEventListener("keydown", event => {

        if (event.key === "Enter" || event.key === " ") {

            event.preventDefault();

            openHomeProfile();

        }

    });

});

function resetHomeSlot(item) {

    item.memberId = null;

    item.avatar.innerHTML = item.original;
    item.avatar.style.cursor = "";

    item.avatar.removeAttribute("role");
    item.avatar.removeAttribute("tabindex");

    if (item.nickname) {
        item.nickname.textContent = item.originalNickname;
    }

}

async function refreshHomeProfiles() {

    const refreshId = ++homeRefreshId;

    try {

        const client = window.girlsDb;

        const { data: sessionData } =
            await client.auth.getSession();

        if (refreshId !== homeRefreshId) return;

        if (!sessionData.session) {

            homeSlots.forEach(resetHomeSlot);

            return;

        }

        const { data: members, error } = await client
            .from("profiles")
            .select("id, nickname, avatar_path, home_slot");

        if (refreshId !== homeRefreshId) return;

        if (error) throw error;

        homeSlots.forEach(async item => {

            const member = members.find(
                person => person.home_slot === item.slot
            );

            if (!member) {

                resetHomeSlot(item);

                return;

            }

            item.memberId = member.id;

            item.avatar.style.cursor = "pointer";
            item.avatar.setAttribute("role", "button");
            item.avatar.tabIndex = 0;

            if (item.nickname) {

                item.nickname.textContent = member.nickname;
                window.girlsPresence?.attach(item.nickname,member.id);

            }

            item.avatar.textContent = "♡";

            if (!member.avatar_path) return;

            try {

                const { data: file, error } = await client
                    .storage
                    .from("avatars")
                    .download(member.avatar_path);

                if (error) throw error;

                if (refreshId !== homeRefreshId) return;

                const picture = document.createElement("img");

                const url = URL.createObjectURL(file);

                try {

                    picture.src = url;
                    picture.alt = member.nickname;

                    await picture.decode();

                    if (refreshId === homeRefreshId) {

                        item.avatar.replaceChildren(picture);

                    }

                } finally {

                    URL.revokeObjectURL(url);

                }

            } catch (error) {

                console.warn("Błąd profilówki:", error.message);

            }

        });

    } catch (error) {

        console.warn("Błąd strony głównej:", error.message);

    }

}

document.querySelector('button[data-page="home"]')
    .addEventListener("click", refreshHomeProfiles);

window.girlsDb.auth.onAuthStateChange((event, session) => {

    if (session) {

        setTimeout(() => {
            refreshHomeProfiles();
        }, 0);

    } else {

        homeRefreshId++;

        homeSlots.forEach(resetHomeSlot);

    }

});

profileButton.addEventListener("click", showProfileMenu);



    document.querySelectorAll("nav button").forEach(button => {

        if (button !== profileButton) {
            button.addEventListener("click", clearProfile);
        }

    });

    if (window.girlsDb) {
        window.girlsDb.auth.onAuthStateChange((event, session) => {
            if (!session) {
                clearProfile();
                document.querySelector('button[data-page="home"]').click();
            }
        });
    }

})();
