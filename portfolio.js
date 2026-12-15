/* Kani OS · two-way folder navigation and the project viewer */
(()=>{
const $=(el,s)=>el.querySelector(s);
const cats={red:[4,37,'小红书','UX · 购物体验','2026.03 – 2026.05'],bili:[38,55,'bilibili','H5 · 视觉概念','2026.06 – 2026.07'],zeekr:[56,70,'极氪 007GT','车载交互 · HMI','2026.11.27 – 2026.12.11'],other:[71,83,'其他项目','UI · 动效 · 平面','']};
const sub=[['全部',71,83],['愈岛 APP',71,77],['书籍设计',78,80],['MG 动画'],['平面设计',83,83]];
const clips=[['spark','讯飞星火 · 大广赛','00:30'],['motion-study','POP MART · 动态图形','00:15'],['battery','双鹿电池','00:23'],['pixel','像素画','00:04'],['papercut','剪纸','00:06'],['elastic','弹性动画','00:03']];
const proto='https://embed.figma.com/proto/udG8G99xGAE7KTCV85KUXG/JD%E7%AC%94%E8%AF%95?node-id=160-853&page-id=0%3A1&scaling=contain&content-scaling=fixed&embed-host=share&footer=false';
const reduced=matchMedia('(prefers-reduced-motion:reduce)');
const pages=window.KANI_PAGES,screens=window.KANI_SCREENS,ids=Object.keys(cats);
const pad=n=>('0'+n).slice(-2),button=(cmd,text,cls='',title='')=>'<button type="button" data-act="'+cmd+'" class="classic '+cls+'" '+(title?'title="'+title+'" aria-label="'+title+'"':'')+'>'+text+'</button>';
const range=(a,b)=>Object.keys(pages).map(Number).filter(n=>n>=a&&n<=b);
const last={};
function motion(el,frames,opts){if(!reduced.matches)return el.animate(frames,opts)}
function fly(box,trigger){
 if(!trigger)return;
 const a=trigger.getBoundingClientRect(),b=box.getBoundingClientRect();
 if(!b.width||!a.width)return;
 motion(box,[{transformOrigin:'0 0',transform:'translate('+(a.x-b.x)+'px,'+(a.y-b.y)+'px) scale('+a.width/b.width+','+a.height/b.height+')',opacity:.55},{transformOrigin:'0 0',transform:'none',opacity:1}],{duration:500,easing:'cubic-bezier(.2,.88,.2,1)'})
}
function computer(el){
 el.innerHTML='<div class="explorer"><div class="path">'+pixel('computer')+'我的电脑 <b>›</b> 作品集</div><div class="devices">'+ids.map(k=>{
 const [a,b,,desc]=cats[k];return '<button class="device" data-open="'+k+'">'+pixel(k)+'<span>'+window.kaniConfig[k][0]+'<small>'+desc+' / '+range(a,b).length+' 页'+(k==='other'?' · '+clips.length+' 个视频':'')+'</small></span></button>'
 }).join('')+'</div><div class="path foot">4 个文件夹 <span>'+Object.keys(pages).length+' 个作品页 · '+clips.length+' 个视频</span></div></div>';
 el.onclick=e=>{const t=e.target.closest('[data-open]');if(t)window.kaniOpen(t.dataset.open)}
}
function drive(el){
 // Preserve the original Figma player and all of its triggers. No player simulation.
 el.innerHTML='<div class="explorer cockpit"><nav class="path drivebar" aria-label="车机展示方式">'+button('fig','交互原型','active')+button('recording','演示录屏')+'<a class="external" target="_blank" rel="noopener noreferrer" href="https://www.figma.com/proto/udG8G99xGAE7KTCV85KUXG/JD%E7%AC%94%E8%AF%95?node-id=160-853&amp;p=f&amp;viewport=-688%2C431%2C0.14&amp;t=p80RnOYP5RDywdJb-1&amp;scaling=contain&amp;content-scaling=fixed&amp;page-id=0%3A1">打开 Figma ↗</a></nav><div class="drive-stage"><div class="drive-loading"><img alt="" src="assets/007GT-first.jpg"><div class="drive-note"><span role="status">正在连接 Figma…</span>'+button('reveal','显示原型')+button('recording','先看录屏','primary')+'</div></div></div><video class="recording" hidden playsinline controls preload="none" aria-label="极氪 007GT 原始操作录屏"></video></div>';
 const win=el.closest('.win'),stage=$(el,'.drive-stage'),loading=$(stage,'.drive-loading'),video=$(el,'.recording'),controls=el.querySelectorAll('.drivebar button');
 let frame,check,limit;
 function reveal(){
  clearInterval(check);clearTimeout(limit);loading.hidden=true
 }
 function connect(){
  if(frame||!navigator.onLine)return;
  frame=document.createElement('iframe');
  frame.title='极氪 007GT 原版 Figma 交互原型';frame.className='fig';
  frame.allow='fullscreen';frame.allowFullscreen=true;
  // Figma can fire load for a redirect before its player loads. Keep a dismissible
  // preview until the player's child frame appears, with a bounded fallback.
  loading.hidden=false;
  frame.addEventListener('load',()=>{
   if(loading.hidden)return;
   clearInterval(check);
   check=setInterval(()=>{
    try{if(frame.contentWindow?.length)reveal()}catch{reveal()}
   },150);
   clearTimeout(limit);limit=setTimeout(reveal,10000)
  });
  limit=setTimeout(reveal,16000);
  frame.src=proto;stage.prepend(frame)
 }
 function select(recording){
  stage.hidden=recording;video.hidden=!recording;
  controls.forEach(b=>{const on=(b.dataset.act==='recording')===recording;b.classList.toggle('active',on);b.setAttribute('aria-pressed',String(on))});
  if(recording){
   if(!video.hasAttribute('src')){video.poster='assets/007GT-poster.jpg';video.src='assets/007GT-demo.mp4'}
   video.play().catch(()=>{});return
  }
  video.pause();connect()
 }
 function show(){select(!navigator.onLine)}
 function reconnect(){if(!stage.hidden)connect()}
 show();
 el.onclick=e=>{const btn=e.target.closest('[data-act]');if(!btn)return;
  if(btn.dataset.act==='reveal'||(btn.dataset.act==='fig'&&!stage.hidden)){reveal();return}
  if(btn.dataset.act==='fig'&&!navigator.onLine&&!frame){window.kaniToast('网络恢复后可打开交互原型');return}
  select(btn.dataset.act==='recording')};
 const pause=()=>{if(document.hidden||win.inert||win.hidden||!win.classList.contains('front'))video.pause()};
 const observer=new MutationObserver(pause);observer.observe(win,{attributes:true,attributeFilter:['class','hidden','inert']});
 win.addEventListener('driveopen',show);
 window.addEventListener('online',reconnect);
 document.addEventListener('visibilitychange',pause);
 return ()=>{
  reveal();observer.disconnect();win.removeEventListener('driveopen',show);window.removeEventListener('online',reconnect);
  document.removeEventListener('visibilitychange',pause);video.pause();frame?.remove()
 }
}
function trailer(index){
 const [id,title,time]=clips[index];
 return '<button class="file clip" data-act="movie" data-id="'+index+'" aria-label="播放 '+title+'"><span class="sheet"><video muted playsinline loop preload="none" disablepictureinpicture aria-hidden="true" poster="assets/mg/'+id+'.jpg" data-src="assets/mg/'+id+'.mp4"></video><span class="play" aria-hidden="true">▶</span><em>'+time+'</em></span><span>'+title+'</span></button>'
}
// Thumbnails never own audio. Only decode videos while the folder is in front and in view.
function mgMedia(win,list){
 const inView=new Set();
 let player=null,resume=false;
 const available=()=>!document.hidden&&!win.hidden&&win.classList.contains('front')&&win.isConnected;
 const play=v=>{if(v.paused)v.play().catch(()=>{})};
 function sync(){
  const ready=available();
  for(const v of inView){
   if(!ready||list.hidden){v.pause();continue}
   v.muted=true;
   if(!v.hasAttribute('src'))v.src=v.dataset.src;
   play(v)
  }
  if(!player)return;
  if(!ready)player.pause();
  else if(resume)play(player)
 }
 const io=new IntersectionObserver(entries=>{
  for(const {target:v,isIntersecting} of entries){
   if(isIntersecting&&list.contains(v))inView.add(v);
   else{inView.delete(v);v.pause()}
  }
  sync()
 });
 const changes=new MutationObserver(sync);
 changes.observe(win,{attributes:true,attributeFilter:['class','hidden']});
 document.addEventListener('visibilitychange',sync);
 function release(v){v.pause();v.removeAttribute('src');v.load()}
 function reset(){
  io.disconnect();inView.clear();list.querySelectorAll('.clip video').forEach(release)
 }
 function stop(){
  if(!player)return;
  player.onpause=player.onplay=null;release(player);player=null;resume=false
 }
 return {
  sync,reset,stop,
  observe(){list.querySelectorAll('.clip video').forEach(v=>{v.defaultMuted=v.muted=true;io.observe(v)})},
  open(v){
   player=v;resume=true;v.muted=false;
   v.onplay=()=>{if(!available()){v.pause();return}resume=true};
   // The window manager pauses media just before starting its minimize animation.
   v.onpause=()=>{
    const closing=win.getAnimations().some(a=>a.effect.getKeyframes().at(-1)?.opacity==='0.1');
    if(available()&&!closing)resume=false
   };
   sync()
  },
  dispose(){changes.disconnect();document.removeEventListener('visibilitychange',sync);stop();reset()}
 }
}
function photo(n,number){
 return '<button class="file" data-act="read" data-id="'+n+'"><span class="sheet"><img loading="lazy" src="assets/thumbs/'+n+'.webp" alt=""></span><span><em>'+pad(number)+'</em> '+pages[n].title+'</span></button>'
}
function bend(view,node,img,edge,strength){
 // Render only the curved edge while it traverses the viewport. Keep body copy at native resolution.
 const box={width:node.clientWidth,height:node.clientHeight};
 const w=box.width,h=box.height,curve=Math.min(32,w*.036)*strength;
 let cv=node.querySelector('canvas');
 if(w<1||h<1||!img.naturalWidth||Math.abs(curve)<.65){if(cv)cv.hidden=true;img.style.clipPath='';return}
 if(!cv){cv=document.createElement('canvas');node.append(cv)}
 const s=Math.min(window.devicePixelRatio,1.7),d=Math.ceil(Math.min(68,h*.22));
 const y=edge?Math.max(0,h-d):0;
 cv.hidden=false;cv.style.top=(y-36)+'px';cv.style.height=(d+72)+'px';
 const cw=Math.round(w*s),ch=Math.round((d+72)*s);
 if(cv.width!==cw||cv.height!==ch){cv.width=cw;cv.height=ch}
 const c=cv.getContext('2d');c.clearRect(0,0,cw,ch);
 
 for(let x=0;x<cw;x+=4){
 const v=(x/cw-.5)*2,off=curve*(1-v*v);
  const start=edge?36:36-off,end=edge?36+off:36;
 c.drawImage(img,x/cw*img.naturalWidth,Math.max(0,y*img.naturalHeight/h),4*img.naturalWidth/cw+1,d*img.naturalHeight/h,x,Math.floor(start*s),4.5,Math.ceil((d+end-start)*s)+1);
 }
 img.style.clipPath=edge?'inset(0 0 '+(d-1)+'px)':'inset('+(d-1)+'px 0 0)';
}
window.portfolio=function(k,el,close){
 if(k==='computer')return computer(el);if(k==='drive')return drive(el);
 const [a,b,short,desc,date]=cats[k],arr=screens[k]||[],others=k==='other';
 let view='list',category=0,seq=range(a,b),pos=0,scroll=0,mode='pages',cleanup,trigger,zoom=1;
 const win=el.closest('.win'),active=()=>win.classList.contains('front')&&!win.hidden;
 el.innerHTML='<div class="explorer"><div class="listview"></div><div class="preview" hidden></div></div>';
 const list=$(el,'.listview'),preview=$(el,'.preview');
 const media=others?mgMedia(win,list):null;
 const files=range(a,b),number=n=>files.indexOf(n)+1;
 const demo=()=>k==='zeekr'?button('drive','▶ 体验车机','primary'):button('screens','界面预览 · '+arr.length,mode==='screens'?'active':'');
 function show(){
  const [label,first,end]=others?sub[category]:['',a,b];
  media?.reset();
  seq=first?range(first,end):[];
  const resume=last[k]&&seq.includes(last[k])&&last[k]!==first;
  const showClip=others&&(category===3||!category);
  const films=showClip?clips.map((_,i)=>trailer(i)).join(''):'';
  const fileCount=mode==='screens'?arr.length+' 个独立界面':[seq.length&&seq.length+' 个作品页',showClip&&clips.length+' 个视频'].filter(Boolean).join(' · ');
  list.innerHTML='<div class="path">'+button('pc','‹ 我的电脑')+'<span>'+pixel(k)+short+'</span><small>'+date+'</small></div>'+
   '<div class="actions">'+(seq.length?button('start',resume?'继续浏览 · '+pad(number(last[k])):'▶ 沉浸浏览','primary')+
   button('pages','作品页 · '+seq.length,mode==='pages'?'active':'')+(!others||category<2?demo():'')+(others?button('mg','MG 动画 · '+clips.length):''):button('beginFilm','▶ 查看原片','primary')+'<small>静音自动播放 · 点开可听原声</small>')+'</div>'+
   (others?'<div class="subnav">'+sub.map(([n],i)=>'<button class="'+(i===category?'active':'')+'" data-act="'+(i===3&&category===3?'mg':'category')+'" data-id="'+i+'">'+n+'</button>').join('')+'</div>':'')+
   '<div class="filearea" tabindex="0"><div class="filegrid '+(mode==='screens'?'screens':'')+'">'+(mode==='screens'?arr.map((s,i)=>'<button class="file" data-act="phone" data-id="'+i+'"><span class="sheet"><img loading="lazy" src="'+s.src+'" alt=""></span><span><em>'+pad(i+1)+'</em> '+s.title+'</span></button>').join(''):films+seq.map(n=>photo(n,number(n))).join(''))+'</div></div>'+
   '<div class="path foot">'+fileCount+'<span>'+desc+'</span></div>';
  media?.observe();
  list.querySelectorAll('.file').forEach((f,i)=>motion(f,[{opacity:0,transform:'translateY(16px)'},{opacity:1,transform:'none'}],{duration:330,delay:Math.min(i,10)*29,easing:'cubic-bezier(.2,.8,.2,1)',fill:'backwards'}))
 }
 function clear(){cleanup?.();cleanup=null}
 function back(){
  clear();view='list';preview.hidden=true;preview.innerHTML='';list.hidden=false;
  const start=$(list,'[data-act=start]');
  if(start&&last[k]&&seq.includes(last[k]))start.textContent=last[k]===seq[0]?'▶ 沉浸浏览':'继续浏览 · '+pad(number(last[k]));
  $(list,'.filearea').scrollTop=scroll;const button=list.querySelector('[data-act=read][data-id="'+last[k]+'"]');
  media?.sync();
  const f=mode==='screens'||trigger?.dataset.act==='movie'?trigger:button||trigger;
  if(f&&f.classList.contains('file')){f.focus({preventScroll:true});f.scrollIntoView({block:'nearest'});motion(f,[{transform:'scale(.91)'},{transform:'scale(1)'}],{duration:280})}
 }
 function enter(name,source,tools='',count=seq.length){
  clear();view=name;trigger=source;scroll=$(list,'.filearea').scrollTop;
  preview.hidden=false;
  preview.innerHTML='<div class="path viewerbar">'+button('back','‹ 文件夹')+'<strong></strong><div class="viewtools">'+tools+'</div>'+button('prev','‹','','上一页')+'<span class="num"></span>'+button('next','›','','下一页')+'</div><div class="track"><i></i></div><div class="stage"></div>';
  fly(preview,source);list.hidden=true;media?.sync();zoom=1;return $(preview,'.stage')
 }
 function update(title,num,len,wrap=false){
  $(preview,'strong').textContent=title;$(preview,'.num').textContent=pad(num+1)+' / '+pad(len);$(preview,'.track i').style.width=(num+1)*100/len+'%';
  $(preview,'[data-act=prev]').disabled=!wrap&&num===0;$(preview,'[data-act=next]').disabled=!wrap&&num===len-1
 }
 let jump,scale;
 function reader(n,t){
  pos=seq.indexOf(n);
  const stage=enter('read',t,(k==='zeekr'?button('drive','体验车机','primary'):'')+button('zoomout','−','','缩小')+button('reset','100%','','适应宽度')+button('zoomin','+','','放大'));
  stage.innerHTML='<div class="scrollbook" tabindex="0"><div class="papers">'+seq.map((p,i)=>'<article class="leaf" data-p="'+p+'"><div class="paper" style="aspect-ratio:'+pages[p].w+'/'+pages[p].h+';background-image:url(assets/thumbs/'+p+'.webp)"><img alt="'+pages[p].title+'" draggable="false" decoding="async" data-src="assets/pages/'+p+'.webp"></div>'+
   (k==='zeekr'&&[56,66,68].includes(p)?button('drive','▶ 亲自体验车机','primary demo'):p===36||p===55||p===74?button('phones','查看独立界面','demo'):'')+'</article>').join('')+
   '<div class="endbar">'+button('back','返回文件夹')+button('again','回到开头')+button('continue','下一个项目 ›','primary')+'</div></div></div>';
  const sc=$(stage,'.scrollbook'),container=$(stage,'.papers'),leaves=Array.from(container.querySelectorAll('.leaf'));
  let anim,prevY=0,energy=0,seen=new Set(),bent=new Set(),stop=false;
  function preload(i){
   const img=leaves[i]?.querySelector('img');if(img&&!img.src)img.src=img.dataset.src
  }
  const io=new IntersectionObserver((entries)=>{
   for(const e of entries){
    const i=leaves.indexOf(e.target);
    if(e.isIntersecting){
     preload(i);preload(i+1);preload(i-1);
     if(!seen.has(i)){
      seen.add(i);const cover=i===pos;
      motion(e.target.firstChild,[{opacity:0,transform:'translateY('+(cover?28:40)+'px) scale(.984)'},{opacity:1,transform:'none'}],{duration:cover?1100:850,delay:cover?120:0,easing:cover?'cubic-bezier(.16,1,.3,1)':'cubic-bezier(.13,.94,.24,1.08)',fill:'backwards'})
     }
    }else if(Math.abs(i-pos)>4){const im=e.target.querySelector('img');im.removeAttribute('src')}
   }
  },{root:sc,rootMargin:'30px 0px'});
  leaves.forEach(l=>io.observe(l));
  function stat(i){pos=i;last[k]=seq[pos];update(pages[seq[pos]].title,pos,seq.length);preload(pos);preload(pos+1);preload(pos-1)}
  const cleanBend=()=>{bent.forEach(p=>{p.querySelector('img').style.clipPath='';p.querySelector('canvas')?.remove()});bent.clear()};
  function frame(){
   anim=0;if(stop)return;
   const y=sc.scrollTop,h=sc.clientHeight;let i=pos;
   while(i<leaves.length-1&&leaves[i+1].offsetTop<y+Math.min(h*.42,sc.clientWidth*.23))i++;
   while(i>0&&leaves[i].offsetTop>y+Math.min(h*.42,sc.clientWidth*.23))i--;
   if(y+h>=sc.scrollHeight-12)i=leaves.length-1;
   if(i!==pos)stat(i);
   if(!reduced.matches&&zoom===1){
    energy=Math.min(1,Math.max(-1,(y-prevY)*.019+energy*.73));prevY=y;
    if(Math.abs(energy)>.035){
     const visible=new Set();
     for(let j=Math.max(i-2,0);j<=Math.min(i+2,leaves.length-1);j++){
      let node=leaves[j],p=node.firstChild,top=node.offsetTop-y,bot=top+p.offsetHeight;
      const atTop=top>-65&&top<h*.76,atEnd=bot>h*.18&&bot<h+60;
      if(atTop||atEnd){
       const edge=atEnd&&(!atTop||energy>0);
       bend(sc,p,p.firstChild,edge,energy);visible.add(p);
      }
     }
     bent.forEach(p=>{if(!visible.has(p)){p.firstChild.style.clipPath='';const cv=p.querySelector('canvas');if(cv)cv.hidden=true}});bent=visible;
     anim=requestAnimationFrame(frame)
    }else cleanBend()
   }
  }
  function check(){if(!anim)anim=requestAnimationFrame(frame)}
  sc.onscroll=check;
  
  jump=(i,instant=false)=>{
   if(i<0||i>=seq.length)return;
   stat(i);let y=leaves[i].offsetTop;
   sc.scrollTo({top:y,left:(sc.scrollWidth-sc.clientWidth)/2,behavior:instant||reduced.matches?'instant':'smooth'});if(instant)prevY=sc.scrollTop
  };
  scale=(to,x=.5,y=.38)=>{
   const oldH=sc.scrollHeight,oldW=sc.scrollWidth,rx=(sc.scrollLeft+sc.clientWidth*x)/oldW,ry=(sc.scrollTop+sc.clientHeight*y)/oldH;
   zoom=Math.min(4,Math.max(1,to));container.style.width=(zoom*100)+'%';container.style.maxWidth=zoom===1?'':'none';
   sc.scrollLeft=rx*sc.scrollWidth-sc.clientWidth*x;sc.scrollTop=ry*sc.scrollHeight-sc.clientHeight*y;
   $(preview,'[data-act=reset]').textContent=Math.round(zoom*100)+'%';sc.classList.toggle('zoom',zoom>1);cleanBend()
  };
  let pointer=null,suppress=false;
  sc.onpointerdown=e=>{if(e.target.closest('button')||e.pointerType==='touch'||zoom<=1)return;pointer=[e.clientX,e.clientY,sc.scrollLeft,sc.scrollTop];suppress=false;sc.setPointerCapture(e.pointerId)};
  sc.onpointermove=e=>{if(!pointer)return;const [x,y,l,t]=pointer;suppress=suppress||Math.hypot(e.clientX-x,e.clientY-y)>3;sc.scrollLeft=l+x-e.clientX;sc.scrollTop=t+y-e.clientY};
  sc.onlostpointercapture=()=>{pointer=null};
  sc.onclick=e=>{if(e.target.closest('button'))return;if(suppress){suppress=false;return}const rect=sc.getBoundingClientRect();scale(zoom>1?1:2,(e.clientX-rect.x)/rect.width,(e.clientY-rect.y)/rect.height)};
  sc.addEventListener('wheel',e=>{if(e.ctrlKey){e.preventDefault();scale(zoom+(e.deltaY>0?-.25:.25))}},{passive:false});
  let distance=0,startZoom=1;
  const gap=e=>Math.hypot(e.touches[0].clientX-e.touches[1].clientX,e.touches[0].clientY-e.touches[1].clientY);
  sc.addEventListener('touchstart',e=>{if(e.touches.length===2){distance=gap(e);startZoom=zoom}},{passive:true});
  sc.addEventListener('touchmove',e=>{if(e.touches.length===2&&distance){e.preventDefault();scale(Math.round(startZoom*gap(e)/distance*10)/10)}},{passive:false});
  jump(pos,true);sc.focus({preventScroll:true});
  cleanup=()=>{stop=true;io.disconnect();cancelAnimationFrame(anim);cleanBend()}
 }
 function movie(i,t){
  const stage=enter('movie',t);stage.classList.add('theater');
  jump=j=>{
   media.stop();
   pos=(j+clips.length)%clips.length;
   const [id,title]=clips[pos];update(title,pos,clips.length,true);
   trigger=list.querySelector('[data-act=movie][data-id="'+pos+'"]');
   stage.innerHTML='<video controls playsinline loop preload="metadata" aria-label="'+title+'" poster="assets/mg/'+id+'.jpg" src="assets/mg/'+id+'.mp4"></video>';
   const v=stage.firstChild;media.open(v);
   motion(v,[{transform:'scale(.94)',opacity:0},{transform:'none',opacity:1}],{duration:430})
  };
  jump(i||0);cleanup=media.stop
 }
 function phone(i,t){
  const stage=enter('phone',t,button('flat','原图'));stage.classList.add('studio');
  stage.innerHTML='<div class="scene3d"><div class="phone3d"><div class="phoneimg" tabindex="0"></div></div></div><div class="phoneinfo"><div class="phonecount"></div><h2></h2><p>左右拖动旋转 · 点按放大</p><div class="dial"></div></div>';
  const pc=$(stage,'.phone3d'),img=$(stage,'.phoneimg'),dial=$(stage,'.dial');
  let tx=0,ty=0,drag,flat=false,click=true;
  function tilt(x,y){tx=Math.max(-52,Math.min(52,x));ty=Math.max(-24,Math.min(24,y));pc.style.transform='rotateX('+ty+'deg) rotateY('+tx+'deg)'}
  dial.innerHTML=arr.map((s,i)=>'<button data-act="pick" data-id="'+i+'" aria-label="'+s.title+'"><img draggable="false" src="'+s.src+'" alt=""></button>').join('');
  jump=j=>{
   pos=(j+arr.length)%arr.length;let info=arr[pos];update(info.title,pos,arr.length,true);
   img.innerHTML='<img src="'+info.src+'" draggable="false" alt="'+info.title+'">';img.scrollTop=0;
   $(stage,'.phonecount').textContent=(k==='other'?'愈岛':short)+'  /  '+pad(pos+1);
   $(stage,'h2').textContent=info.title;
   $(stage,'p').textContent='左右拖动旋转 · 点按放大'+(info.h/info.w>2.22?' · 上下滚动':'');
   Array.from(dial.children).forEach((d,n)=>d.classList.toggle('chosen',n===pos));dial.children[pos].scrollIntoView({block:'nearest',inline:'nearest'});
   tilt(0,0);motion(pc,[{transform:'translateY(40px) rotateY(-24deg) scale(.9)',opacity:0},{transform:'none',opacity:1}],{duration:710,easing:'cubic-bezier(.16,1,.3,1.15)'});
  };
  scale=()=>{flat=!flat;stage.classList.toggle('flat',flat);$(preview,'[data-act=flat]').textContent=flat?'立体':'原图';tilt(0,0);img.scrollTop=0};
  pc.onpointerdown=e=>{click=true;if(flat)return;drag=[e.clientX,e.clientY];pc.classList.add('rotating');pc.setPointerCapture(e.pointerId)};
  pc.onpointermove=e=>{if(flat)return;if(drag){let x=e.clientX-drag[0],y=e.clientY-drag[1];if(Math.hypot(x,y)>4)click=false;tilt(x*.37,-y*.17)}
   else if(e.pointerType==='mouse'&&!reduced.matches){const rect=pc.getBoundingClientRect();tilt(((e.clientX-rect.x)/rect.width-.5)*16,(.5-(e.clientY-rect.y)/rect.height)*12)}};
  pc.onlostpointercapture=()=>{drag=null;pc.classList.remove('rotating');tilt(0,0)};
  pc.onpointerleave=()=>{if(!drag)tilt(0,0)};
  pc.onclick=()=>{if(click)scale()};jump(i)
 }
 const events={
  pc:()=>window.kaniOpen('computer'),drive:()=>window.kaniOpen('drive'),pages:()=>{mode='pages';show()},
  category:i=>{category=i;mode='pages';show()},mg:()=>{if(view!=='list')back();category=3;mode='pages';show()},
  screens:()=>{mode='screens';show()},phones:()=>{back();mode='screens';show()},
  start:(_,t)=>reader(seq.includes(last[k])?last[k]:seq[0],t),read:reader,movie,beginFilm:(_,t)=>movie(0,t),phone,back,again:()=>jump(0),next:()=>jump(pos+1),prev:()=>jump(pos-1),pick:i=>jump(i),
  continue:()=>{close();window.kaniOpen(ids[(ids.indexOf(k)+1)%ids.length])},
  zoomin:()=>scale(zoom+.5),zoomout:()=>scale(zoom-.5),reset:()=>scale(1),flat:()=>scale()
 };
 el.onclick=e=>{const node=e.target.closest('[data-act]');if(!node)return;window.kaniBeep('tap');events[node.dataset.act]?.(+node.dataset.id,node)};
 function keys(e){
  if(!active()||view==='list'||e.defaultPrevented||e.target.matches('video,input,textarea'))return;
  if(e.key==='Escape'){e.preventDefault();back()}
  if(['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();jump(pos+(e.key==='ArrowLeft'?-1:1))}
  if(view==='read'&&['+','=','-','0'].includes(e.key)){e.preventDefault();scale(e.key==='0'?1:zoom+(e.key==='-'?-.5:.5))}
 }
 window.addEventListener('keydown',keys,true);show();
 return ()=>{clear();media?.dispose();window.removeEventListener('keydown',keys,true)}
}
})();
