/* DOLLZ.EXE — immutable calibrated raster layers. No database or wallet access here. */
(() => {
  'use strict';
  const C=window.GIRLS_DOLLZ_CATALOG;if(!C)return;
  const items=new Map(C.items.map(i=>[i.id,i])),W=C.width,H=C.height,OX=C.offset;
  const imgCache=new Map(),paintCache=new Map(),tokens=new WeakMap();
  const hex=v=>typeof v==='string'&&/^#[0-9a-f]{6}$/i.test(v),norm=(v,f)=>hex(v)?v.toLowerCase():f.toLowerCase();
  const canvas=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c;};
  function image(url){if(!imgCache.has(url)){const p=new Promise((res,rej)=>{const i=new Image();i.onload=()=>res(i);i.onerror=()=>rej(new Error('Nie udało się wczytać grafiki '+url));i.src=url;});imgCache.set(url,p);p.catch(()=>imgCache.delete(url));}return imgCache.get(url);}
  const parse=s=>[1,3,5].map(i=>parseInt(s.slice(i,i+2),16));
  function hsv(r,g,b){r/=255;g/=255;b/=255;const v=Math.max(r,g,b),mn=Math.min(r,g,b),d=v-mn;let h=0;if(d){h=(v===r?(g-b)/d+(g<b?6:0):v===g?(b-r)/d+2:(r-g)/d+4)*60;}return [h,v?d/v:0,v];}
  function rgb(h,s,v){const c=v*s,x=c*(1-Math.abs(h/60%2-1)),m=v-c;const a=h<60?[c,x,0]:h<120?[x,c,0]:h<180?[0,c,x]:h<240?[0,x,c]:h<300?[x,0,c]:[c,0,x];return a.map(v=>Math.round((v+m)*255));}
  const clamp=(v,l,h)=>Math.max(l,Math.min(h,v)),hueDist=(a,b)=>Math.min(Math.abs(a-b),360-Math.abs(a-b))/180;
  const distance=(a,b)=>hueDist(a[0],b[0])*Math.min(a[1],b[1])+.45*Math.abs(a[1]-b[1])+.65*Math.abs(a[2]-b[2]);
  // Same H/S/V remapping as the Asset Studio; the calibrated masks are baked into the alpha channel.
  function tint(c,old,next,skinOnly=false){
    if(old.every((o,i)=>o.toLowerCase()===next[i].toLowerCase()))return c;
    const g=c.getContext('2d',{willReadFrequently:true}),im=g.getImageData(0,0,c.width,c.height),d=im.data,o=old.map(v=>hsv(...parse(v))),n=next.map(v=>hsv(...parse(v)));
    for(let i=0;i<d.length;i+=4){if(!d[i+3])continue;const p=hsv(d[i],d[i+1],d[i+2]);if(p[2]<.23)continue;
      if(skinOnly&&!(d[i]>d[i+1]+7&&d[i+1]>d[i+2]+4&&d[i]>d[i+2]+20))continue;
      const k=skinOnly?0:distance(p,o[1])<distance(p,o[0])?1:0;
      if(old[k].toLowerCase()===next[k].toLowerCase())continue;
      const result=rgb((p[0]+n[k][0]-o[k][0]+360)%360,clamp(p[1]+n[k][1]-o[k][1],0,1),clamp(p[2]+n[k][2]-o[k][2],.03,1));
      d[i]=result[0];d[i+1]=result[1];d[i+2]=result[2];
    }
    g.putImageData(im,0,0);return c;
  }
  function cache(key,fn){if(!paintCache.has(key)){if(paintCache.size>100)paintCache.delete(paintCache.keys().next().value);const v=Promise.resolve().then(fn);paintCache.set(key,v);v.catch(()=>paintCache.delete(key));}return paintCache.get(key);}
  function coloredRect(rect,old,next,skinOnly=false){const key=rect.join(',')+'/'+next.join('/')+'/'+(skinOnly?'skin':'cloth');
    return cache(key,async()=>{const [i,x,y,w,h]=rect,src=await image(C.atlases[i]),c=canvas(w,h),g=c.getContext('2d',{willReadFrequently:true});g.imageSmoothingEnabled=false;g.drawImage(src,x,y,w,h,0,0,w,h);return tint(c,old,next,skinOnly);});
  }
  function getBase(skin){return cache('base/'+skin,async()=>{const src=await image(C.base.url),c=canvas(src.width,src.height);c.getContext('2d').drawImage(src,0,0);return tint(c,C.base.colors,[skin,C.base.colors[1]],true);});}
  function defVariant(id){let a=items.get(id);return a?{item_id:id,color1:a.colors[0],color2:a.colors[1]}:null;}
  // Custom patterns use a 160×290 grid aligned to the calibrated stage.
  // A print is applied to source garment pixels before the item is moved.
  const DS=2,DW=W/DS,DH=H/DS,DESIGN_CELLS=DW*DH;
  const designBases=C.design_bases||{};
  const designTemplates=Object.keys(designBases).filter(id=>items.has(id));
  const designName=id=>designBases[id]?.name||items.get(id)?.name||'Baza';
  const designPrices={top:450,bottom:500,dress:750,jacket:650,shoes:500,bag:450,hat:450};
  const designPrice=id=>designTemplates.includes(id)?designPrices[items.get(id).slot]:null;
  function cleanPattern(raw){if(!Array.isArray(raw)||raw.length>DESIGN_CELLS)return null;let end=0;const out=[];for(const p of raw){if(!Array.isArray(p)||p.length!==3||!Number.isInteger(p[0])||!Number.isInteger(p[1])||p[0]<end||p[1]<1||p[0]+p[1]>DESIGN_CELLS||!hex(p[2]))return null;out.push([p[0],p[1],p[2].toLowerCase()]);end=p[0]+p[1];}return out;}
  function cleanDesign(raw,itemId){if(!raw||!designTemplates.includes(itemId)||typeof raw.name!=='string')return null;const name=raw.name.trim(),pattern=cleanPattern(raw.pattern);if(!name||name.length>60||!pattern)return null;return {name,pattern};}
  function encodePattern(map){const out=[];for(const [i,c] of [...map.entries()].sort((a,b)=>a[0]-b[0])){if(!Number.isInteger(i)||i<0||i>=DESIGN_CELLS||!hex(c))continue;const color=c.toLowerCase(),last=out.at(-1);if(last&&last[0]+last[1]===i&&last[2]===color)last[1]++;else out.push([i,1,color]);}return out;}
  function decodePattern(raw){const map=new Map();for(const [i,n,c] of cleanPattern(raw)||[])for(let k=i;k<i+n;k++)map.set(k,c);return map;}
  function patternRGB(raw){const map=new Map();for(const [i,n,c] of raw||[]){const rgb=parse(c);for(let k=i;k<i+n;k++)map.set(k,rgb);}return map;}
  function blankColoredRect(rect,c1,c2){
    c1=norm(c1,'#ffffff');c2=norm(c2,'#ffffff');const key='blank/'+rect.join(',')+'/'+c1+'/'+c2;
    return cache(key,async()=>{const [i,x,y,w,h]=rect,src=await image(C.atlases[i]),c=canvas(w,h),g=c.getContext('2d',{willReadFrequently:true});g.imageSmoothingEnabled=false;g.drawImage(src,x,y,w,h,0,0,w,h);
      const im=g.getImageData(0,0,w,h),d=im.data,colors=[parse(c1),parse(c2)];
      for(let k=0;k<d.length;k+=4){if(!d[k+3])continue;const shade=Math.max(d[k],d[k+1],d[k+2]);if(shade<42)continue;const z=d[k+2]-d[k]>=2?1:0;for(let j=0;j<3;j++)d[k+j]=Math.round(colors[z][j]*shade/255);}
      g.putImageData(im,0,0);return c;
    });
  }
  async function garmentPart(item,p,v,skin,pattern){
    const blankRect=!p.hand&&v.design?designBases[item.id]?.parts[p.key]:null;
    const src=blankRect?await blankColoredRect(blankRect,v.color1,v.color2):await coloredRect(p.rect,p.hand?C.base.colors:item.sourceColors,p.hand?[skin,C.base.colors[1]]:[v.color1,v.color2],p.hand);
    if(p.hand||!pattern?.size)return src;
    const original=blankRect?await blankColoredRect(blankRect,'#ffffff','#ffffff'):await coloredRect(p.rect,item.sourceColors,item.sourceColors),c=canvas(p.w,p.h),g=c.getContext('2d',{willReadFrequently:true});g.drawImage(src,0,0);
    const im=g.getImageData(0,0,p.w,p.h),d=im.data,o=original.getContext('2d').getImageData(0,0,p.w,p.h).data,m=p.m;
    for(let y=0;y<p.h;y++)for(let x=0;x<p.w;x++){const i=(y*p.w+x)*4;if(d[i+3]<8)continue;const max=Math.max(o[i],o[i+1],o[i+2]);if(max<41)continue; // keep dark pixel outlines
      const ax=Math.floor((m[0]*(x+.5)+m[2]*(y+.5)+m[4])/DS),ay=Math.floor((m[1]*(x+.5)+m[3]*(y+.5)+m[5])/DS);
      if(ax<0||ay<0||ax>=DW||ay>=DH)continue;const color=pattern.get(ay*DW+ax);if(!color)continue;
      const shade=.52+.48*max/255;for(let k=0;k<3;k++)d[i+k]=Math.round(color[k]*shade);
    }g.putImageData(im,0,0);return c;
  }
  async function designSurface(v){
    const a=items.get(v.item_id);if(!a||designPrice(a.id)==null)throw Error('Nieznana baza.');
    const d=cleanDesign(v.design,a.id),pattern=patternRGB(d?.pattern||[]),surface=canvas(W,H),g=surface.getContext('2d',{willReadFrequently:true}),parts=a.parts.filter(p=>!p.hand).sort((a,b)=>a.z-b.z);
    const layers=await Promise.all(parts.map(p=>garmentPart(a,p,{color1:norm(v.color1,'#ffffff'),color2:norm(v.color2,'#ffffff'),design:d||{name:designName(a.id),pattern:[]}},C.base.colors[0],pattern)));
    g.imageSmoothingEnabled=false;for(let i=0;i<parts.length;i++){const p=parts[i];g.save();g.globalAlpha=p.a;g.setTransform(...p.m);g.drawImage(layers[i],0,0,p.w,p.h);g.restore();}
    const rgba=g.getImageData(0,0,W,H).data,mask=new Set();let l=W,t=H,r=0,b=0;
    for(let y=0;y<H;y++)for(let x=0;x<W;x++){let k=(y*W+x)*4;if(rgba[k+3]>24){l=Math.min(l,x);r=Math.max(r,x+1);t=Math.min(t,y);b=Math.max(b,y+1);if(rgba[k+3]>96)mask.add(Math.floor(y/DS)*DW+Math.floor(x/DS));}}
    if(!mask.size)throw Error('Ta baza nie ma widocznej grafiki.');
    l=Math.max(0,Math.floor(l/DS)*DS-4);t=Math.max(0,Math.floor(t/DS)*DS-4);r=Math.min(W,Math.ceil(r/DS)*DS+4);b=Math.min(H,Math.ceil(b/DS)*DS+4);
    return {surface,bounds:{x:l,y:t,w:r-l,h:b-t},mask};
  }
  function normalizeOutfit(obj){const result={};for(const [slot,v] of Object.entries(obj||{})){const a=items.get(v?.item_id);if(a&&a.slot===slot)result[slot]={item_id:a.id,color1:norm(v.color1,a.colors[0]),color2:norm(v.color2,a.colors[1]),...(v.id?{id:v.id}:{}),...(cleanDesign(v.design,a.id)?{design:cleanDesign(v.design,a.id)}:{})};}
    if(result.dress){delete result.top;delete result.bottom;}return result;
  }
  // Per-look offsets, in the stage's own 320×580 pixel coordinate system.
  // Never mutate the calibrated atlas or the catalogue data.
  const OFFSET_LIMIT=150;
  function cleanOffsets(raw,outfit){
    const result={};for(const [slot,values] of Object.entries(raw||{})){
      if(!outfit?.[slot]||slot==='background'||!values||typeof values!=='object')continue;
      const parts={};for(const key of (slot==='shoes'?['group','left','right']:['group'])){
        const pair=values[key];if(!Array.isArray(pair)||pair.length!==2)continue;
        const x=Number(pair[0]),y=Number(pair[1]);if(!Number.isFinite(x)||!Number.isFinite(y))continue;
        const xy=[clamp(Math.round(x),-OFFSET_LIMIT,OFFSET_LIMIT),clamp(Math.round(y),-OFFSET_LIMIT,OFFSET_LIMIT)];if(xy[0]||xy[1])parts[key]=xy;
      }if(Object.keys(parts).length)result[slot]=parts;
    }return result;
  }
  function offsetFor(offsets,slot,key){
    const o=offsets?.[slot]||{},group=o.group||[0,0],part=slot==='shoes'&&(key==='left'||key==='right')?(o[key]||[0,0]):[0,0];
    return [group[0]+part[0],group[1]+part[1]];
  }
  function drawBase(cx,b,outfit,offsets){
    const [bx,by,bw,bh]=C.base.dst,outer=items.get((outfit.jacket||outfit.dress||outfit.top)?.item_id),lower=items.get((outfit.dress||outfit.bottom)?.item_id),shoe=items.get(outfit.shoes?.item_id);
    function region(x1,y1,x2,y2){let x=Math.max(bx,x1),y=Math.max(by,y1),r=Math.min(bx+bw,x2),bb=Math.min(by+bh,y2);if(r>x&&bb>y)cx.drawImage(b,x-bx,y-by,r-x,bb-y,x+OX,y,r-x,bb-y);}
    if(outer?.flags.hideArms){region(0,0,300,188);region(82,188,140,302);region(71,302,151,382);}else region(0,0,300,382);
    if(!lower?.flags.hideLegs){region(0,382,300,shoe?510:580);
      if(shoe){for(const [i,p] of shoe.parts.filter(p=>!p.hand).slice(0,2).entries()){const until=clamp(Math.round(p.top+offsetFor(offsets,'shoes',p.key)[1]+5),510,540),x0=i?110:38,x1=i?181:110;if(until>510)cx.drawImage(b,x0-bx,507-by,x1-x0,2,x0+OX,510,x1-x0,until-510);}}
    }else if(!shoe)region(0,510,300,580);
  }
  async function render(target,raw,skin,opts={}){
    const epoch=(tokens.get(target)||0)+1;tokens.set(target,epoch);skin=norm(skin,C.base.colors[0]);const outfit=normalizeOutfit(raw),offsets=cleanOffsets(opts.offsets,outfit),bg=items.get(outfit.background?.item_id||'bg-lavender');
    const patterns=new Map(Object.values(outfit).filter(v=>v.design).map(v=>[v.item_id,patternRGB(v.design.pattern)]));
    const outer=outfit.jacket||outfit.dress||outfit.top,outerItem=items.get(outer?.item_id);const all=[{base:true,z:20}];
    for(const [slot,v] of Object.entries(outfit)){const item=items.get(v.item_id);if(!item||slot==='background')continue;for(const p of item.parts){if(p.hand&&(!item.flags.hands||outer?.item_id!==item.id))continue;all.push({item,v,p,z:p.z});}}
    all.sort((a,b)=>a.z-b.z);
    const [base,background,rendered]=await Promise.all([getBase(skin),opts.transparent?null:image(bg.background),Promise.all(all.map(async l=>{if(l.base)return null;return garmentPart(l.item,l.p,l.v,skin,patterns.get(l.v.item_id));}))]);
    if(tokens.get(target)!==epoch)return;
    target.width=W;target.height=H;const g=target.getContext('2d');g.imageSmoothingEnabled=false;g.clearRect(0,0,W,H);if(background)g.drawImage(background,0,0,W,H);
    for(let i=0;i<all.length;i++){const l=all[i];if(l.base){drawBase(g,base,outfit,offsets);continue;}const {item,p}=l;g.save();g.globalAlpha=p.a;
      if(outfit.jacket&&item.id!==outfit.jacket.item_id&&outerItem?.flags.hideSleeves&&(item.slot==='top'||item.slot==='dress')){g.beginPath();g.rect(OX+70,176,81,140);if(item.slot==='dress')g.rect(0,316,W,H-316);g.clip();}
      const [dx,dy]=offsetFor(offsets,item.slot,p.key);const m=p.m.slice();m[4]+=dx;m[5]+=dy;g.setTransform(...m);g.drawImage(rendered[i],0,0,p.w,p.h);g.restore();
    }
  }
  async function thumbnail(target,v){const a=items.get(v.item_id);if(!a)return;const epoch=(tokens.get(target)||0)+1;tokens.set(target,epoch);let src;
    if(a.slot==='background')src=await image(a.background);
    else if(cleanDesign(v.design,a.id)){const {surface,bounds:b}=await designSurface(v);src=canvas(b.w,b.h);src.getContext('2d').drawImage(surface,b.x,b.y,b.w,b.h,0,0,b.w,b.h);}
    else src=await coloredRect(a.thumb,a.sourceColors,[norm(v.color1,a.colors[0]),norm(v.color2,a.colors[1])]);
    if(tokens.get(target)!==epoch)return;target.width=120;target.height=120;const g=target.getContext('2d');g.clearRect(0,0,120,120);g.imageSmoothingEnabled=false;const s=Math.min(110/src.width,110/src.height);const w=Math.round(src.width*s),h=Math.round(src.height*s);g.drawImage(src,Math.round((120-w)/2),Math.round((120-h)/2),w,h);
  }
  window.GirlsDollzRender={catalog:C,items,render,thumbnail,defVariant,normalizeOutfit,cleanOffsets,offsetFor,OFFSET_LIMIT,designTemplates,designName,designPrice,cleanPattern,cleanDesign,encodePattern,decodePattern,designSurface,designGrid:{w:DW,h:DH,step:DS}};
})();
