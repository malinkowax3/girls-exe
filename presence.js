(() => {
    'use strict';
    const db=window.girlsDb;
    if(!db?.auth||!db.rpc)return;

    const style=document.createElement('style');style.id='girls-presence-css';
    style.textContent=`
        .girls-presence{display:inline-flex!important;align-items:center;gap:4px;vertical-align:middle;white-space:nowrap;margin-inline-start:.4em;font-size:10px;font-weight:normal;color:inherit;line-height:1.2;}
        .girls-presence::before{content:"";box-sizing:border-box;width:9px;height:9px;min-width:9px;border-radius:50%;border:1px solid rgba(0,0,0,.18);background:#8c8c8c;}
        .girls-presence[data-girls-presence-state="online"]::before{background:#22b354;box-shadow:0 0 0 1px rgba(34,179,84,.18);}
        .girls-presence[data-girls-presence-state="unknown"]::before{background:transparent;border:1px dashed currentColor;opacity:.65;}
        .girls-presence[data-girls-presence-compact="true"]::before{width:8px;height:8px;min-width:8px;}
    `;
    document.head.append(style);
    const validId=value=>typeof value==='string'&&/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(value);
    const pollMs=25000,timeoutMs=12000,freshMs=65000;
    let owner=null,authSeen=false,generation=0,timer=null,expiryTimer=null,activeRequest=null;
    let onlineIds=new Set(),lastSuccess=null;
    const visible=()=>!document.hidden&&navigator.onLine!==false;
    const canPoll=()=>!!owner&&visible();
    const known=()=>lastSuccess!==null&&Date.now()-lastSuccess<freshMs&&!!owner;
    const labels={online:'Online',offline:'Offline',unknown:'Status niedostępny'};

    function paint(badge){
        const id=badge.dataset.girlsPresenceId;
        const state=!known()?'unknown':onlineIds.has(id)?'online':'offline';
        badge.dataset.girlsPresenceState=state;
        const label=labels[state];
        badge.setAttribute('aria-label',label);
        badge.title=state==='online'?'Online – niedawna aktywność na GIRLS.EXE':state==='offline'?'Offline – brak niedawnej aktywności na GIRLS.EXE':'Nie udało się jeszcze ustalić statusu';
        if(badge.dataset.girlsPresenceCompact!=='true')badge.textContent=state==='unknown'?'—':label;
        else badge.textContent='';
    }
    function repaint(){document.querySelectorAll('[data-girls-presence-id]').forEach(paint);}
    function attach(host,id,{compact=false}={}){
        if(!host||!validId(id))return;
        let badge=Array.from(host.children).find(n=>n.classList.contains('girls-presence'));
        if(!badge){
            badge=document.createElement('span');badge.className='girls-presence';
            badge.setAttribute('role','img');host.append(badge);
        }
        badge.dataset.girlsPresenceId=id;badge.dataset.girlsPresenceCompact=String(compact);paint(badge);
        return badge;
    }
    window.girlsPresence={attach};
    function unknown(){
        if(expiryTimer!==null){clearTimeout(expiryTimer);expiryTimer=null;}
        onlineIds=new Set();lastSuccess=null;repaint();
    }
    function clearPoll(){
        if(timer!==null){clearTimeout(timer);timer=null;}
    }
    function stop(){
        generation++;clearPoll();
        if(activeRequest){
            clearTimeout(activeRequest.watchdog);
            activeRequest.controller?.abort();
            activeRequest=null;
        }
        unknown();
    }
    function schedule(delay=pollMs){
        clearPoll();
        if(!canPoll())return;
        const gen=generation;
        timer=setTimeout(()=>{timer=null;if(gen===generation)refresh();},delay);
    }
    async function refresh(){
        if(!canPoll()||activeRequest)return;
        const who=owner,gen=generation;
        const controller=typeof AbortController==='function'?new AbortController():null;
        const token={controller,watchdog:null};
        activeRequest=token;
        const current=()=>activeRequest===token&&owner===who&&generation===gen;
        token.watchdog=setTimeout(()=>{
            if(!current())return;
            activeRequest=null;controller?.abort();
            unknown();schedule();
        },timeoutMs);
        try{
            let query=db.rpc('refresh_site_presence');
            if(controller&&typeof query.abortSignal==='function')query=query.abortSignal(controller.signal);
            const {data,error}=await query;
            if(!current())return;
            if(error||!Array.isArray(data))throw error||new Error('Brak statusów.');
            if(!canPoll())return;
            onlineIds=new Set(data.map(row=>row?.member_id).filter(validId));
            // No timestamps or activity history are sent to the browser.
            lastSuccess=Date.now();
            if(expiryTimer!==null)clearTimeout(expiryTimer);
            expiryTimer=setTimeout(()=>{expiryTimer=null;if(gen===generation)unknown();},freshMs);
            repaint();
        }catch(error){
            if(current())unknown();
        }finally{
            clearTimeout(token.watchdog);
            if(current()){activeRequest=null;schedule();}
        }
    }
    function setSession(session){
        const id=validId(session?.user?.id)?session.user.id:null;
        if(owner===id)return;
        stop();owner=id;
        if(canPoll())schedule(0);
    }
    function visibilityChanged(){
        stop();
        if(canPoll())schedule(0);
    }
    document.addEventListener('visibilitychange',visibilityChanged);
    window.addEventListener('offline',visibilityChanged);
    window.addEventListener('online',visibilityChanged);
    window.addEventListener('pagehide',stop);
    window.addEventListener('pageshow',event=>{if(event.persisted)visibilityChanged();});
    db.auth.onAuthStateChange((_event,session)=>{authSeen=true;setSession(session);});
    db.auth.getSession().then(({data})=>{
        if(!authSeen)setSession(data?.session||null);
    }).catch(()=>{});
})();
