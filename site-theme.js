(() => {
    'use strict';
    const db=window.girlsDb, menu=document.querySelector('nav button[data-page="Ustawienia wyglądu"]'), content=document.querySelector('#subpage .panel-content'), website=document.querySelector('.website');
    const notice=content?.querySelector('.notice');
    if(!db||!menu||!content||!website)return;
    const root=document.createElement('section');root.id='girls-site-settings';root.hidden=true;content.append(root);
    const css=document.createElement('style');css.id='girls-site-theme-css';
    css.textContent=`
        body.girls-site-palette .website > header {background:linear-gradient(var(--gst-glass-head-top,var(--gst-head-top)),var(--gst-glass-head-bottom,var(--gst-head-bottom))) !important;border-color:var(--gst-border) !important;box-shadow:3px 3px 0 var(--gst-shadow) !important;}
        body.girls-site-palette .website > header h1 {color:var(--gst-headingtext) !important;text-shadow:1px 1px var(--gst-shadow) !important;}
        body.girls-site-palette .website .panel {background:var(--gst-glass-panel,var(--gst-surface)) !important;border-color:var(--gst-border) !important;box-shadow:3px 3px 0 var(--gst-shadow) !important;}
        body.girls-site-palette .website .panel-title {background:linear-gradient(var(--gst-glass-head-top,var(--gst-head-top)),var(--gst-glass-head-bottom,var(--gst-head-bottom))) !important;color:var(--gst-headingtext) !important;}
        /* New-item cards are a small tonal step from the active panel, not fixed white. */
        body.girls-site-palette .website :is(.sq-new,.album-new,.arcade-new,.girls-theme-add-tile){background:var(--gst-glass-add-tile,var(--gst-add-tile,var(--gst-alt)))!important;color:var(--gst-add-text,var(--gst-accenttext))!important;border-color:var(--gst-border)!important;}
        body.girls-site-palette .website :is(.sq-new,.album-new,.arcade-new,.girls-theme-add-tile):is(:hover,:focus-visible){background:var(--gst-glass-add-hover,var(--gst-add-hover,var(--gst-tint)))!important;color:var(--gst-add-hover-text,var(--gst-accenttext))!important;}
        body.girls-site-palette .website .cal-empty{background:var(--gst-glass-calendar-empty,var(--gst-calendar-empty,var(--gst-alt)))!important;border-color:var(--gst-border)!important;}

        body.girls-site-palette .website nav button {background:var(--gst-glass-menu,var(--gst-menu)) !important;color:var(--gst-menutext) !important;}
        body.girls-site-palette .website nav button:is(:hover,.active) {background:var(--gst-glass-menu-hover,var(--gst-tint)) !important;color:var(--gst-accenttext) !important;}
        body.girls-site-palette .website nav .home-button {border-color:var(--gst-border) !important;box-shadow:3px 3px 0 var(--gst-shadow) !important;}
        body.girls-site-palette .website {color:var(--gst-text);color-scheme:var(--gst-scheme);}
        body.girls-site-palette .website input:not([type=color]), body.girls-site-palette .website textarea,body.girls-site-palette .website select {accent-color:var(--gst-accent);}
        body.girls-site-palette .website :is(input:not([type=checkbox],[type=radio],[type=color],[type=range],[type=file],[type=button],[type=submit]),textarea,select) {background-color:var(--gst-glass-control,var(--gst-surface)) !important;color:var(--gst-text) !important;border-color:var(--gst-border) !important;}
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
        #girls-site-settings .gst-section{background:var(--gst-glass-panel,var(--gst-ui-panel));border:1px solid var(--gst-ui-border);padding:14px;margin-bottom:12px;min-width:0;}
        #girls-site-settings .gst-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:11px;}
        #girls-site-settings .gst-field{display:flex;flex-direction:column;gap:6px;min-width:0;font-weight:bold;}
        #girls-site-settings .gst-wide{grid-column:1/-1;}
        #girls-site-settings .gst-colors{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:11px;grid-column:1/-1;}
        #girls-site-settings select,#girls-site-settings input:not([type=checkbox],[type=color]){max-width:100%;width:100%;min-width:0;padding:9px;border:1px solid var(--gst-ui-border);background:var(--gst-glass-control,var(--gst-surface,#fff));color:var(--gst-ui-text);font:inherit;}
        #girls-site-settings input[type=color]{height:38px;width:100%;max-width:100px;border:1px solid var(--gst-ui-border);background:var(--gst-ui-panel);}
        #girls-site-settings button{border:1px solid var(--gst-ui-accent);background:var(--gst-glass-control,var(--gst-surface,#fff));color:var(--gst-accenttext,#c52380);padding:9px 12px;font:inherit;cursor:pointer;}
        #girls-site-settings button.gst-primary{background:var(--gst-glass-control-accent,var(--gst-ui-accent));color:var(--gst-onaccent,#fff);font-weight:bold;}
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
        #girls-site-settings .gst-library-card {display:grid;grid-template-columns:70px minmax(0,1fr);gap:10px;padding:9px;border:1px solid var(--gst-ui-border);background:var(--gst-glass-tile-surface,var(--gst-surface,#fff));}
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
        /* Profile snapshots reuse the same palette and visual skin as site themes. */
        body.girls-profile-site-theme #girls-profile-content {color:var(--gst-text,#632344)!important;}
        body.girls-profile-site-theme #girls-profile-content .profile-layout {background:var(--gst-surface,#fff)!important;color:var(--gst-text,#632344)!important;border-radius:var(--gst-s-card-r,0px)!important;}
        body.girls-profile-site-theme #girls-profile-content .profile-nickname {color:var(--gst-accenttext,#a5206c)!important;}
        body.girls-profile-site-theme #girls-profile-content .profile-heading {background:var(--gst-s-heading,linear-gradient(var(--gst-glass-head-top,var(--gst-head-top,#ed80bd)),var(--gst-glass-head-bottom,var(--gst-head-bottom,#c82b84))))!important;color:var(--gst-headingtext,#fff)!important;border-radius:var(--gst-s-title-r,0px)!important;box-shadow:var(--gst-s-card-shadow,none)!important;}
        body.girls-profile-site-theme #girls-profile-content .profile-row {background:var(--gst-tint,#fff0f8)!important;color:var(--gst-text,#632344)!important;border-radius:var(--gst-s-card-r,0px)!important;}
        body.girls-profile-site-theme #girls-profile-content .girls-profile-box {background:var(--gst-surface,#fff)!important;color:var(--gst-text,#632344)!important;border-color:var(--gst-border,#d78ab6)!important;border-style:var(--gst-s-border-style,solid)!important;border-radius:var(--gst-s-panel-r,0px)!important;box-shadow:var(--gst-s-frame,none)!important;}
        body.girls-profile-site-theme:not(.girls-profile-avatar) #girls-profile-content .profile-picture {border-color:var(--gst-border,#d78ab6)!important;border-radius:var(--gst-s-card-r,0px)!important;}
        body.girls-profile-site-theme #girls-profile-content > img[alt="Okładka profilu"] {border-color:var(--gst-border,#d78ab6)!important;border-radius:var(--gst-s-card-r,0px)!important;}
        body.girls-profile-site-theme #girls-profile-content .profile-divider {color:var(--gst-muted,#89647a)!important;}
        body.girls-profile-site-theme #girls-profile-content :is(.girls-p-customize,.girls-p-quiet,.girls-d-open,.girls-profile-theme-button) {background:var(--gst-surface,#fff)!important;color:var(--gst-accenttext,#a5206c)!important;border-color:var(--gst-border,#d78ab6)!important;}
        #girls-site-settings .gst-target-info{border:1px solid var(--gst-ui-border);background:var(--gst-tint,#fff0f8);padding:12px;margin:0 0 12px;}
        #girls-site-settings .gst-target-info p{margin:5px 0;}
        body.girls-profile-site-theme #subpage > .panel,
        body.girls-profile-site-theme #girls-profile-content :is(.profile-layout,.girls-profile-box) {
            background:var(--gst-glass-panel,var(--gst-surface,#fff))!important;
        }
        body.girls-profile-site-theme #girls-profile-content .profile-row {
            background:var(--gst-glass-tile-tint,var(--gst-tint,#fff0f8))!important;
        }
        body.girls-profile-site-theme #girls-profile-content :is(.profile-heading,.panel-title),
        body.girls-profile-site-theme #subpage > .panel > .panel-title {color:var(--gst-profile-heading-text,var(--gst-headingtext,#fff))!important;}
        body.girls-profile-site-theme[data-girls-profile-frame] #subpage > .panel,
        body.girls-profile-site-theme[data-girls-profile-frame] #girls-profile-content .girls-profile-box {
            border:var(--gst-profile-frame-width) var(--gst-profile-frame-style) var(--gst-profile-border)!important;
            border-radius:var(--gst-profile-frame-radius)!important;
        }
        body.girls-profile-site-theme[data-girls-profile-frame] #girls-profile-content :is(.profile-layout,.profile-heading,.profile-row) {border-radius:var(--gst-profile-frame-radius)!important;}
        #girls-site-settings .gst-profile-preview {grid-column:1/-1;background:var(--gst-glass-panel,var(--gst-surface,#fff));border:1px solid var(--gst-border,#d78ab6);border-radius:var(--gst-s-panel-r,0px);padding:8px;box-shadow:var(--gst-s-card-shadow,none);}
        body[data-girls-profile-frame] #girls-site-settings .gst-profile-preview {border:var(--gst-profile-frame-width) var(--gst-profile-frame-style) var(--gst-profile-border);border-radius:var(--gst-profile-frame-radius);}
        #girls-site-settings .gst-profile-preview strong {display:block;padding:7px;background:var(--gst-s-heading,linear-gradient(var(--gst-glass-head-top,var(--gst-head-top,#ed80bd)),var(--gst-glass-head-bottom,var(--gst-head-bottom,#c82b84))));color:var(--gst-profile-heading-text,var(--gst-headingtext,#fff));border-radius:var(--gst-profile-frame-radius,var(--gst-s-title-r,0px));}
        #girls-site-settings .gst-profile-preview p{margin:6px 0 0;padding:8px;color:var(--gst-text,#632344);background:var(--gst-glass-tile-tint,var(--gst-tint,#fff0f8));border-radius:var(--gst-profile-frame-radius,var(--gst-s-card-r,0px));}
        /* The visual skin changes decoration, never the existing grid or navigation. */
        body[data-girls-site-style]{
            --gst-s-panel-r:8px;--gst-s-title-r:6px;--gst-s-control-r:5px;--gst-s-card-r:5px;
            --gst-s-frame:0 3px 9px var(--gst-shadow,#dfb7d0);
            --gst-s-card-shadow:0 2px 6px var(--gst-shadow,#dfb7d0);
            --gst-s-control-shadow:inset 0 1px 0 rgba(255,255,255,.25),0 1px 2px rgba(0,0,0,.12);
            --gst-s-heading:linear-gradient(var(--gst-glass-head-top,var(--gst-head-top,#ed80bd)),var(--gst-glass-head-bottom,var(--gst-head-bottom,#c82b84)));
            --gst-s-border-style:solid;
        }
        body[data-girls-site-style="aero"]{
            --gst-s-panel-r:19px;--gst-s-title-r:17px;--gst-s-control-r:13px;--gst-s-card-r:13px;
            --gst-s-frame:inset 0 0 0 1px rgba(255,255,255,.65),0 8px 24px rgba(24,78,126,.23),0 1px 5px rgba(35,90,120,.2);
            --gst-s-card-shadow:inset 0 1px 0 rgba(255,255,255,.55),0 3px 10px rgba(24,78,126,.14);
            --gst-s-control-shadow:inset 0 2px 1px rgba(255,255,255,.58),inset 0 -3px 7px rgba(33,88,150,.13),0 2px 5px rgba(24,78,126,.16);
            --gst-s-heading:linear-gradient(180deg,color-mix(in srgb,rgba(255,255,255,.13) var(--gst-opacity-heading,100%),transparent) 0%,color-mix(in srgb,rgba(255,255,255,.06) var(--gst-opacity-heading,100%),transparent) 48%,color-mix(in srgb,rgba(0,0,0,.07) var(--gst-opacity-heading,100%),transparent) 49%,transparent 100%),linear-gradient(145deg,var(--gst-glass-head-top,var(--gst-head-top,#57abe7)),var(--gst-glass-head-bottom,var(--gst-head-bottom,#196399)));
        }
        body[data-girls-site-style="mcbling"]{
            --gst-s-panel-r:5px;--gst-s-title-r:3px;--gst-s-control-r:7px;--gst-s-card-r:5px;
            --gst-s-frame:inset 0 0 0 2px rgba(245,245,245,.75),inset 0 0 0 4px rgba(103,103,103,.32),0 0 13px var(--gst-shadow,#f2a4d4);
            --gst-s-card-shadow:inset 0 0 0 1px rgba(245,245,245,.45),0 2px 6px var(--gst-shadow,#dfb7d0);
            --gst-s-control-shadow:inset 0 2px 0 rgba(255,255,255,.66),inset 0 -2px 1px rgba(75,75,75,.22),0 2px 3px rgba(0,0,0,.17);
            --gst-s-heading:linear-gradient(115deg,color-mix(in srgb,rgba(255,255,255,.13) var(--gst-opacity-heading,100%),transparent),transparent 25%,color-mix(in srgb,rgba(255,255,255,.12) var(--gst-opacity-heading,100%),transparent) 49%,transparent 70%),linear-gradient(180deg,var(--gst-glass-head-top,var(--gst-head-top,#f45aad)),var(--gst-glass-head-bottom,var(--gst-head-bottom,#ab155e)));
        }
        body[data-girls-site-style="coquette"]{
            --gst-s-panel-r:17px;--gst-s-title-r:15px;--gst-s-control-r:10px;--gst-s-card-r:13px;
            --gst-s-frame:inset 0 0 0 2px rgba(255,255,255,.66),0 4px 12px var(--gst-shadow,#e9cad8);
            --gst-s-card-shadow:0 2px 8px var(--gst-shadow,#e9cad8);
            --gst-s-control-shadow:inset 0 1px 1px rgba(255,255,255,.75),0 2px 4px var(--gst-shadow,#e9cad8);
            --gst-s-heading:repeating-linear-gradient(90deg,color-mix(in srgb,rgba(255,255,255,.08) var(--gst-opacity-heading,100%),transparent) 0 12px,transparent 12px 24px),linear-gradient(var(--gst-glass-head-top,var(--gst-head-top,#df9caf)),var(--gst-glass-head-bottom,var(--gst-head-bottom,#ab5b78)));
            --gst-s-border-style:double;
        }
        body[data-girls-site-style="retro"]{
            --gst-s-panel-r:0px;--gst-s-title-r:0px;--gst-s-control-r:0px;--gst-s-card-r:0px;
            --gst-s-frame:inset 2px 2px 0 rgba(255,255,255,.8),inset -2px -2px 0 rgba(0,0,0,.35),3px 3px 0 var(--gst-shadow,#999);
            --gst-s-card-shadow:inset 1px 1px 0 rgba(255,255,255,.7),inset -1px -1px 0 rgba(0,0,0,.28);
            --gst-s-control-shadow:inset 2px 2px 0 rgba(255,255,255,.75),inset -2px -2px 0 rgba(0,0,0,.28);
            --gst-s-heading:linear-gradient(90deg,var(--gst-glass-head-bottom,var(--gst-head-bottom,#30378a)),var(--gst-glass-head-top,var(--gst-head-top,#6378ae)));
        }
        body[data-girls-site-style="cyberpunk"]{
            --gst-s-panel-r:3px;--gst-s-title-r:2px;--gst-s-control-r:3px;--gst-s-card-r:3px;
            --gst-s-frame:0 0 0 1px var(--gst-border,#7750ae),0 0 18px color-mix(in srgb,var(--gst-accent,#eb52d9) 33%,transparent);
            --gst-s-card-shadow:inset 0 0 7px color-mix(in srgb,var(--gst-accent,#eb52d9) 12%,transparent),0 0 8px color-mix(in srgb,var(--gst-accent,#eb52d9) 18%,transparent);
            --gst-s-control-shadow:inset 0 0 8px color-mix(in srgb,var(--gst-accent,#eb52d9) 13%,transparent),0 0 5px color-mix(in srgb,var(--gst-accent,#eb52d9) 22%,transparent);
            --gst-s-heading:repeating-linear-gradient(0deg,transparent 0 3px,color-mix(in srgb,rgba(0,0,0,.10) var(--gst-opacity-heading,100%),transparent) 3px 4px),linear-gradient(105deg,var(--gst-glass-head-bottom,var(--gst-head-bottom,#38204a)),var(--gst-glass-head-top,var(--gst-head-top,#742b7b)));
        }
        body[data-girls-site-style="vaporwave"]{
            --gst-s-panel-r:9px;--gst-s-title-r:7px;--gst-s-control-r:10px;--gst-s-card-r:8px;
            --gst-s-frame:0 0 0 1px color-mix(in srgb,var(--gst-accent,#5ce8df) 45%,transparent),4px 4px 0 var(--gst-shadow,#8e5bb6),0 6px 15px rgba(34,17,69,.22);
            --gst-s-card-shadow:2px 2px 0 var(--gst-shadow,#8e5bb6);
            --gst-s-control-shadow:inset 0 1px 0 rgba(255,255,255,.40),2px 2px 0 var(--gst-shadow,#8e5bb6);
            --gst-s-heading:linear-gradient(112deg,var(--gst-glass-head-top,var(--gst-head-top,#b363c9)),var(--gst-glass-head-bottom,var(--gst-head-bottom,#593e9c)));
        }
        body[data-girls-site-style="scrapbook"]{
            --gst-s-panel-r:2px;--gst-s-title-r:0px;--gst-s-control-r:3px;--gst-s-card-r:2px;
            --gst-s-frame:inset 0 0 0 1px rgba(255,255,255,.55),2px 4px 0 var(--gst-shadow,#d8c5a5),0 6px 12px rgba(80,61,33,.12);
            --gst-s-card-shadow:2px 3px 0 var(--gst-shadow,#d8c5a5);
            --gst-s-control-shadow:inset 0 1px 0 rgba(255,255,255,.60),1px 2px 0 var(--gst-shadow,#d8c5a5);
            --gst-s-heading:repeating-linear-gradient(0deg,color-mix(in srgb,rgba(255,255,255,.08) var(--gst-opacity-heading,100%),transparent) 0 1px,transparent 1px 7px),linear-gradient(var(--gst-glass-head-top,var(--gst-head-top,#ad895f)),var(--gst-glass-head-bottom,var(--gst-head-bottom,#80613d)));
            --gst-s-border-style:dashed;
        }
        body[data-girls-site-style="xp"]{
            --gst-s-panel-r:8px;--gst-s-title-r:6px;--gst-s-control-r:4px;--gst-s-card-r:5px;
            --gst-s-frame:inset 0 0 0 1px rgba(255,255,255,.7),0 3px 7px rgba(26,52,94,.28);
            --gst-s-card-shadow:inset 0 1px 0 rgba(255,255,255,.75),0 1px 2px rgba(63,66,79,.16);
            --gst-s-control-shadow:inset 0 2px 0 rgba(255,255,255,.82),inset 0 -2px 0 rgba(50,65,84,.18),0 1px 2px rgba(53,66,87,.18);
            --gst-s-heading:linear-gradient(180deg,color-mix(in srgb,rgba(255,255,255,.16) var(--gst-opacity-heading,100%),transparent) 0%,transparent 24%,color-mix(in srgb,rgba(255,255,255,.05) var(--gst-opacity-heading,100%),transparent) 49%,color-mix(in srgb,rgba(0,0,0,.13) var(--gst-opacity-heading,100%),transparent) 51%,transparent 100%),linear-gradient(var(--gst-glass-head-top,var(--gst-head-top,#5997ed)),var(--gst-glass-head-bottom,var(--gst-head-bottom,#235bb5)));
        }
        /* Chrome around a profile follows the site style; the profile's own colors,
           wallpaper, font, and frame settings retain priority inside the profile. */
        body[data-girls-site-style] .website>header{border-radius:calc(var(--gst-s-panel-r) + 2px)!important;box-shadow:var(--gst-s-frame)!important;}
        body[data-girls-site-style] .website :is(nav .panel,nav .home-button,main>.panel,main>section>.panel){border-radius:var(--gst-s-panel-r)!important;box-shadow:var(--gst-s-frame)!important;}
        body[data-girls-site-style] .website :is(nav .panel-title,main>.panel>.panel-title,main>section>.panel>.panel-title){border-radius:var(--gst-s-title-r) var(--gst-s-title-r) 0 0!important;}
        body[data-girls-site-style] .website nav button{border-radius:var(--gst-s-control-r)!important;box-shadow:var(--gst-s-control-shadow)!important;}
        body.girls-site-palette[data-girls-site-style] .website :is(header,.panel-title){background-image:var(--gst-s-heading)!important;}
        body.girls-site-palette[data-girls-site-style] .website .panel{border-radius:var(--gst-s-panel-r)!important;box-shadow:var(--gst-s-frame)!important;}
        body.girls-site-palette[data-girls-site-style] .website .panel-title{border-radius:var(--gst-s-title-r) var(--gst-s-title-r) 0 0!important;}
        body.girls-site-palette[data-girls-site-style] .website :is(button,input:not([type=checkbox],[type=radio],[type=range],[type=color],[type=file]),textarea,select){border-radius:var(--gst-s-control-r)!important;box-shadow:var(--gst-s-control-shadow)!important;}
        body.girls-site-palette[data-girls-site-style] .website :is(.album-card,.album-photo,.sq-tile,.cal-day,.cal-empty,.cal-countdown-card,.wall-box,.chat-message-own,.chat-message-other,.chat-pin-row,.chat-voice-player,.hc-post,.wheel-card,.watch-item,.watch-draw,.watch-result,.gs-form,.gs-result,.daily-tile,.avatar,.photo,.gst-section,.gst-library-card,.girls-theme-add-tile){border-radius:var(--gst-s-card-r)!important;box-shadow:var(--gst-s-card-shadow)!important;}
        body.girls-site-palette[data-girls-site-style] .website :is(.cal-empty,.album-photo,.photo){box-shadow:inset 0 0 0 1px rgba(255,255,255,.10)!important;}
        body.girls-site-palette[data-girls-site-style] .website button:focus-visible{outline:2px solid var(--gst-accenttext)!important;outline-offset:-3px;}
        body.girls-site-palette[data-girls-site-style] .website :is(.sq-new,.album-new,.arcade-new,.girls-theme-add-tile){border-style:dashed!important;}
        body.girls-site-palette[data-girls-site-style="aero"] .website :is(.panel,.home-button){background:var(--gst-glass-panel,var(--gst-surface))!important;backdrop-filter:var(--gst-glass-filter,none);-webkit-backdrop-filter:var(--gst-glass-filter,none);}
        body.girls-site-palette[data-girls-site-style="aero"] .website nav button{background-image:linear-gradient(180deg,color-mix(in srgb,rgba(255,255,255,.40) var(--gst-opacity-menu,100%),transparent),transparent 50%,color-mix(in srgb,rgba(20,80,140,.06) var(--gst-opacity-menu,100%),transparent))!important;}
        body.girls-site-palette[data-girls-site-style="coquette"] .website :is(.panel,.home-button){border-style:double!important;border-width:3px!important;}
        body.girls-site-palette[data-girls-site-style="scrapbook"] .website :is(.panel,.home-button){border-style:dashed!important;}
        body.girls-site-palette[data-girls-site-style="retro"] .website button:active,body.girls-site-palette[data-girls-site-style="xp"] .website button:active{box-shadow:inset 2px 2px 3px rgba(0,0,0,.24),inset -1px -1px 0 rgba(255,255,255,.4)!important;}
        body.girls-site-palette[data-girls-site-style] .girls-photo-viewer{border-radius:var(--gst-s-panel-r)!important;box-shadow:var(--gst-s-frame)!important;}
        body.girls-site-palette[data-girls-site-style] .girls-photo-viewer button{border-radius:var(--gst-s-control-r)!important;}
        #girls-site-settings .gst-preset-group{grid-column:1/-1;border:1px solid var(--gst-ui-border);padding:8px;}
        #girls-site-settings .gst-preset-group summary{font-weight:bold;cursor:pointer;color:var(--gst-accenttext,#a5206c);margin:0;padding:4px 0;}
        #girls-site-settings .gst-preset-group[open] summary{margin-bottom:8px;}
        #girls-site-settings .gst-style-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(140px,1fr));gap:7px;}
        #girls-site-settings .gst-style-choice{display:flex;flex-direction:column;align-items:stretch;gap:6px;text-align:left;min-width:0;font-size:12px;}
        #girls-site-settings .gst-style-choice .gst-library-preview{width:100%;height:62px;}
        #girls-site-settings .gst-library-preview[data-gst-preview-style="aero"]{border-radius:11px;box-shadow:inset 0 0 0 1px rgba(255,255,255,.8);}
        #girls-site-settings .gst-library-preview[data-gst-preview-style="aero"] :is(.gst-library-preview-head,.gst-library-preview-body span){border-radius:5px;}
        #girls-site-settings .gst-library-preview[data-gst-preview-style="mcbling"]{box-shadow:inset 0 0 0 2px #e6e6e6;}
        #girls-site-settings .gst-library-preview[data-gst-preview-style="coquette"]{border-radius:9px;border-style:double;border-width:3px;}
        #girls-site-settings .gst-library-preview[data-gst-preview-style="retro"]{box-shadow:2px 2px 0 #777,inset 1px 1px white;}
        #girls-site-settings .gst-library-preview[data-gst-preview-style="cyberpunk"]{box-shadow:0 0 6px var(--gst-preview-accent);}
        #girls-site-settings .gst-library-preview[data-gst-preview-style="vaporwave"]{box-shadow:3px 3px var(--gst-preview-accent);border-radius:5px;}
        #girls-site-settings .gst-library-preview[data-gst-preview-style="scrapbook"]{border-style:dashed;box-shadow:2px 2px var(--gst-preview-accent);}
        #girls-site-settings .gst-library-preview[data-gst-preview-style="xp"]{border-radius:5px;box-shadow:inset 0 1px 0 white,0 2px 4px rgba(0,0,0,.2);}
        #girls-site-settings .gst-library-preview[data-gst-preview-style="xp"] .gst-library-preview-head{border-radius:3px 3px 0 0;}

        /* Background alpha is isolated per element, not applied to its contents.
           Reset inherited alpha before assigning the role, including nested cards. */
        body.girls-site-glass .website :where(*){--gst-layer-alpha:100%;}
        body.girls-site-glass .website :where(.panel,#girls-chat,#chat-feed,#chat-form,#chat-pins,#chat-mentions,#chat-reply-preview,.profile-layout,.girls-profile-box,.gb-social,.gst-section,.hc-compose,.watch-form,.wheel-editor,.wheel-play,.sq-editor){--gst-layer-alpha:var(--gst-opacity-panel,100%);}
        body.girls-site-glass .website :where(button,input:not([type=color],[type=file],[type=checkbox],[type=radio],[type=range]),textarea,select){--gst-layer-alpha:var(--gst-opacity-control,100%);}
        /* Some cards (albums and sidequests) are buttons. Tile role wins over control. */
        body.girls-site-glass .website :where(.album-card,.album-photo,.sq-tile,.sq-new,.arcade-card,.arcade-tile,.arcade-new,.album-new,.cal-day,.cal-empty,.cal-countdown-card,.wall-box,.chat-message-own,.chat-message-other,.chat-pin-row,.chat-voice-player,.hc-post,.hc-post-head,.wheel-card,.watch-item,.watch-draw,.watch-result,.gs-form,.gs-result,.daily-tile,.daily-placeholder,.gb-entry,.gb-reply,.profile-row,.gst-library-card,.girls-theme-add-tile,.girls-theme-arcade-tile,.bingo-cell,.bingo-tile,.bingo-square,.bingo-card,.bingo-box,.bingo-grid>*,#bingo-grid>*){--gst-layer-alpha:var(--gst-opacity-tile,100%);}
        body.girls-site-glass .website :where(nav button,nav .home-button){--gst-layer-alpha:var(--gst-opacity-menu,100%);}
        body.girls-site-glass .website :where(header,.panel-title,.profile-heading){--gst-layer-alpha:var(--gst-opacity-heading,100%);}
        body.girls-site-glass .website :is(.panel,.home-button),body.girls-site-glass .website>header{backdrop-filter:var(--gst-glass-filter,none);-webkit-backdrop-filter:var(--gst-glass-filter,none);}
        /* A second opaque menu container behind transparent buttons defeats the slider. */
        body.girls-site-glass.girls-glass-menu .website nav :is(.panel,.home-button){background:transparent!important;}
        #girls-site-settings input[type=range]{appearance:auto;accent-color:var(--gst-ui-accent);padding:0;min-height:26px;cursor:pointer;background:transparent!important;border:0!important;box-shadow:none!important;}
        #girls-site-settings .gst-range-value{font-size:12px;font-weight:normal;color:var(--gst-ui-text);font-variant-numeric:tabular-nums;}
        #girls-site-settings .gst-profile-preview{backdrop-filter:var(--gst-glass-filter,none);-webkit-backdrop-filter:var(--gst-glass-filter,none);}

    `;
    document.head.append(css);

    const el=(tag,cls,text)=>{const n=document.createElement(tag);if(cls)n.className=cls;if(text!==undefined)n.textContent=text;return n;};
    const btn=(text,primary=false)=>{const n=el('button',primary?'gst-primary':'',text);n.type='button';return n;};
    const fonts={default:['Domyślna','Verdana,Arial,sans-serif'],arial:['Arial','Arial,sans-serif'],tahoma:['Tahoma','Tahoma,sans-serif'],trebuchet:['Trebuchet MS','"Trebuchet MS",sans-serif'],georgia:['Georgia','Georgia,serif'],times:['Times New Roman','"Times New Roman",serif'],courier:['Courier New','"Courier New",monospace'],comic:['Comic Sans MS','"Comic Sans MS",cursive'],impact:['Impact','Impact,fantasy'],palatino:['Palatino','"Palatino Linotype",Palatino,serif'],lucida:['Lucida Console','"Lucida Console",monospace'],calibri:['Calibri','Calibri,sans-serif'],century:['Century Gothic','"Century Gothic",sans-serif'],segoe:['Segoe UI','"Segoe UI",sans-serif'],consolas:['Consolas','Consolas,monospace']};
    const modes={original:'Oryginalny GIRLS.EXE',light:'Własny jasny',dark:'Własny ciemny'};
    const visualStyles={classic:'Klasyczny GIRLS.EXE',aero:'Frutiger Aero',mcbling:'McBling',coquette:'Coquette',retro:'Retro PC',cyberpunk:'Cyberpunk',vaporwave:'Vaporwave',scrapbook:'Scrapbook',xp:'XP Classic – retro 2000s'};
    const backgrounds={original:'Domyślne / dopasowane do motywu',style:'Tło wybranej stylistyki',color:'Jednolity kolor',dots:'Kropki',grid:'Kratka',cover:'Tapeta na cały ekran',tile:'Powtarzający się obrazek'};
    const cursors={default:'Domyślny',heart:'Serduszko',star:'Gwiazdka',bow:'Kokardka',sparkle:'Iskierka',cross:'Krzyżyk',custom:'Własny PNG'};
    const effects={none:'Brak',hearts:'Serduszka',stars:'Gwiazdki',sparkles:'Brokat',snow:'Śnieg',bows:'Kokardki',christmas:'Świąteczne ozdoby',confetti:'Konfetti',flowers:'Kwiaty',butterflies:'Motylki',beach:'Plaża',leaves:'Jesienne liście',halloween:'Halloween'};
    const glyphs={hearts:['♡','♥'],stars:['☆','★'],sparkles:['✦','✧'],snow:['❄','❅'],bows:['🎀'],christmas:['🎄','🎁','❄','⭐'],confetti:['🎉','✦','✨'],flowers:['🌸','🌼','✿'],butterflies:['🦋','✿'],beach:['🐚','🌴','☀️'],leaves:['🍂','🍁'],halloween:['🎃','👻','🦇']};
    // Percent of the original background color; zero does not hide text or images.
    const glassDefaults={panelOpacity:100,menuOpacity:100,headingOpacity:100,tileOpacity:100,controlOpacity:100,glassBlur:0};
    const glassFields=[
        ['panelOpacity','Krycie paneli',100,'%'],
        ['menuOpacity','Krycie menu',100,'%'],
        ['headingOpacity','Krycie nagłówków',100,'%'],
        ['tileOpacity','Krycie kafelków i wpisów',100,'%'],
        ['controlOpacity','Krycie przycisków i pól',100,'%'],
        ['glassBlur','Rozmycie tła (efekt szkła)',24,' px']
    ];
    function bounded(value,fallback,max){
        if((typeof value!=='number'&&typeof value!=='string')||String(value).trim()===''||!Number.isFinite(Number(value)))return fallback;
        return Math.max(0,Math.min(max,Math.round(Number(value))));
    }
    const alphaHex=(hex,percent)=>percent===100?hex:hex+Math.round(percent*255/100).toString(16).padStart(2,'0');
    function glassControls(grid,field){
        const note=el('p','gst-note gst-wide','100% = nieprzezroczyste tło, 0% = całkowicie przezroczyste. Tekst, zdjęcia i obramowania nie znikają. Rozmycie tła wzmacnia efekt matowego szkła.');
        grid.append(note);
        const labels={};
        for(const [key,name,max,unit] of glassFields){
            const input=el('input');input.type='range';input.min='0';input.max=String(max);input.step='1';
            const box=field(grid,key,name,input),label=el('span','gst-range-value');
            box.append(label);labels[key]={label,unit,input};
        }
        return settings=>{for(const [key,{label,unit,input}] of Object.entries(labels)){
            label.textContent=settings[key]+unit;input.setAttribute('aria-valuetext',settings[key]+unit);
        }};
    }
    const defaults={...glassDefaults,mode:'original',visual_style:'classic',accent:'#c52380',menu:'#ffffff',panel:'#ffffff',text:'#632344',headTop:'#ed80bd',headBottom:'#c82b84',background:'original',backgroundColor:'#ffe4f2',patternColor:'#edabd0',font:'default',cursor:'default',trail:'none',fall:'none',animations:true,wallpaper_path:null,cursor_path:null};
    const presets={
        pink:{...defaults,mode:'light',background:'dots'},
        lavender:{...defaults,mode:'light',accent:'#8753ad',menu:'#f8efff',panel:'#fdfaff',text:'#4b2b6b',headTop:'#bd88df',headBottom:'#8050ad',background:'dots',backgroundColor:'#f0e2ff',patternColor:'#d2ace7'},
        mint:{...defaults,mode:'light',accent:'#25816c',menu:'#e9fbf5',panel:'#f9fffc',text:'#265448',headTop:'#66c7b1',headBottom:'#25816c',background:'dots',backgroundColor:'#d9f6ec',patternColor:'#a5dfcf'},
        blue:{...defaults,mode:'light',accent:'#326ca3',menu:'#eaf4ff',panel:'#fbfdff',text:'#294961',headTop:'#7db8e5',headBottom:'#326ca3',background:'grid',backgroundColor:'#e4f2ff',patternColor:'#c0d8ef'},
        peach:{...defaults,mode:'light',accent:'#ab664a',menu:'#fff0df',panel:'#fffaf3',text:'#69422e',headTop:'#d08a64',headBottom:'#a86242',background:'dots',backgroundColor:'#ffe6cb',patternColor:'#eec3a0'},
        cream:{...defaults,mode:'light',accent:'#8b7047',menu:'#f7edda',panel:'#fffcf4',text:'#584833',headTop:'#b39a69',headBottom:'#866b40',background:'grid',backgroundColor:'#efe3c9',patternColor:'#dfcba2'},
        night:{...defaults,mode:'dark',accent:'#c989c0',menu:'#291e32',panel:'#211924',text:'#f7e8f3',headTop:'#59364f',headBottom:'#3c243b',background:'dots',backgroundColor:'#18131e',patternColor:'#38283d'},
        darkPink:{...defaults,mode:'dark',accent:'#ff8bc8',menu:'#29202b',panel:'#211a23',text:'#fff0fa',headTop:'#a9387c',headBottom:'#641945',background:'dots',backgroundColor:'#151017',patternColor:'#4a2940'},
        navy:{...defaults,mode:'dark',accent:'#83c7fa',menu:'#1b2c45',panel:'#172439',text:'#edf7ff',headTop:'#3e6ba3',headBottom:'#243c67',background:'grid',backgroundColor:'#10192a',patternColor:'#2b4260'},
        burgundy:{...defaults,mode:'dark',accent:'#f0a3b0',menu:'#39222b',panel:'#2d1922',text:'#faedf0',headTop:'#873e56',headBottom:'#502537',background:'dots',backgroundColor:'#211218',patternColor:'#50303b'},
        forest:{...defaults,mode:'dark',accent:'#9dd6aa',menu:'#21372e',panel:'#1a2c25',text:'#edfaef',headTop:'#426c53',headBottom:'#284638',background:'dots',backgroundColor:'#101e18',patternColor:'#2d492f'},
        blackRed:{...defaults,mode:'dark',accent:'#ff9497',menu:'#302024',panel:'#21191b',text:'#fff0f0',headTop:'#a33d4b',headBottom:'#67212e',background:'grid',backgroundColor:'#160f11',patternColor:'#4c282e'},
        graphite:{...defaults,mode:'dark',accent:'#c3cfda',menu:'#303541',panel:'#252a32',text:'#f1f3f5',headTop:'#586476',headBottom:'#383e49',background:'grid',backgroundColor:'#1a1d24',patternColor:'#353b44'}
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
    const stylePresets=[
        {name:'🫧 Frutiger Aero',settings:{...defaults,visual_style:'aero',mode:'light',panelOpacity:68,menuOpacity:76,headingOpacity:87,tileOpacity:65,controlOpacity:84,glassBlur:16,accent:'#186a92',menu:'#eefbff',panel:'#f0faff',text:'#19465c',headTop:'#225d90',headBottom:'#194b78',background:'style',backgroundColor:'#75c7ee',patternColor:'#68b63e',font:'segoe',trail:'sparkles',fall:'none'}},
        {name:'💎 McBling',settings:{...defaults,visual_style:'mcbling',mode:'dark',accent:'#ff83c5',menu:'#302134',panel:'#26182b',text:'#fff1fa',headTop:'#95245f',headBottom:'#731e53',background:'style',backgroundColor:'#3b1a3b',patternColor:'#dc4697',font:'trebuchet',trail:'sparkles',fall:'bows'}},
        {name:'🎀 Coquette',settings:{...defaults,visual_style:'coquette',mode:'light',accent:'#ad5478',menu:'#fff4f5',panel:'#fff9f6',text:'#754456',headTop:'#e2a8bd',headBottom:'#c27e9a',background:'style',backgroundColor:'#f6dce6',patternColor:'#e7b6c8',font:'georgia',trail:'hearts',fall:'bows'}},
        {name:'🖥️ Retro PC',settings:{...defaults,visual_style:'retro',mode:'light',accent:'#454b86',menu:'#e5e5e1',panel:'#f0f0eb',text:'#303340',headTop:'#576caa',headBottom:'#373b7a',background:'style',backgroundColor:'#9ca6c8',patternColor:'#66759a',font:'courier',trail:'none',fall:'none'}},
        {name:'⚡ Cyberpunk',settings:{...defaults,visual_style:'cyberpunk',mode:'dark',accent:'#f18be9',menu:'#20172d',panel:'#1a1424',text:'#f7e9fd',headTop:'#733673',headBottom:'#38204e',background:'style',backgroundColor:'#100c1e',patternColor:'#6e2b8a',font:'consolas',trail:'sparkles',fall:'none'}},
        {name:'🌴 Vaporwave',settings:{...defaults,visual_style:'vaporwave',mode:'dark',accent:'#83f1e4',menu:'#33224f',panel:'#2b2347',text:'#f9edff',headTop:'#a752b1',headBottom:'#583986',background:'style',backgroundColor:'#4b286d',patternColor:'#d352ac',font:'segoe',trail:'stars',fall:'none'}},
        {name:'📒 Scrapbook',settings:{...defaults,visual_style:'scrapbook',mode:'light',accent:'#916447',menu:'#f7eede',panel:'#fffaf0',text:'#624731',headTop:'#bd9c75',headBottom:'#a1815b',background:'style',backgroundColor:'#ead7b6',patternColor:'#d5b98c',font:'georgia',trail:'none',fall:'none'}},
        {name:'🌄 XP Classic – retro 2000s',settings:{...defaults,visual_style:'xp',mode:'light',accent:'#235da4',menu:'#eff1e4',panel:'#f7f5e9',text:'#263555',headTop:'#2455a0',headBottom:'#194785',background:'style',backgroundColor:'#6db9ed',patternColor:'#78ac46',font:'tahoma',trail:'none',fall:'none'}}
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
        const out={...defaults,mode:choose(modes,x.mode,'original'),visual_style:choose(visualStyles,x.visual_style,'classic'),background:choose(backgrounds,x.background,'original'),font:choose(fonts,x.font,'default'),cursor:choose(cursors,x.cursor,'default'),trail:choose(effects,x.trail,'none'),fall:choose(effects,x.fall,'none'),animations:x.animations!==false};
        if(out.mode==='original'&&out.visual_style!=='classic')out.mode='light';
        for(const k of ['accent','menu','panel','text','headTop','headBottom','backgroundColor','patternColor'])out[k]=hex(x[k],defaults[k]);
        for(const [key,,max] of glassFields){
            const legacy=out.visual_style==='aero'?(key==='panelOpacity'?92:key==='glassBlur'?12:glassDefaults[key]):glassDefaults[key];
            out[key]=bounded(x[key],legacy,max);
        }
        out.wallpaper_path=ownPath(owner,x.wallpaper_path,'wallpaper')?x.wallpaper_path:null;
        out.cursor_path=ownPath(owner,x.cursor_path,'cursor')?x.cursor_path:null;
        return out;
    }
    const profileFrames={theme:['Z motywu','solid','1px','0px'],rounded:['Zaokrąglone','solid','2px','12px'],dotted:['Kropkowane','dotted','2px','4px'],dashed:['Przerywane','dashed','2px','4px'],double:['Podwójne','double','4px','3px'],thick:['Grube','solid','4px','0px']};
    function cleanProfile(raw,who){
        const src=raw&&typeof raw==='object'&&!Array.isArray(raw)?raw:{},base=clean(src,who);
        // Before separate controls, profiles only had one opacity for panels and rows.
        if(src.profile_opacity!=null){
            const previous=Math.max(50,bounded(src.profile_opacity,100,100));
            if(src.panelOpacity==null)base.panelOpacity=previous;
            if(src.tileOpacity==null)base.tileOpacity=previous;
        }
        return {...base,profile_frame:choose(profileFrames,src.profile_frame,'theme'),
            profile_border:hex(src.profile_border,base.accent),
            profile_opacity:base.panelOpacity,
            profile_custom_heading:src.profile_custom_heading===true,
            profile_heading_text:hex(src.profile_heading_text,'#ffffff')};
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

    // Each backdrop is an original CSS composition and follows the selected palette.
    // The hills in XP Classic intentionally are an abstract, different landscape.
    function styleBackdrop(s){
        const bg=s.backgroundColor,p=s.patternColor,a=s.accent;
        const light=(c,n)=>mix('#ffffff',c,n),dark=(c,n)=>mix('#10101c',c,n);
        switch(s.visual_style){
            case 'aero':
                return [
                    'radial-gradient(circle at 16% 17%,transparent 0 35px,rgba(255,255,255,.55) 36px,rgba(255,255,255,.1) 39px,transparent 42px)',
                    'radial-gradient(circle at 85% 43%,transparent 0 47px,rgba(255,255,255,.62) 49px,rgba(255,255,255,.12) 53px,transparent 56px)',
                    'radial-gradient(circle at 7% 76%,transparent 0 18px,rgba(255,255,255,.55) 19px,transparent 23px)',
                    'radial-gradient(ellipse at 86% 104%,'+p+' 0%, '+light(p,.34)+' 23%,transparent 52%)',
                    'radial-gradient(ellipse at 0% 5%,rgba(255,255,255,.9),transparent 48%)',
                    'linear-gradient(145deg,'+light(bg,.32)+','+bg+' 48%,'+mix(p,bg,.8)+')'
                ].join(',');
            case 'xp':
                return [
                    'radial-gradient(ellipse at -5% 116%,'+dark(p,.19)+' 0 33%,transparent 34%)',
                    'radial-gradient(ellipse at 90% 118%,'+light(p,.08)+' 0 38%,transparent 39%)',
                    'radial-gradient(ellipse at 17% 13%,rgba(255,255,255,.84) 0%,rgba(255,255,255,.32) 7%,transparent 15%)',
                    'radial-gradient(ellipse at 79% 24%,rgba(255,255,255,.75) 0%,rgba(255,255,255,.25) 8%,transparent 14%)',
                    'linear-gradient(180deg,'+dark(bg,.13)+' 0%,'+light(bg,.36)+' 75%,'+light(p,.24)+' 76%,'+p+' 100%)'
                ].join(',');
            case 'mcbling':
                return [
                    'radial-gradient(circle at 18% 20%,rgba(255,255,255,.26),transparent 20%)',
                    'repeating-linear-gradient(128deg,transparent 0 28px,rgba(255,255,255,.07) 28px 30px,transparent 30px 51px)',
                    'repeating-linear-gradient(42deg,transparent 0 44px,rgba(255,255,255,.05) 44px 45px,transparent 45px 67px)',
                    'linear-gradient(140deg,'+bg+','+p+' 48%,'+dark(bg,.25)+')'
                ].join(',');
            case 'coquette':
                return 'radial-gradient(circle at 12% 10%,rgba(255,255,255,.65),transparent 37%),repeating-linear-gradient(90deg,transparent 0 24px,'+mix(p,bg,.42)+' 24px 48px),linear-gradient('+light(bg,.2)+','+bg+')';
            case 'retro':
                return 'repeating-linear-gradient(0deg,transparent 0 24px,'+mix(p,bg,.55)+' 24px 25px),repeating-linear-gradient(90deg,transparent 0 24px,'+mix(p,bg,.55)+' 24px 25px),linear-gradient('+bg+','+dark(bg,.13)+')';
            case 'cyberpunk':
                return 'repeating-linear-gradient(0deg,transparent 0 39px,'+mix(p,bg,.43)+' 39px 40px),repeating-linear-gradient(90deg,transparent 0 39px,'+mix(p,bg,.43)+' 39px 40px),radial-gradient(ellipse at 87% 4%,'+mix(p,bg,.48)+',transparent 49%),linear-gradient(145deg,'+bg+','+dark(bg,.28)+')';
            case 'vaporwave':
                return 'repeating-linear-gradient(0deg,transparent 0 50px,rgba(255,255,255,.08) 50px 51px),repeating-linear-gradient(90deg,transparent 0 60px,rgba(255,255,255,.06) 60px 61px),radial-gradient(circle at 75% 16%,'+mix(a,p,.4)+' 0 9%,transparent 22%),linear-gradient(160deg,'+bg+','+p+' 55%,'+mix(a,bg,.5)+')';
            case 'scrapbook':
                return 'repeating-linear-gradient(0deg,transparent 0 29px,'+mix(p,bg,.43)+' 29px 30px),repeating-linear-gradient(90deg,transparent 0 29px,'+mix(p,bg,.27)+' 29px 30px),radial-gradient(ellipse at 7% 6%,'+light(bg,.3)+','+bg+' 68%)';
            default:return 'radial-gradient('+p+' 1px, transparent 1px)';
        }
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
    const alphaColorVar=/^--(?:gst-(?:surface|menu|accent|tint|mid|alt|soft|strong|border|shadow|add-tile|add-hover|calendar-empty|head-top|head-bottom)|gc-(?:surface|feed|panel|own|accent)|gb-(?:card|panel|accent)|girls-p-(?:outer|panel|row))$/;
    function alphaBackground(value){
        if(!value||value.includes('--gst-layer-alpha')||/url\(/i.test(value))return value;
        const tokens=/#(?:[\da-f]{8}|[\da-f]{6}|[\da-f]{4}|[\da-f]{3})(?![\da-f])|\b(?:white|black)\b|\b(?:var|rgba?|hsla?|color-mix)\(/gi;
        let result='',last=0,match;
        while((match=tokens.exec(value))){
            let end=tokens.lastIndex;
            if(match[0].endsWith('(')){
                let depth=1;
                while(end<value.length&&depth){const c=value[end++];if(c==='(')depth++;else if(c===')')depth--;}
                if(depth)return value;
                tokens.lastIndex=end;
            }
            const token=value.slice(match.index,end);
            if(/^var\(/i.test(token)&&!alphaColorVar.test(token.slice(4).split(/[,)]/)[0].trim()))continue;
            result+=value.slice(last,match.index)+'color-mix(in srgb,'+token+' var(--gst-layer-alpha,100%),transparent)';
            last=end;
        }
        return result+value.slice(last);
    }
    const supportsGlassColors=!!window.CSS?.supports?.('color','color-mix(in srgb,red 50%,transparent)');
    function patchDecl(decl){
        if(!decl)return;
        for(const prop of Array.from(decl)){
            if(!colorProperty.test(prop))continue;
            const before=decl.getPropertyValue(prop);
            let after=recolor(before,prop);
            if(/^background(?:-color|-image)?$/i.test(prop)&&supportsGlassColors)after=alphaBackground(after);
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
                    const grid=tile.parentElement;
                    if(grid&&/grid|flex/.test(getComputedStyle(grid).display)){
                        for(const sibling of grid.children){
                            if(sibling===tile)continue;
                            const frame=getComputedStyle(sibling);
                            if(frame.borderTopStyle!=='none'&&frame.borderTopStyle!=='hidden')sibling.classList.add('girls-theme-arcade-tile');
                        }
                    }
                    break;
                }
            }
        }
    }

    let owner=null,loaded=false,generation=0,authSeen=false,settingsVersion=0,assetVersion=0,authVersion=0;
    let saved={...defaults},draft=null,formState=null,saveBusy=false,loadError='';
    let viewedProfile=null, profileEditor=null, profileQuiet=false;
    const profileStorage=()=>db.storage.from('profile-theme-assets');
    const profileTable=()=>db.from('profile_theme_preferences');
    const currentContext=()=>onProfile()?viewedProfile:profileEditor;
    const currentTheme=()=>onProfile()?(viewedProfile?.settings||null):(profileEditor?.settings||draft||saved);
    function releaseProfileContext(ctx){
        if(!ctx)return;
        ctx.closed=true;
        ctx.urls?.forEach(url=>URL.revokeObjectURL(url));ctx.urls?.clear();
        for(const p of Object.values(ctx.previews||{}))if(p?.url)URL.revokeObjectURL(p.url);
        ctx.previews={};
    }
    function clearViewedProfile(){
        releaseProfileContext(viewedProfile);viewedProfile=null;profileQuiet=false;
        displayed();
    }
    function leaveProfileEditor(){
        releaseProfileContext(profileEditor);profileEditor=null;
    }
    async function downloadProfileContext(ctx){
        const version=++ctx.assetVersion;
        const paths=['wallpaper','cursor'].map(kind=>ctx.settings[kind+'_path']).filter(Boolean);
        for(const [path,url] of ctx.urls)if(!paths.includes(path)){URL.revokeObjectURL(url);ctx.urls.delete(path);}
        await Promise.all(paths.map(async path=>{
            if(ctx.urls.has(path))return;
            try{
                const {data:blob,error}=await db.storage.from(ctx.bucket).download(path);
                if(error||!blob)throw error||new Error('Brak pliku.');
                if(!ctx.closed&&ctx.assetVersion===version&&!ctx.urls.has(path))ctx.urls.set(path,URL.createObjectURL(blob));
            }catch(error){console.warn('Nie udało się wczytać pliku motywu profilu:',error.message||error);}
        }));
        if(!ctx.closed&&ctx.assetVersion===version&&currentContext()===ctx)displayed();
    }
    function showViewedProfile(who,raw){
        releaseProfileContext(viewedProfile);viewedProfile=null;
        if(raw&&typeof raw==='object'&&!Array.isArray(raw)&&themeUuid.test(who)){
            viewedProfile={who,settings:cleanProfile(raw,who),bucket:'profile-theme-assets',urls:new Map(),previews:{},assetVersion:0,closed:false};
            void downloadProfileContext(viewedProfile);
        }
        displayed();
    }
    function currentAsset(kind,s){
        const ctx=currentContext();
        return ctx?(ctx.previews?.[kind]?.url||ctx.urls.get(s[kind+'_path'])):(previewUrl(kind)||assetUrls.get(s[kind+'_path']));
    }
    const assetUrls=new Map();
    const media=window.matchMedia('(prefers-reduced-motion: reduce)');
    const transparencyMedia=window.matchMedia('(prefers-reduced-transparency: reduce)');
    const flags=['girls-site-glass','girls-glass-menu','girls-profile-site-theme','girls-site-palette','girls-site-font','girls-site-background','girls-site-cursor','girls-site-wallpaper-gif','girls-site-hide-motion'];
    const vars=['add-tile','add-hover','add-text','add-hover-text','calendar-empty','surface','menu','text','accent','accenttext','menutext','onaccent','headingtext','tint','mid','alt','border','shadow','muted','strong','soft','head-top','head-bottom','scheme','particle','font','bg','bgimage','repeat','bgsize','position','cursor','profile-opacity','profile-heading-text','profile-frame-width','profile-frame-style','profile-frame-radius','profile-border','opacity-panel','opacity-menu','opacity-heading','opacity-tile','opacity-control','glass-filter','glass-panel','glass-menu','glass-menu-hover','glass-head-top','glass-head-bottom','glass-add-tile','glass-add-hover','glass-calendar-empty','glass-control','glass-control-accent','glass-tile-surface','glass-tile-tint'];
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
        delete document.body.dataset.girlsSiteStyle;
        delete document.body.dataset.girlsProfileFrame;
        vars.forEach(key=>document.body.style.removeProperty('--gst-'+key));
    }
    const onProfile=()=>document.body.classList.contains('girls-profile-open');
    function previewUrl(kind){
        const f=formState?.[kind+'Preview'];return f?.url||null;
    }
    function displayed(){
        const body=document.body, s=currentTheme(), ctx=currentContext();
        clearFlags();
        // Keep the previous site chrome for profiles that have not opted into a full theme.
        if(onProfile()&&!viewedProfile){
            if(owner&&loaded&&(draft||saved).visual_style!=='classic')body.dataset.girlsSiteStyle=(draft||saved).visual_style;
            clearMotion();return;
        }
        if(!owner||!s||(!loaded&&!ctx)){clearMotion();return;}
        if(onProfile()&&viewedProfile)body.classList.add('girls-profile-site-theme');
        if(s.visual_style!=='classic')body.dataset.girlsSiteStyle=s.visual_style;
        const set=(k,v)=>body.style.setProperty('--gst-'+k,v);
        const glass=transparencyMedia.matches?glassDefaults:s;
        const glassActive=glassFields.some(([key])=>glass[key]!==glassDefaults[key]);
        for(const key of ['panel','menu','heading','tile','control'])set('opacity-'+key,(glass[key+'Opacity']??100)+'%');
        set('glass-filter',glass.glassBlur?'blur('+glass.glassBlur+'px)':'none');
        if(glassActive){
            body.classList.add('girls-site-glass');
            if(glass.menuOpacity<100)body.classList.add('girls-glass-menu');
        }
        const original=s.mode==='original';
        // In the default pink mode leave most original CSS untouched. Alpha colors
        // for its dedicated settings/profile rules use the original palette.
        const colors=palette(original?{...defaults,mode:'light'}:s);
        for(const [key,color,percent] of [
            ['panel',colors.surface,glass.panelOpacity],['menu',colors.menu,glass.menuOpacity],
            ['menu-hover',colors.tint,glass.menuOpacity],['head-top',colors['head-top'],glass.headingOpacity],
            ['head-bottom',colors['head-bottom'],glass.headingOpacity],['add-tile',colors['add-tile'],glass.tileOpacity],
            ['add-hover',colors['add-hover'],glass.tileOpacity],['calendar-empty',colors['calendar-empty'],glass.tileOpacity],
            ['control',colors.surface,glass.controlOpacity],['control-accent',colors.accent,glass.controlOpacity],
            ['tile-surface',colors.surface,glass.tileOpacity],['tile-tint',colors.tint,glass.tileOpacity]
        ])if(!original||ctx||percent<100)set('glass-'+key,alphaHex(color,percent??100));
        if(onProfile()&&s.mode==='original'){
            for(const [k,v] of Object.entries(palette({...defaults,mode:'light'})))set(k,v);
        }
        if(s.mode!=='original'){
            patchStylesheets();
            body.classList.add('girls-site-palette');
            for(const [k,v] of Object.entries(colors))set(k,v);
            patchInline(website);
            markArcadeAddTile();
        }else if(glassActive){patchStylesheets();patchInline(website);markArcadeAddTile();}
        if(ctx){
            set('profile-opacity',String(glass.panelOpacity??100)+'%');
            if(s.profile_custom_heading)set('profile-heading-text',s.profile_heading_text);
            if(s.profile_frame&&s.profile_frame!=='theme'){
                body.dataset.girlsProfileFrame=s.profile_frame;
                const f=profileFrames[s.profile_frame];set('profile-frame-style',f[1]);set('profile-frame-width',f[2]);set('profile-frame-radius',f[3]);set('profile-border',s.profile_border);
            }
        }
        if(s.background!=='original'||s.mode!=='original'){
            body.classList.add('girls-site-background');
            let bg=s.backgroundColor,image='none',repeat='no-repeat',size='auto',pos='center';
            const mode=s.background==='original'?'dots':s.background;
            if(mode==='dots'){image='radial-gradient('+s.patternColor+' 1px, transparent 1px)';repeat='repeat';size='15px 15px';pos='left top';}
            if(mode==='grid'){image='linear-gradient('+s.patternColor+' 1px, transparent 1px), linear-gradient(90deg, '+s.patternColor+' 1px, transparent 1px)';repeat='repeat';size='22px 22px';pos='left top';}
            if(mode==='style'){
                image=styleBackdrop(s);
                if(s.visual_style==='classic'){repeat='repeat';size='15px 15px';pos='left top';}
                else {repeat='no-repeat';size='cover';pos='center';}
            }
            if(isWall(mode)){
                const purl=currentAsset('wallpaper',s);
                if(purl)image='url("'+purl+'")';
                if(mode==='cover')size='cover';
                else {repeat='repeat';pos='left top';}
                if((ctx?ctx.previews?.wallpaper:formState?.wallpaperPreview)?.type==='image/gif'||s.wallpaper_path?.endsWith('.gif'))body.classList.add('girls-site-wallpaper-gif');
            }
            set('bg',bg);set('bgimage',image);set('repeat',repeat);set('bgsize',size);set('position',pos);
        }
        if(s.font!=='default'){body.classList.add('girls-site-font');set('font',fonts[s.font][1]);}
        if(s.cursor!=='default'){
            body.classList.add('girls-site-cursor');
            const url=currentAsset('cursor',s);
            set('cursor',s.cursor==='custom'?(url?'url("'+url+'") 0 0, auto':'auto'):cursorCss(s.cursor));
        }
        if(!s.animations||media.matches||(onProfile()&&profileQuiet))body.classList.add('girls-site-hide-motion');
        motion(s,!(onProfile()&&profileQuiet));
    }
    const observer=new MutationObserver(records=>{
        if(!owner||(!loaded&&!currentContext())||!currentTheme()||(currentTheme().mode==='original'&&!document.body.classList.contains('girls-site-glass')))return;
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
    transparencyMedia.addEventListener?.('change',displayed);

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
        ++settingsVersion;releasePreviews();leaveProfileEditor();formState=null;draft=null;root.hidden=true;root.replaceChildren();displayed();
    }
    async function loadOwner(next){
        if(next===owner&&loaded)return;
        const gen=++generation;if(owner&&owner!==next||!next)clearViewedProfile();owner=next;loaded=false;loadError='';saveBusy=false;++assetVersion;hideSettings();revokeAssets();saved={...defaults};clearFlags();clearMotion();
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
        releasePreviews();leaveProfileEditor();formState=null;draft=null;root.replaceChildren();root.hidden=false;if(notice)notice.hidden=true;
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
        const ready=section('Gotowe motywy');
        function presetGroup(label,expanded,visual=false){
            const details=el('details','gst-preset-group');
            details.open=expanded;details.append(el('summary','',label));
            const tiles=el('div',visual?'gst-style-grid':'gst-season-grid');
            details.append(tiles);ready.append(details);return tiles;
        }
        const styleRow=presetGroup('Stylistyki',true,true);
        for(const {name,settings} of stylePresets){
            const b=btn(name);b.classList.add('gst-style-choice');
            b.prepend(makeSwatch({settings,owner_id:who}));
            b.onclick=()=>previewPreset(settings,'style');styleRow.append(b);
        }
        function addColorPreset(tiles,name,settings,kind='color'){
            const b=btn(name);b.classList.add('gst-season-button');
            const dot=el('span','gst-season-swatch');dot.setAttribute('aria-hidden','true');
            dot.style.setProperty('--gst-season-head',settings.headTop);dot.style.setProperty('--gst-season-bg',settings.backgroundColor);
            b.prepend(dot);b.onclick=()=>previewPreset(settings,kind);tiles.append(b);
        }
        const lightRow=presetGroup('Jasne',false),darkRow=presetGroup('Ciemne',false),seasonRow=presetGroup('Sezonowe',false);
        for(const [key,name] of Object.entries({pink:'Różowy',lavender:'Lawenda',mint:'Mięta',blue:'Błękit',peach:'Brzoskwinia',cream:'Kremowy'}))addColorPreset(lightRow,name,presets[key]);
        for(const [key,name] of Object.entries({darkPink:'Czarno-różowy',navy:'Granatowy',night:'Śliwkowy',burgundy:'Bordowy',forest:'Butelkowa zieleń',blackRed:'Czarno-czerwony',graphite:'Grafitowy'}))addColorPreset(darkRow,name,presets[key]);
        for(const {name,settings} of seasonalPresets)addColorPreset(seasonRow,name,settings,'seasonal');
        const grid=section('Stylistyka i kolory');
        select(grid,'visual_style','Styl interfejsu',visualStyles,true);
        select(grid,'mode','Kolorystyka',modes,true);
        const colors=el('div','gst-colors');
        color(colors,'accent','Kolor przewodni');color(colors,'menu','Tło menu');color(colors,'panel','Tło paneli');color(colors,'text','Tekst');color(colors,'headTop','Gradient – góra');color(colors,'headBottom','Gradient – dół');grid.append(colors);
        const syncGlass=glassControls(section('Przezroczystość i efekt szkła'),field);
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
        save.type='submit';
        const copyProfile=btn('Zastosuj także do mojego profilu',true),editProfile=btn('Edytuj motyw profilu');
        const profileActions=el('div','gst-actions');profileActions.append(copyProfile,editProfile);
        const profileHint=el('p','gst-note','Skopiuj bieżący podgląd wraz z tapetą i kursorem na swój profil. Kopia będzie niezależna od wyglądu strony i widoczna dla pozostałych członkiń.');
        const profileStatus=el('p','gst-status');profileStatus.setAttribute('role','status');
        const profileBox=el('div','gst-target-info');profileBox.append(el('h2','','Motyw profilu'),profileActions,profileHint,profileStatus);
        actions.append(save,reset,cancel);form.append(actions,status);ready.parentElement.after(profileBox);root.append(form);
        formState={wallpaperPreview:null,cursorPreview:null,wallpaperSeq:0,cursorSeq:0,wallpaperPreparing:false,cursorPreparing:false};
        const state=formState;
        function previewPreset(preset,kind='color'){
            if(!active()||saveBusy)return;
            const full=kind==='style';
            const keepBackground=!full&&(isWall(draft.background)||draft.background==='style');
            if(!keepBackground){
                state.wallpaperSeq++;state.wallpaperPreparing=false;
                if(state.wallpaperPreview)URL.revokeObjectURL(state.wallpaperPreview.url);
                state.wallpaperPreview=null;wallpaper.value='';
                draft.background=preset.background;
            }
            const keys=['mode','accent','menu','panel','text','headTop','headBottom','backgroundColor','patternColor'];
            if(kind==='seasonal'||full)keys.push('trail','fall');
            if(full)keys.push('visual_style','font',...glassFields.map(([key])=>key));
            for(const k of keys)draft[k]=preset[k];
            // Color presets preserve the visual style and any personal wallpaper;
            // full style presets set the entire visual recipe, keeping cursor and motion preference.
            fill();displayed();status.textContent='Podgląd motywu. Zapisz wygląd, aby zachować, lub dodaj go do swoich motywów.';
        }
        function discardPreviews(){state.wallpaperSeq++;state.cursorSeq++;state.wallpaperPreparing=false;state.cursorPreparing=false;releasePreviews();wallpaper.value='';cursor.value='';}
        function fill(){
            for(const [key,input] of Object.entries(controls))if(input.type==='checkbox')input.checked=draft[key];else input.value=String(draft[key]);
            sync();
        }
        function sync(){
            syncGlass(draft);
            save.disabled=saveBusy||state.wallpaperPreparing||state.cursorPreparing;
            saveSnapshotButton.disabled=save.disabled;copyProfile.disabled=save.disabled;editProfile.disabled=save.disabled;
            colors.hidden=draft.mode==='original';bgColor.hidden=draft.background==='original'&&draft.mode==='original';
            pattern.hidden=!['dots','grid','style'].includes(draft.background)&&!(draft.mode!=='original'&&draft.background==='original');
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
            if(event.target===controls.mode&&controls.mode.value==='original'){
                controls.visual_style.value='classic';
                if(controls.background.value==='style')controls.background.value='original';
            }
            if(event.target===controls.visual_style&&controls.visual_style.value!=='classic'&&controls.mode.value==='original'){
                controls.mode.value='light';
                // The independent skin control keeps the pink original palette on first activation.
                for(const k of ['accent','menu','panel','text','headTop','headBottom'])controls[k].value=presets.pink[k];
            }
            draft=read();
            if(event.target===controls.mode && draft.mode!==previousMode && (draft.mode==='dark'||(draft.mode==='light'&&previousMode==='dark'))){
                const preset=draft.mode==='dark'?presets.night:presets.pink;
                for(const k of ['accent','menu','panel','text','headTop','headBottom'])draft[k]=preset[k];
                if(['original','dots','grid','style'].includes(draft.background)){draft.backgroundColor=preset.backgroundColor;draft.patternColor=preset.patternColor;}
                fill();
            }else fill();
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
            swatch.dataset.gstPreviewStyle=s.visual_style;
            for(const [key,value] of Object.entries({accent:s.accent,bg:s.backgroundColor,top:alphaHex(s.headTop,s.headingOpacity),bottom:alphaHex(s.headBottom,s.headingOpacity),menu:alphaHex(s.menu,s.menuOpacity),panel:alphaHex(s.panel,s.panelOpacity)}))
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
            const skin=libraryConfig(row.settings,row.owner_id).visual_style;
            if(skin!=='classic')parts.push(visualStyles[skin]);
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

        copyProfile.onclick=async()=>{
            if(busyNow())return;
            const settings=read(), previews={wallpaper:state.wallpaperPreview,cursor:state.cursorPreview};
            if(!confirm('Zastosować bieżący podgląd do Twojego profilu? Aktywna tapeta, kursor i efekty będą widoczne dla pozostałych użytkowniczek. Poprzedni pełny motyw profilu zostanie zastąpiony, ale wcześniejsza klasyczna personalizacja pozostanie zachowana.'))return;
            const locked=[...root.querySelectorAll('button,input,select')];
            saveBusy=true;locked.forEach(n=>n.disabled=true);profileStatus.textContent='Kopiowanie motywu na profil…';
            try{
                const sources=draftSources(settings,previews,who);
                await persistProfileTheme(settings,sources,who,gen,null,false);
                if(active())profileStatus.textContent='Motyw skopiowany na profil ♡. Wygląd strony pozostaje niezależny.';
            }catch(error){if(active())profileStatus.textContent='Nie udało się skopiować motywu: '+(error.message||'błąd');}
            finally{if(owner===who&&generation===gen)saveBusy=false;if(active()){locked.forEach(n=>n.disabled=false);sync();}}
        };
        editProfile.onclick=()=>{
            if(busyNow())return;
            if((JSON.stringify(read())!==JSON.stringify(clean(saved,who))||state.wallpaperPreview||state.cursorPreview)&&!confirm('Masz niezapisane zmiany wyglądu strony. Odrzucić podgląd i przejść do motywu profilu?'))return;
            void showProfileSettings();
        };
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

    // Profile theme snapshots have their own permissions and their own asset bucket.
    async function readProfileTheme(who){
        const {data,error}=await profileTable().select('settings').eq('owner_id',who).maybeSingle();
        if(error)throw error;
        return data?.settings||null;
    }
    async function cleanupProfilePaths(who,paths){
        if(!paths.length)return;
        try{
            const row=await readProfileTheme(who);
            const refs=[row?.wallpaper_path,row?.cursor_path];
            const unused=[...new Set(paths)].filter(path=>
                (ownPath(who,path,'wallpaper')||ownPath(who,path,'cursor'))&&!refs.includes(path));
            if(unused.length)await profileStorage().remove(unused);
        }catch{}
    }
    async function persistProfileTheme(settings,sources,who,gen,baseline,checkBaseline=true){
        requireOwner(who,gen);
        const previous=await readProfileTheme(who);
        requireOwner(who,gen);
        if(checkBaseline&&JSON.stringify(previous)!==JSON.stringify(baseline))throw new Error('Motyw profilu zmienił się w innej karcie. Otwórz edytor ponownie.');
        const next=cleanProfile(settings,who),uploaded=[];
        let confirmed=false;
        try{
            for(const kind of assetKinds){
                const k=kind+'_path',source=sources[kind];
                const oldPath=next[k];
                next[k]=null;
                // Reuse only independently stored profile assets. Never reference site assets.
                if(source?.bucket==='profile-theme-assets'&&source.path===oldPath&&ownPath(who,source.path,kind)){
                    next[k]=source.path;continue;
                }
                if(!assetChosen(next,kind))continue;
                const file=await themeAssetPayload(source,kind);
                requireOwner(who,gen);
                const path=who+'/'+kind+'-'+crypto.randomUUID()+'.'+file.ext;
                uploaded.push(path);
                const {error}=await profileStorage().upload(path,file.blob,{contentType:file.type,upsert:false});
                if(error)throw error;
                next[k]=path;
            }
            requireOwner(who,gen);
            let query=previous
                ?profileTable().update({settings:next}).eq('owner_id',who).eq('settings',JSON.stringify(previous))
                :profileTable().insert({owner_id:who,settings:next});
            const {data,error}=await query.select('settings').maybeSingle();
            if(error)throw error;
            if(!data)throw new Error('Motyw zmienił się w innej karcie. Otwórz edytor ponownie.');
            confirmed=true;
            await cleanupProfilePaths(who,[previous?.wallpaper_path,previous?.cursor_path].filter(Boolean));
            requireOwner(who,gen);
            return data.settings;
        }catch(error){
            if(!confirmed)await cleanupProfilePaths(who,uploaded);
            throw error;
        }
    }

    async function showProfileSettings(){
        hideSettings();
        const view=++settingsVersion,who=owner,gen=generation;
        root.hidden=false;if(notice)notice.hidden=true;
        const stillHere=()=>view===settingsVersion&&owner===who&&generation===gen&&!root.hidden;
        const back=btn('← Wygląd strony');back.onclick=()=>showSettings();
        root.append(back,el('p','gst-status','Wczytywanie motywu profilu…'));
        if(!who||!loaded){root.querySelector('.gst-status').textContent='Poczekaj na wczytanie ustawień strony.';return;}
        let existing;
        try{existing=await readProfileTheme(who);}
        catch(error){if(stillHere())root.querySelector('.gst-status').textContent='Nie udało się wczytać motywu profilu: '+(error.message||'błąd');return;}
        if(!stillHere())return;
        const initial=existing||{...saved};
        const ctx={who,settings:cleanProfile(initial,who),bucket:existing?'profile-theme-assets':'site-theme-assets',
            baseline:existing,urls:new Map(),previews:{},assetVersion:0,closed:false};
        profileEditor=ctx;
        const active=()=>stillHere()&&profileEditor===ctx&&!ctx.closed;
        let busy=false,preparing=0,dirty=false;
        const sequence={wallpaper:0,cursor:0};
        const controls={},form=el('form');
        root.replaceChildren();
        const intro=el('section','gst-target-info');
        intro.append(el('h2','','Motyw mojego profilu'),
            el('p','gst-note','Edytujesz wyłącznie swój profil. Podgląd nie zmienia zapisanego wyglądu strony. Motyw po zapisaniu zobaczą pozostałe użytkowniczki.'),
            el('p','gst-note',existing?'Pełny motyw profilu jest już zapisany.':'Nie masz jeszcze pełnego motywu profilu. Pokazujemy Twój motyw strony jako punkt wyjścia. Zapisz, aby go zastosować.'),
            back);
        root.append(intro,form);
        const section=title=>{const box=el('section','gst-section'),grid=el('div','gst-grid');box.append(el('h2','',title),grid);form.append(box);return grid;};
        const field=(parent,key,label,input,wide=false)=>{
            const box=el('label','gst-field'+(wide?' gst-wide':''));box.append(el('span','',label),input);parent.append(box);controls[key]=input;return box;
        };
        const select=(parent,key,label,opts,wide=false)=>{
            const input=el('select');for(const [v,name] of Object.entries(opts)){const opt=el('option','',Array.isArray(name)?name[0]:name);opt.value=v;input.append(opt);}
            return field(parent,key,label,input,wide);
        };
        const color=(parent,key,label)=>{const input=el('input');input.type='color';return field(parent,key,label,input);};
        const ready=section('Gotowe motywy profilu');
        function group(label,open,choices){
            const details=el('details','gst-preset-group');details.open=open;details.append(el('summary','',label));
            const tiles=el('div','gst-season-grid');for(const {name,settings} of choices){
                const b=btn(name);b.classList.add('gst-season-button');
                const dot=el('span','gst-season-swatch');dot.style.setProperty('--gst-season-head',settings.headTop);dot.style.setProperty('--gst-season-bg',settings.backgroundColor);
                b.prepend(dot);b.onclick=()=>choosePreset(settings);tiles.append(b);
            }details.append(tiles);ready.append(details);
        }
        group('Stylistyki',true,stylePresets);
        group('Jasne',false,Object.entries({pink:'Różowy',lavender:'Lawenda',mint:'Mięta',blue:'Błękit',peach:'Brzoskwinia',cream:'Kremowy'}).map(([k,name])=>({name,settings:presets[k]})));
        group('Ciemne',false,Object.entries({darkPink:'Czarno-różowy',navy:'Granatowy',night:'Śliwkowy',burgundy:'Bordowy',forest:'Butelkowa zieleń',blackRed:'Czarno-czerwony',graphite:'Grafitowy'}).map(([k,name])=>({name,settings:presets[k]})));
        group('Sezonowe',false,seasonalPresets);
        const grid=section('Stylistyka i kolory');
        select(grid,'visual_style','Styl interfejsu',visualStyles,true);
        select(grid,'mode','Kolorystyka',modes,true);
        const colors=el('div','gst-colors');
        for(const [k,name] of Object.entries({accent:'Kolor przewodni',menu:'Tło menu',panel:'Tło paneli',text:'Tekst',headTop:'Gradient – góra',headBottom:'Gradient – dół'}))color(colors,k,name);
        grid.append(colors);
        const syncGlass=glassControls(section('Przezroczystość i efekt szkła'),field);
        const bg=section('Tło profilu');
        select(bg,'background','Sposób wyświetlania',backgrounds,true);
        const bgColor=color(bg,'backgroundColor','Kolor tła'),pattern=color(bg,'patternColor','Kolor wzoru');
        function fileControl(parent,label,accept){
            const row=el('div','gst-wide'),input=el('input'),note=el('p','gst-note'),box=el('label','gst-field');
            input.type='file';input.accept=accept;box.append(el('span','',label),input);row.append(box,note);parent.append(row);
            return {row,input,note};
        }
        const wallpaper=fileControl(bg,'Wgraj tapetę (do 5 MB)','image/jpeg,image/png,image/webp,image/gif');
        const look=section('Czcionka i kursor');
        select(look,'font','Czcionka',fonts);select(look,'cursor','Kursor',cursors);
        const cursor=fileControl(look,'Wgraj kursor PNG (32 × 32 px)','image/png');
        const fx=section('Efekty');
        select(fx,'trail','Efekt kursora',effects);select(fx,'fall','Dekoracje tła',effects);
        const animations=el('input');animations.type='checkbox';controls.animations=animations;
        const check=el('label','gst-check gst-wide');check.append(animations,el('span','','Włącz animacje i animowane tapety'));fx.append(check);
        const special=section('Dodatkowe ustawienia profilu');
        select(special,'profile_frame','Ramki profilu',profileFrames,true);
        const borderField=color(special,'profile_border','Kolor ramek');
        const customHeading=el('input');customHeading.type='checkbox';controls.profile_custom_heading=customHeading;
        const headingCheck=el('label','gst-check gst-wide');headingCheck.append(customHeading,el('span','','Własny kolor tekstu nagłówków'));special.append(headingCheck);
        const headingColor=color(special,'profile_heading_text','Tekst nagłówków');
        const sample=el('div','gst-profile-preview');sample.append(el('strong','','♡ O MNIE ♡'),el('p','','Podgląd panelu profilu'));special.append(sample);
        const status=el('p','gst-status');status.setAttribute('role','status');
        const actions=el('div','gst-actions'),save=btn('Zapisz motyw profilu ♡',true),cancel=btn('Anuluj zmiany'),reset=btn('Przywróć poprzednią personalizację');
        save.type='submit';actions.append(save,cancel,reset);form.append(actions,status);
        const files={wallpaper,cursor};
        function updateButtons(){
            save.disabled=busy||preparing>0;cancel.disabled=busy||preparing>0;reset.disabled=busy||preparing>0||!ctx.baseline;back.disabled=busy||preparing>0;
        }
        function sync(){
            colors.hidden=ctx.settings.mode==='original';
            bgColor.hidden=ctx.settings.background==='original'&&ctx.settings.mode==='original';
            pattern.hidden=!['dots','grid','style'].includes(ctx.settings.background)&&!(ctx.settings.background==='original'&&ctx.settings.mode!=='original');
            wallpaper.row.hidden=!isWall(ctx.settings.background);cursor.row.hidden=ctx.settings.cursor!=='custom';
            for(const kind of assetKinds)files[kind].note.textContent=ctx.previews[kind]?'Nowy plik w podglądzie.':ctx.settings[kind+'_path']?'Plik jest już wybrany.':'Wybierz plik.';
            borderField.hidden=ctx.settings.profile_frame==='theme';headingColor.hidden=!ctx.settings.profile_custom_heading;syncGlass(ctx.settings);
            updateButtons();
        }
        function fill(){for(const [key,input] of Object.entries(controls))if(input.type==='checkbox')input.checked=ctx.settings[key];else input.value=ctx.settings[key];sync();}
        function read(){const next={...ctx.settings};for(const [key,input] of Object.entries(controls))next[key]=input.type==='checkbox'?input.checked:input.value;return cleanProfile(next,who);}
        function clearPreview(kind){
            sequence[kind]++;if(ctx.previews[kind]?.url)URL.revokeObjectURL(ctx.previews[kind].url);delete ctx.previews[kind];files[kind].input.value='';
        }
        function choosePreset(preset){
            if(busy||preparing||!active())return;
            clearPreview('wallpaper');
            ctx.settings=cleanProfile({...preset,cursor:ctx.settings.cursor,cursor_path:ctx.settings.cursor_path,wallpaper_path:ctx.settings.wallpaper_path,animations:ctx.settings.animations},who);
            dirty=true;fill();displayed();status.textContent='Podgląd motywu profilu. Zapisz, aby zachować.';
        }
        form.addEventListener('input',event=>{
            if(!active()||busy||event.target===wallpaper.input||event.target===cursor.input)return;
            const previousMode=ctx.settings.mode;
            if(event.target===controls.mode&&controls.mode.value==='original'){
                controls.visual_style.value='classic';if(controls.background.value==='style')controls.background.value='original';
            }
            if(event.target===controls.visual_style&&controls.visual_style.value!=='classic'&&controls.mode.value==='original')controls.mode.value='light';
            ctx.settings=read();
            if(event.target===controls.mode&&ctx.settings.mode!==previousMode&&['light','dark'].includes(ctx.settings.mode)){
                const preset=ctx.settings.mode==='dark'?presets.night:presets.pink;
                for(const k of ['accent','menu','panel','text','headTop','headBottom'])ctx.settings[k]=preset[k];
                if(['original','dots','grid','style'].includes(ctx.settings.background)){ctx.settings.backgroundColor=preset.backgroundColor;ctx.settings.patternColor=preset.patternColor;}
            }
            dirty=true;fill();displayed();status.textContent='';
        });
        async function preview(kind){
            const input=files[kind].input,file=input.files[0];if(!file||busy||!active())return;
            const seq=++sequence[kind];preparing++;updateButtons();status.textContent='Przygotowywanie pliku…';
            try{
                const prepared=await prepare(file,kind);
                if(!active()||seq!==sequence[kind])return;
                if(ctx.previews[kind]?.url)URL.revokeObjectURL(ctx.previews[kind].url);
                ctx.previews[kind]={...prepared,url:URL.createObjectURL(prepared.blob)};
                dirty=true;fill();displayed();status.textContent='Podgląd pliku gotowy.';
            }catch(error){if(active()&&seq===sequence[kind]){input.value='';status.textContent=error.message||'Nie udało się przygotować obrazu.';}}
            finally{preparing--;if(active())updateButtons();}
        }
        wallpaper.input.onchange=()=>void preview('wallpaper');cursor.input.onchange=()=>void preview('cursor');
        back.onclick=()=>{if(!busy&&!preparing&&(!dirty||confirm('Odrzucić niezapisane zmiany motywu profilu?')))showSettings();};
        cancel.onclick=()=>{if(!busy&&!preparing&&(!dirty||confirm('Odrzucić niezapisane zmiany motywu profilu?')))void showProfileSettings();};
        reset.onclick=async()=>{
            if(busy||preparing||!active()||!ctx.baseline||!confirm('Wyłączyć pełny motyw i wrócić do wcześniejszej personalizacji profilu?'))return;
            busy=true;updateButtons();status.textContent='Przywracanie…';
            try{
                requireOwner(who,gen);
                const {data,error}=await profileTable().delete().eq('owner_id',who).eq('settings',JSON.stringify(ctx.baseline)).select('owner_id').maybeSingle();
                if(error)throw error;if(!data)throw new Error('Motyw zmienił się w innej karcie. Otwórz edytor ponownie.');
                await cleanupProfilePaths(who,[ctx.baseline.wallpaper_path,ctx.baseline.cursor_path].filter(Boolean));
                if(active())showSettings();
            }catch(error){if(active())status.textContent='Nie udało się przywrócić personalizacji: '+(error.message||'błąd');}
            finally{busy=false;if(active())updateButtons();}
        };
        form.onsubmit=async event=>{
            event.preventDefault();if(!active()||busy||preparing)return;
            const next=read(),sources={};
            for(const kind of assetKinds){
                const path=next[kind+'_path'];
                if(assetChosen(next,kind)&&ctx.previews[kind]?.blob)sources[kind]=ctx.previews[kind];
                else if(ownPath(who,path,kind))sources[kind]={bucket:ctx.bucket,path};
                if(assetChosen(next,kind)&&!sources[kind]){status.textContent=kind==='cursor'?'Najpierw wybierz plik PNG kursora.':'Najpierw wybierz tapetę.';return;}
            }
            if(!ctx.baseline&&!confirm('Zapisać pełny motyw profilu? Tapeta, kursor i efekty będą widoczne dla pozostałych użytkowniczek.'))return;
            const locked=[...form.querySelectorAll('button,input,select')];busy=true;locked.forEach(n=>n.disabled=true);updateButtons();status.textContent='Zapisywanie motywu profilu…';
            try{
                const result=await persistProfileTheme(next,sources,who,gen,ctx.baseline);
                if(!active())return;
                clearPreview('wallpaper');clearPreview('cursor');
                ctx.urls.forEach(url=>URL.revokeObjectURL(url));ctx.urls.clear();
                ctx.bucket='profile-theme-assets';ctx.baseline=result;ctx.settings=cleanProfile(result,who);
                dirty=false;fill();displayed();void downloadProfileContext(ctx);status.textContent='Motyw profilu zapisany ♡';
            }catch(error){if(active())status.textContent='Nie udało się zapisać motywu: '+(error.message||'błąd');}
            finally{busy=false;if(active()){locked.forEach(n=>n.disabled=false);updateButtons();}}
        };
        fill();displayed();void downloadProfileContext(ctx);
    }

    window.GirlsSiteTheme={
        showViewedProfile,
        clearViewedProfile,
        setProfileQuiet(value){profileQuiet=!!value;if(onProfile()&&viewedProfile)displayed();},
        editProfile(){menu.click();void showProfileSettings();}
    };

    menu.addEventListener('click',showSettings);
    document.querySelectorAll('nav button').forEach(button=>{if(button!==menu)button.addEventListener('click',hideSettings);});
    db.auth.onAuthStateChange((_event,session)=>{authSeen=true;const id=session?.user?.id||null,version=++authVersion;setTimeout(()=>{if(version===authVersion)loadOwner(id);},0);});
    db.auth.getSession().then(({data})=>{if(!authSeen)loadOwner(data?.session?.user?.id||null);}).catch(()=>{});
})();
