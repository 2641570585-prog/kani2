(()=>{
'use strict';
const $=s=>document.querySelector(s), iconbox=$('#icons'),desk=$('#desktop'),menu=$('#menus'),tasks=$('#tasks'),windows=$('#windows'),start=$('#start'),sound=$('#sound'),clock=$('#clock');
const compact=matchMedia('(max-width:700px),(max-height:460px)'),reduce=matchMedia('(prefers-reduced-motion: reduce)');
const config={
 computer:['我的电脑',740,485,'#b2deff'],resume:['About me',820,542],paint:['画图',840,610,'#ffe29a'],contact:['联系我',638,423],
 red:['小红书-市集宠粉清单体验优化',1000,725,'#ffb8c5','小红书-市集宠粉<br>清单体验优化'],
 bili:['bilibili2026年度报告概念设计',1000,725,'#a9dbff','bilibili2026年度<br>报告概念设计'],
 zeekr:['极氪007GT音乐播放体验优化',1000,725,'#ffd9a2','极氪007GT音乐<br>播放体验优化'],
 bin:['回收站 · 最近关闭',510,383],other:['其他项目',1000,725,'#d3c5fd'],drive:['极氪007GT · 体验车机',1210,865,'#ffd9a2']
};
const historyList=[];
const shortcuts=[['computer','My Computer'],['red'],['bili'],['zeekr'],['other'],['bin','Recycle Bin'],['resume','About me'],['mg','MG Animation'],['paint','Paint'],['contact','eMail']];
window.kaniConfig=config;
const api=new Map();let active=null,level=4,timer,audio;
function load(k){try{return localStorage.getItem('kani95.'+k)}catch{}}
function save(k,v){try{localStorage.setItem('kani95.'+k,v)}catch{}}
function toast(v){$('#toast').textContent=v;$('#toast').classList.add('show');clearTimeout(timer);timer=setTimeout(()=>$('#toast').classList.remove('show'),1700)}
let muted=load('uiSoundV2')==='no';
function beep(type){
 if(muted||!window.AudioContext)return;
 try{audio??=new AudioContext();if(audio.state==='suspended')audio.resume().catch(()=>{})}catch{return}
 const notes={open:[554,832],close:[740,554],tap:[660],ok:[660,880]};
 (notes[type]||notes.tap).forEach((freq,i)=>{const o=audio.createOscillator(),g=audio.createGain(),t=audio.currentTime+i*.064;o.type='triangle';o.frequency.value=freq;g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(.09,t+.009);g.gain.exponentialRampToValueAtTime(.0001,t+.17);o.connect(g).connect(audio.destination);o.start(t);o.stop(t+.2)})
}
window.kaniBeep=beep;window.kaniToast=toast;
function speaker(){sound.innerHTML=pixel('sound');sound.title=muted?'开启音效':'关闭音效';sound.setAttribute('aria-label',sound.title)}
sound.onclick=()=>{muted=!muted;speaker();save('uiSoundV2',muted?'no':'yes');beep('ok');toast(muted?'已静音':'音效已开启')};speaker();
function time(){let d=new Date();clock.textContent=(d.getHours()%12||12)+':'+String(d.getMinutes()).padStart(2,'0')+(d.getHours()>=12?' PM':' AM');clock.title=d.toLocaleDateString('zh-CN',{dateStyle:'full'})}time();setInterval(time,10000);
const swap=[['','蓝天草地','#265ed1'],['teal','经典深青','#008080'],['skyblue','经典蓝','#35599c'],['dusk','深夜','#191c35']];
desk.className=load('color')||'';$('#wall').innerHTML=pixel('wall');
start.innerHTML=pixel('flag')+'<span>Start</span>';
function dismiss(){menu.innerHTML='';start.classList.remove('active');start.setAttribute('aria-expanded','false')}
function popup(cls,html){
 const was=menu.firstChild?.id===cls;dismiss();if(was)return;
 menu.innerHTML='<div id="'+cls+'" class="popup '+(cls==='startmenu'?'':'right')+'">'+html+'</div>';beep();
 if(cls==='startmenu'){start.classList.add('active');start.setAttribute('aria-expanded','true')}
}
function reset(){iconbox.querySelectorAll('button').forEach(el=>{el.style.left='';el.style.top=''});save('pos','{}')}
function palette(){
 popup('colors','<div class="wallpaper"><b>Settings</b><hr><button class="menurow" data-sound>'+pixel('sound')+(muted?'开启音效':'关闭音效')+'</button><button class="menurow" data-desktop>'+pixel('computer')+'显示桌面</button><hr><div class="subhead">桌面壁纸</div>'+swap.map(([k,n,color])=>'<button class="menurow '+(desk.className===k?'active':'')+'" data-bg="'+k+'"><i class="swatch" style="background:'+color+'"></i>'+n+'</button>').join('')+'<hr><button class="menurow" data-reset>整理桌面图标</button></div>')
}
function row(k){return '<button class="menurow" data-go="'+k+'">'+pixel(k)+config[k][0]+'</button>'}
start.onclick=()=>popup('startmenu','<aside>Kani OS</aside><section>'+['computer','resume','paint','contact'].map(row).join('')+'<hr><button class="menurow" data-palette>'+pixel('wall')+'更换壁纸</button><button class="menurow" data-reset>'+pixel('folder')+'整理桌面图标</button></section>');
$('#wall').onclick=palette;
clock.onclick=()=>popup('calendar','<div class="calendar">'+clock.title+'<br><strong>'+clock.textContent+'</strong></div>');
menu.onclick=e=>{const t=e.target.closest('button');if(!t)return;dismiss();if(t.hasAttribute('data-sound'))sound.click();else if(t.hasAttribute('data-desktop'))$('#peek').click();else if(t.hasAttribute('data-bg')){desk.className=t.dataset.bg;save('color',desk.className)}else if(t.hasAttribute('data-palette'))palette();else if(t.hasAttribute('data-reset'))reset();else if(t.dataset.go)open(t.dataset.go)};
document.addEventListener('pointerdown',e=>{if(!e.target.closest('#menus,#start,#wall,#clock'))dismiss()},true);
function drag(el,onStart,onMove,onEnd){
 el.addEventListener('pointerdown',e=>{
 if(e.button!==0||!e.isPrimary||onStart(e)===false)return;
 const x=e.clientX,y=e.clientY;let moved=false;
 const move=ev=>{if(e.pointerId!==ev.pointerId)return;const dx=ev.clientX-x,dy=ev.clientY-y;if(!moved&&Math.hypot(dx,dy)<5)return;moved=true;onMove(dx,dy,ev)};
 const end=ev=>{if(e.pointerId!==ev.pointerId)return;el.removeEventListener('pointermove',move);el.removeEventListener('lostpointercapture',end);onEnd?.(moved,ev)};
 el.setPointerCapture(e.pointerId);el.addEventListener('pointermove',move);el.addEventListener('lostpointercapture',end);
 })
}
const clamp=(v,min,max)=>Math.max(min,Math.min(v,max));
function restore(){let pos=JSON.parse(load('pos')||'{}');for(const el of iconbox.children){
 let p=pos[el.dataset.app];el.style.left=p&&!compact.matches?clamp(p[0]*desk.clientWidth,84,desk.clientWidth-84)+'px':'';
 el.style.top=p&&!compact.matches?clamp(p[1]*desk.clientHeight,0,desk.clientHeight-el.offsetHeight)+'px':'';
}}
shortcuts.forEach(([k,name],i)=>{
 const btn=document.createElement('button');const v=config[k]||['MG 动画'];btn.title=v[0];btn.className='shortcut '+(i>0&&i<5?'project':'sys');btn.dataset.app=k;btn.setAttribute('aria-label',v[0]);btn.style.cssText='--row:'+i%6+';--pair:'+Math.floor(i/6);
 btn.innerHTML='<div class="ico">'+pixel(k)+'</div><span>'+(name||v[4]||v[0])+'</span>';iconbox.append(btn);
 let x,y,block=false;btn.onclick=e=>{if(!block||!e.detail)open(k)};
 drag(btn,()=>{block=false;x=btn.offsetLeft;y=btn.offsetTop;if(compact.matches)return false},(dx,dy)=>{
 block=true;btn.classList.add('dragging');btn.style.left=clamp(x+dx,80,desk.clientWidth-80)+'px';btn.style.top=clamp(y+dy,0,desk.clientHeight-btn.offsetHeight)+'px'
 },moved=>{btn.classList.remove('dragging');if(moved){let pos=JSON.parse(load('pos')||'{}');pos[k]=[btn.offsetLeft/desk.clientWidth,btn.offsetTop/desk.clientHeight];save('pos',JSON.stringify(pos));setTimeout(()=>block=false,60)}})
});restore();
const pins=$('#pinned');
pins.innerHTML=[['computer','My Computer','computer'],['resume','Documents','folder'],['contact','Internet','internet'],['settings','Settings','settings']].map(([k,n,ico])=>'<button class="raised" data-pin="'+k+'" title="'+(config[k]?.[0]||'设置')+'">'+pixel(ico)+'<span>'+n+'</span></button>').join('');
pins.onclick=e=>{const k=e.target.closest('[data-pin]')?.dataset.pin;if(k==='settings')palette();else if(k)open(k)};
desk.oncontextmenu=e=>{e.preventDefault();palette()};
function order(){return Array.from(api.values()).filter(o=>!o.el.hidden).sort((a,b)=>+b.el.style.zIndex- +a.el.style.zIndex)}
function focus(o){
 if(active){active.el.classList.remove('front');active.tab.classList.remove('active')}
 if(o){o.el.hidden=false;o.el.classList.add('front');o.tab.classList.add('active');o.el.style.zIndex=++level;o.tab.scrollIntoView({inline:'nearest',block:'nearest'})}
 active=o;document.body.classList.toggle('covered',!!o&&(compact.matches||o.el.classList.contains('max')))
}
function fly(o,mode,reverse=false){
 if(reduce.matches)return;
 const a=o.el.getBoundingClientRect(),b=(mode==='tab'?o.tab:o.trigger).getBoundingClientRect();
 let from={transform:'translate('+(b.x+b.width/2-a.x-a.width/2)+'px,'+(b.y+b.height/2-a.y-a.height/2)+'px) scale(.085)',opacity:.1},to={transform:'none',opacity:1};
 return o.el.animate(reverse?[to,from]:[from,to],{duration:reverse?190:350,easing:reverse?'cubic-bezier(.55,0,.82,.4)':'cubic-bezier(.16,.88,.24,1.06)'})
}
// Keep the same browsing context. Detaching a cross-origin iframe reloads the player.
let parkedDrive,driveExpiry;
function parkDrive(o){
 parkedDrive=o;
 o.el.inert=true;o.el.classList.remove('front');o.tab.remove();
 clearTimeout(driveExpiry);
 driveExpiry=setTimeout(()=>{
  if(parkedDrive!==o)return;
  parkedDrive=null;o.cleanup?.();o.el.remove()
 },300000)
}
function prepareDrive(idle=false){
 const net=navigator.connection;
 if(parkedDrive||api.has('drive')||!navigator.onLine||document.hidden||net?.saveData)return;
 if(net&&['slow-2g','2g'].includes(net.effectiveType))return;
 // Leave mobile, metered and slower connections alone until the Zeekr folder opens.
 if(idle&&(compact.matches||!matchMedia('(hover:hover) and (pointer:fine)').matches||
    net?.type==='cellular'||net?.effectiveType==='3g'||net?.downlink<5||navigator.deviceMemory<4))return;
 open('drive',true)
}
window.addEventListener('load',()=>{
 const warm=()=>prepareDrive(true);
 if(window.requestIdleCallback)requestIdleCallback(warm,{timeout:2500});
 else setTimeout(warm,800)
},{once:true});
function hide(o,close=false){
 if(!o||o.lock)return;
 o.lock=true;beep(close?'close':'tap');o.el.querySelectorAll('video').forEach(v=>v.pause());
 function done(){o.lock=false;o.el.hidden=true;if(close){
  if(o.k==='drive'&&navigator.onLine)parkDrive(o);
  else{o.cleanup?.();o.el.remove();o.tab.remove()}
  api.delete(o.k);if(o.k!=="bin"){const ix=historyList.indexOf(o.k);if(ix>=0)historyList.splice(ix,1);historyList.unshift(o.k);refreshBin()}}if(active===o)focus(order()[0])}
 let a=fly(o,close?'icon':'tab',true);if(a)a.onfinish=done;else done()
}
function max(o){
 if(compact.matches)return;let f=o.el.getBoundingClientRect();o.el.classList.toggle('max');let b=o.el.getBoundingClientRect();
 if(!reduce.matches)o.el.animate([{transformOrigin:'0 0',transform:'translate('+(f.left-b.left)+'px,'+(f.top-b.top)+'px) scale('+f.width/b.width+','+f.height/b.height+')'},{transformOrigin:'0 0',transform:'none'}],{duration:225,easing:'ease-out'});
 o.el.querySelector('.wmax').title=o.el.classList.contains('max')?'还原':'最大化';focus(o)
}
function fit(o){
 const w=windows.clientWidth,h=windows.clientHeight;
 o.el.style.width=Math.min(o.w,w-16)+'px';o.el.style.height=Math.min(o.h,h-16)+'px';
 o.el.style.left=clamp(o.x,0,w-Math.min(o.w,w-16))+'px';o.el.style.top=clamp(o.y,0,h-Math.min(o.h,h-16))+'px';
}
function open(k,prepare=false){
 if(k==='mg'){open('other');api.get('other').el.querySelector('[data-act=mg]')?.click();return}

 if(!config[k])return;if(!prepare)dismiss();
 if(k==='zeekr')prepareDrive();
 let o=api.get(k);
 if(k==='drive'&&parkedDrive){
  o=parkedDrive;parkedDrive=null;clearTimeout(driveExpiry);
  o.el.inert=false;o.el.classList.add('max');o.tab.classList.remove('active');tasks.append(o.tab);api.set(k,o);
  fit(o);focus(o);o.el.dispatchEvent(new Event('driveopen'));fly(o,'icon');beep('open');return
 }
 if(o){if(o.lock)return;const back=o.el.hidden;focus(o);if(back)fly(o,'tab');return}
 const [title,w,h,color]=config[k];const el=document.createElement('section'),tab=document.createElement('button'),ico=k==='drive'?'zeekr':k;
 tab.title=title;tab.className='raised';tab.innerHTML=pixel(ico)+'<span>'+title+'</span>';if(!prepare)tasks.append(tab);
 el.className='win';el.setAttribute('role','dialog');el.setAttribute('aria-label',title);el.dataset.id=k;el.style.setProperty('--accent','#cbd9fc');
 el.innerHTML='<header class="caption">'+pixel(ico)+'<span>'+title+'</span><button class="raised wmin" title="最小化" aria-label="最小化"></button><button class="raised wmax" title="最大化" aria-label="最大化"></button><button class="raised wclose" title="关闭" aria-label="关闭"></button></header><div class="winbody"></div><span class="resize"></span>';
 if(prepare)el.inert=true;
 windows.append(el);const step=order().length%4*15;
 o={k,el,tab,w,h,x:(windows.clientWidth-w)/2+step,y:(windows.clientHeight-h)/2+step,trigger:document.querySelector('[data-app="'+ico+'"]')||desk};
 fit(o);if(k==='drive')el.classList.add('max');
 if(prepare)parkDrive(o);else{api.set(k,o);focus(o)}
 el.onpointerdown=()=>{if(o!==active)focus(o)};
 el.addEventListener('focusin',()=>{if(!o.lock&&!el.inert&&o!==active)focus(o)});
 tab.onclick=()=>active===o?hide(o):open(k);
 const cap=el.querySelector('.caption'),body=el.querySelector('.winbody');let x,y;
 cap.querySelector('.wmin').onclick=()=>hide(o);cap.querySelector('.wclose').onclick=()=>hide(o,true);cap.querySelector('.wmax').onclick=()=>max(o);cap.ondblclick=e=>{if(!e.target.closest('button'))max(o)};
 drag(cap,e=>{if(e.target.closest('button')||compact.matches||el.classList.contains('max'))return false;x=el.offsetLeft;y=el.offsetTop},(a,b)=>{o.x=x+a;o.y=y+b;fit(o)});
 drag(el.querySelector('.resize'),()=>{x=el.offsetWidth;y=el.offsetHeight;o.x=el.offsetLeft;o.y=el.offsetTop},(a,b)=>{o.w=clamp(x+a,380,windows.clientWidth-o.x);o.h=clamp(y+b,310,windows.clientHeight-o.y);fit(o)});
 if(k==='bin'){refreshBin();body.onclick=e=>{if(e.target.closest('[data-empty]')){historyList.length=0;refreshBin()}else if(e.target.closest('[data-go]'))open(e.target.closest('[data-go]').dataset.go)}}
 else if(['resume','paint','contact'].includes(k))o.cleanup=window.kaniApp(k,body);
 else o.cleanup=window.portfolio(k,body,()=>hide(o,true));
 if(!prepare){fly(o,'icon');beep('open')}
}
function refreshBin(){const bin=api.get('bin');if(!bin)return;bin.el.querySelector('.winbody').innerHTML='<div class="binbody"><div class="binbar">最近关闭的窗口 '+(historyList.length?'<button class="classic" data-empty>清空记录</button>':'')+'</div>'+(historyList.length?historyList.map(row).join(''):'<p>回收站是空的。</p>')+'</div>'}
window.kaniOpen=open;
let minimized=[];
$('#peek').onclick=()=>{let list=order();if(list.length){minimized=list.reverse().map(o=>o.k);list.forEach(o=>hide(o))}else{minimized.forEach(k=>{if(api.has(k))open(k)});minimized=[]}};
window.addEventListener('resize',()=>{restore();api.forEach(fit)});
window.addEventListener('keydown',e=>{if(e.defaultPrevented)return;if(e.key==='Escape'){if(menu.children.length)dismiss();else if(active)hide(active,true)}})
})();
