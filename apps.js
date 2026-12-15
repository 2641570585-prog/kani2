/* Kani OS · profile, address book and pixel paint */
(() => {
  'use strict';
  const mail = '17352165568@163.com', tel = '17352165568', wx = 'nn_8tfly';
  const fullCV = 'assets/profile/Kani-CV.pdf';
  const shape = {
    arrow: 'M2 7h9V5H9V3h2v2h2v2h2v2h-2v2h-2v2H9v-2h2V9H2z',
    save: 'M7 1h2v6h3v2h-2v2H6V9H4V7h3zM1 10h2v3h10v-3h2v5H1z',
    mail: 'M1 3h14v10H1zM3 5v1h2v2h2v2h2V8h2V6h2V5H3zM3 8v3h2V8zM11 8v3h2V8z',
    copy: 'M1 1h10v3H9V3H3v6h1v2H1zM5 5h10v10H5zM7 7v6h6V7z',
    folder: 'M1 2h6v2h8v10H1zM3 6v6h10V6z',
    tick: 'M1 8h2v2h2v2h2v-2h2V8h2V6h2V4h2v3h-2v2h-2v2H9v2H7v2H5v-2H3v-2H1z',
    spark: 'M7 1h2v3h1v2h2v1h3v2h-3v1h-2v2H9v3H7v-3H6v-2H4V9H1V7h3V6h2V4h1z',
    heart: 'M3 2h4v2h2V2h4v2h2v5h-2v2h-2v2H9v2H7v-2H5v-2H3V9H1V4h2z',
    pen: 'M11 1h2v1h1v1h1v2h-2v2h-2v2H9v2H7v2H5v1H1v-4h1V9h1V8h1V7h1V6h1V5h1V4h1V3h1V2h2zM4 9v2h2V9zM9 4v1h1v1h1V4z',
    eraser: 'M8 2h5v2h2v5h-2v2h-2v2h3v1H4v-1H3v-1H2v-1H1V8h1V7h1V6h1V5h1V4h1V3h2zM5 7V8H4v1H3v1h1v1h1v1h3v-1h1v-1H8V9H7V8H6V7z',
    line: 'M1 13h2v-2h2V9h2V7h2V5h2V3h2V1h2v3h-2v2h-2v2H9v2H7v2H5v2H3v1H1z',
    rect: 'M1 3h14v10H1zM3 5v6h10V5z',
    circle: 'M5 1h6v1h2v1h1v2h1v6h-1v2h-1v1h-2v1H5v-1H3v-1H2v-2H1V5h1V3h1V2h2zM5 3v1H4v1H3v6h1v1h1v1h6v-1h1v-1h1V5h-1V4h-1V3z',
    pick: 'M11 1h3v1h1v3h-1v1h-1v1h-1v1h1v2h-2V9h-1v1H9v1H8v1H7v1H6v1H4v1H1v-3h1v-2h1V9h1V8h1V7h1V6h1V5H6V3h2v1h1V3h1V2h1zM8 7H7v1H6v1H5v1H4v2h1v-1h1v-1h1V9h1z',
    fill: 'M5 1h2v2h1V2h1v1h1v1h1v1h1v1h1v2h-1v1h-1v1h-1v1H9v1H8v1H7v1H5v-1H4v-1H3v-1H2v-1H1V8h1V7h1V6h1V5h1zM5 7H4v1h6V7h1V6h-1V5H9V4H8v1H7v2zM13 10h1v2h1v3h-3v-3h1z',
    undo: 'M5 2h2v3h5v1h2v2h1v4h-1v2H9v-2h3V8h-1V7H7v3H5V9H4V8H3V7H2V5h1V4h1V3h1z',
    clear: 'M2 3h4V1h4v2h4v2H2zM3 6h10v7h-1v2H4v-2H3zM5 7v5h2V7zM9 7v5h2V7z',
    grid: 'M1 1h14v14H1zM3 3v4h4V3zM9 3v4h4V3zM9 9v4h4V9zM3 9v4h4V9z',
  };
  function ico(name) {
    return `<svg class="ka-symbol" width="16" height="16" viewBox="0 0 16 16" fill="currentColor" fill-rule="evenodd" shape-rendering="crispEdges" aria-hidden="true"><path d="${shape[name === 'redo' ? 'undo' : name]}"${name === 'redo' ? ' transform="translate(16 0) scale(-1 1)"' : ''}/></svg>`;
  }
  const download = `<a href="${fullCV}" class="ka-btn ka-blue" target="_blank" rel="noopener" download="董佳凝-UXUI-个人简历.pdf">${ico('save')} 下载简历</a>`;
  const projects = [
    ['zeekr','极氪 007GT 音乐播放体验优化','2026.11.27 – 2026.12.11','车载交互','为导航和听歌同时进行的场景设计悬浮歌词与可拖动分屏。用原型串联滑动切歌、点击切换歌词和返回导航的操作。',56],
    ['bili','bilibili 2026 年度报告概念设计','2026.06 – 2026.07','视觉概念','用云朵、飞船和立体角色串联一年的观看记录。借助 AIGC 探索场景，再统一各页的角色比例、材质和光影。',38],
    ['red','小红书市集宠粉清单体验优化','2026.03 – 2026.05','体验设计','通过问卷、笔记调研和用户旅程图梳理购物路径。在关注流增加上新提示，按商品、直播和安利内容重组清单。',4],
  ];
  const tabs = ['关于我','项目','工作','教育','技能'];
  const skills = [
    ['Fg','Figma','#b8e7d4','界面与原型','从页面结构、组件状态到可点击的高保真原型，用交互演示验证浏览路径。'],
    ['Ps','Photoshop','#a3d9ff','图像处理','为海报与新媒体内容修整图片、调整色彩并合成画面。'],
    ['Ai','Illustrator','#ffd19c','平面与视觉设计','绘制矢量图形和图标，使用字体、版式与色彩组织信息。'],
    ['Ae','After Effects','#d4c4ff','动态设计','制作动态海报和 MG 动画，调整文字、图形的节奏与转场。'],
    ['AI','AIGC','#ffb8cb','视觉探索','生成并筛选场景素材，细化角色比例、光影和构图，保持画面风格统一。']
  ];
  const badge = (number,title) => `<header class="ka-heading"><span>${number}</span><h2>${title}</h2></header>`;
  const summary = `<div class="ka-intro"><h2>你好，我是佳凝<span> !</span></h2>
    <p>我是一名 UX/UI 设计师，毕业于厦门理工学院数字媒体艺术专业。</p>
    <p>我喜欢从具体的使用场景出发。比如，怎样让人更快找到关注博主的上新？开着导航时，歌词放在哪里才不挡路？</p>
    <p>我通过用户研究和竞品分析梳理问题，再用界面、动效和交互原型把想法做出来。</p></div>
    <div class="ka-browse"><button type="button" class="ka-cta" data-tab="1">项目经历 ${ico('arrow')}</button>
      ${window.pixel ? `<div class="ka-shortcuts">${[['red','小红书'],['bili','bilibili'],['zeekr','极氪'],['other','其他项目']].map(([key,label])=>`<button type="button" data-open="${key}">${window.pixel(key)}${label}</button>`).join('')}</div>` : ''}</div>`;
  const projectList = projects.map(([key,title,time,role,body,num]) => `<button type="button" class="ka-project" data-open="${key}">
    <img src="assets/thumbs/${num}.webp" alt=""><span><small>${time}<span>　·　${role}</span></small><b>${title}</b><span>${body}</span></span>${ico('arrow')}</button>`).join('');
  const work = `${badge('01','琢木艺术考研机构')}<p class="ka-meta">设计岗　·　2025.07 – 2025.10</p>
    <dl class="ka-work">
      <dt>宣传海报与配图</dt><dd>负责海报的版式编排与图片处理，通过字体、色彩和构图区分信息层级。</dd>
      <dt>动态海报</dt><dd>用 After Effects 设计文字和图形的出场顺序与运动节奏，给重点信息留出阅读时间。</dd>
      <dt>公众号运营设计</dt><dd>负责 3 个微信公众号的文章排版。</dd>
    </dl>`;
  const school = `${badge('01','厦门理工学院')}<p class="ka-meta">数字媒体艺术　·　全日制本科　·　2025.06 毕业</p>
    <div class="ka-marks"><span><b>3.6</b>GPA</span><span><b>10%</b>专业前</span><span><b>CET-4</b>大学英语</span></div>
    <dl class="ka-work"><dt>主修课程</dt><dd>界面设计、动态图形设计、信息可视化设计、数字影像剪辑与合成、三维动画基础。</dd><dt>在校荣誉</dt><dd>2022 年三等奖学金</dd></dl>`;
  const skillList = `<div class="ka-software">${skills.map(([icon,name,bg],i)=>`<button type="button" data-skill="${i}" aria-label="${name}" aria-pressed="${!i}" style="--swatch:${bg}"><b>${icon}</b><small>${name}</small></button>`).join('')}</div><div class="ka-skill-info" aria-live="polite"></div>`;
  function resume(node) {
    node.innerHTML = `<div class="ka-profile">
      <aside class="ka-bio">
        <figure><img src="assets/profile/photo.webp" alt="董佳凝的证件照"></figure>
        <div><h1>董佳凝</h1><strong>DONG JIANING</strong><span>UX/UI 设计师</span></div>
        <div class="ka-actions">${download}<button type="button" class="ka-btn" data-open="contact">${ico('mail')} 联系我</button></div>
      </aside>
      <div class="ka-folder">
        <nav role="tablist" aria-label="简历分类">${tabs.map((label,i)=>`<button type="button" role="tab" data-tab="${i}" id="ka-tab-${i}" aria-controls="ka-detail">${label}</button>`).join('')}</nav>
        <article role="tabpanel" tabindex="0" id="ka-detail"></article>
      </div></div>`;
    const buttons = [...node.querySelectorAll('[role="tab"]')];
    const detail = node.querySelector('#ka-detail');
    function skill(i) {
      const [,name,bg,title,body] = skills[i];
      node.querySelectorAll('[data-skill]').forEach((item,n) => item.setAttribute('aria-pressed', n===i));
      const info = node.querySelector('.ka-skill-info');
      info.style.setProperty('--swatch', bg);
      info.innerHTML = `<small>${name}</small><h2>${title}</h2><p>${body}</p>`;
    }
    function tab(i) {
      buttons.forEach((btn,n)=>{btn.setAttribute('aria-selected',n===i); btn.tabIndex = n===i ? 0 : -1;});
      detail.setAttribute('aria-labelledby', buttons[i].id);
      detail.innerHTML = [summary,projectList,work,school,skillList][i];
      detail.scrollTop = 0;
      if(i===4) {
        skill(0);
        detail.querySelectorAll('[data-skill]').forEach((button,n)=>{
          button.onpointerenter = e => { if(e.pointerType==='mouse') skill(n); };
          button.onfocus = () => skill(n);
        });
      }
    }
    node.onclick = e => {
      const btn = e.target.closest('button');
      if (!btn) return;
      if(btn.dataset.tab != null) tab(+btn.dataset.tab);
      else if(btn.dataset.open) window.kaniOpen(btn.dataset.open);
      else if(btn.dataset.skill != null) skill(+btn.dataset.skill);
    };
    node.onkeydown = e => {
      const i=buttons.indexOf(e.target);
      if(i<0 || !['ArrowLeft','ArrowRight','Home','End'].includes(e.key)) return;
      e.preventDefault();
      const n = e.key==='Home'?0 : e.key==='End'?buttons.length-1 : (i+buttons.length+(e.key==='ArrowLeft'?-1:1))%buttons.length;
      tab(n);buttons[n].focus();
    };
    tab(0);
  }
  async function copyText(s,node) {
    try { await navigator.clipboard.writeText(s); return true; }
    catch {
      const area=document.createElement('textarea');
      area.style.cssText='position:absolute;left:0;top:0;width:1px;height:1px;opacity:0';
      area.value=s;node.append(area);area.focus();area.select();
      try { return document.execCommand('copy'); }
      catch { return false; }
      finally { area.remove(); }
    }
  }
  function contact(node) {
    const fields = [['邮箱',mail,'mailto:'],['手机',tel,'tel:'],['微信',wx,'']];
    node.innerHTML = `<div class="ka-address">
      <header><h1>董佳凝</h1><small>UX/UI 设计师</small>${ico('heart')}</header>
      <section><div class="ka-lines">${fields.map(([label,value,href],i)=>`<div><small>${label}</small>
      ${href?`<a href="${href}${value}">${value}</a>`:`<span>${value}</span>`}
      <button type="button" data-copy="${i}" aria-label="复制${label}" title="复制${label}">${ico('copy')}</button></div>`).join('')}</div>
      <figure><img src="assets/profile/qr.png" alt="董佳凝的作品集二维码"><figcaption>扫码打开作品集</figcaption></figure></section>
      <footer><span role="status" aria-live="polite"></span><a class="ka-btn ka-pink" href="mailto:${mail}">${ico('mail')} 写邮件</a></footer>
      </div>`;
    const status=node.querySelector('[role="status"]');
    let timer;
    node.onclick = async e => {
      const btn=e.target.closest('[data-copy]');
      if(!btn) return;
      const [label,value] = fields[+btn.dataset.copy];
      const success = await copyText(value,node);
      clearTimeout(timer);
      node.querySelectorAll('[data-copy]').forEach(el=>el.innerHTML=ico('copy'));
      if(success) btn.innerHTML=ico('tick');
      status.textContent = success ? `${label}已复制` : '请长按或选中文字复制';
      timer=setTimeout(()=>{status.textContent='';btn.innerHTML=ico('copy');},2400);
    };
    return ()=>clearTimeout(timer);
  }
  function paint(node) {
    const width=160, height=100;
    const palette = ["#000000","#808080","#800000","#808000","#008000","#008080","#000080","#800080","#804000","#404080","#ffffff","#c0c0c0","#ff0000","#ffff00","#00ff00","#00ffff","#0000ff","#ff00ff","#ff8000","#8080ff"];
    const brushes = [['pen','铅笔'],['eraser','橡皮'],['fill','填色'],['pick','取色'],['line','直线'],['rect','矩形'],['circle','椭圆'],['heart','爱心印章']];
    const commands = [['undo','撤销'],['redo','重做'],['clear','清空']];
    const button = ([name,label],action)=>`<button type="button" data-${action}="${name}" title="${label}" aria-label="${label}">${ico(name)}${action==='action'?`<span>${label}</span>`:''}</button>`;
    node.innerHTML = `<div class="ka-studio">
      <div class="ka-bar">${commands.map(item=>button(item,'action')).join('')}${button(['grid','网格'],'action')}<div class="ka-space"></div><button type="button" class="ka-btn ka-blue" data-action="save" aria-label="保存 PNG">${ico('save')} 保存 PNG</button></div>
      <div class="ka-desk"><div class="ka-tools">
        ${brushes.map(item=>button(item,'tool')).join('')}
        <div class="ka-brushes">${[1,2,4,7].map(n=>`<button type="button" title="${n} 像素" data-size="${n}" aria-label="${n} 像素"><i style="width:${n*2}px;height:${n*2}px"></i></button>`).join('')}</div>
      </div>
      <div class="ka-paper"><div class="ka-surface">
        <canvas width="${width}" height="${height}" tabindex="0" aria-label="像素画布"></canvas>
        <i class="ka-tip"></i>
      </div></div></div>
      <div class="ka-palette"><label title="自定义颜色"><input type="color" aria-label="自定义颜色"></label>
        <div>${palette.map(hex=>`<button type="button" data-hex="${hex}" style="--ink:${hex}" aria-label="使用颜色 ${hex}" title="${hex}"></button>`).join('')}</div>
        <output class="ka-color"></output>
      </div>
      <div class="ka-bar ka-footer"><span class="ka-state" role="status"></span><div class="ka-space"></div><output class="ka-xy"></output><span>160 × 100 px</span></div>
    </div>`;
    const find=sel=>node.querySelector(sel);
    const paper=find('.ka-paper'), surface=find('.ka-surface'), tip=find('.ka-tip');
    const canvas=find('canvas'), ctx=canvas.getContext('2d',{willReadFrequently:true});
    const picker=find('input'), status=find('.ka-state'), pos=find('.ka-xy');
    const back=[], ahead=[];
    const storageKey='kani.paint.v1';
    let size=2, tool='pen', ink=palette[0], gesture, disposed=false, ready=false, timer;
    function fit(){
      const ratio=Math.min((paper.clientWidth-18)/width,(paper.clientHeight-18)/height);
      if(ratio<=0) return;
      surface.style.width=(width*ratio)+'px';
      surface.style.height=(height*ratio)+'px';
      if (ratio<3) surface.classList.remove('ka-grid');
      const btn=find('[data-action="grid"]');
      btn.disabled=ratio<3;btn.title=ratio<3?'放大窗口以查看网格':'网格';
      btn.setAttribute('aria-pressed',surface.classList.contains('ka-grid'));
    }
    const observer=new ResizeObserver(fit);observer.observe(paper);fit();
    function report(msg='') {
      clearTimeout(timer);
      status.textContent=msg || (brushes.find(([key])=>key===tool)[1]+' · '+size+' px');
      if(msg) timer=setTimeout(()=>report(),2000);
    }
    function choose(type) {
      tool=type;
      node.querySelectorAll('[data-tool]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.tool===tool));
      node.querySelectorAll('[data-size]').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.size===size));
      report();
    }
    function color(code) {
      ink=code.toLowerCase();picker.value=ink;
      picker.parentElement.style.setProperty('--ink',ink);
      node.querySelectorAll('[data-hex]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.hex===ink));
      find('.ka-color').textContent=ink.toUpperCase();
      if(tool==='pick'||tool==='eraser') choose('pen');
    }
    function snapshot(){return ctx.getImageData(0,0,width,height)}
    function refresh() {
      find('[data-action="undo"]').disabled=!back.length;
      find('[data-action="redo"]').disabled=!ahead.length;
    }
    function storeDrawing() {
      ready=true;refresh();
      try{ localStorage.setItem(storageKey,canvas.toDataURL()); }catch{}
    }
    function reset(){ ctx.fillStyle='#fff';ctx.fillRect(0,0,width,height); }
    function restore() {
      reset();refresh();choose('pen');color(ink);
      try {
        const data=localStorage.getItem(storageKey);
        if(!data || !data.startsWith('data:image/png;base64,')) return;
        const draft=new Image();
        draft.onload=()=>{if(!disposed&&!ready&&!gesture) ctx.drawImage(draft,0,0)};
        draft.src=data;
      }catch{}
    }
    function commit(before){
      if(back.length>=48) back.shift();
      back.push(before);ahead.length=0;storeDrawing();
    }
    function command(name) {
      if(gesture) return;
      if(name==='undo'||name==='redo') {
        const [src,dest]=name==='undo'?[back,ahead]:[ahead,back];
        if(!src.length) return;
        dest.push(snapshot());ctx.putImageData(src.pop(),0,0);storeDrawing();
      }else if(name==='clear') {
        const last=snapshot();reset();commit(last);report('画布已清空，可撤销');
      }else if(name==='save') {
        const output=document.createElement('canvas');output.width=width*8;output.height=height*8;
        const c=output.getContext('2d');c.imageSmoothingEnabled=false;c.drawImage(canvas,0,0,output.width,output.height);
        const link=document.createElement('a');link.download='Kani-Paint.png';link.href=output.toDataURL();node.append(link);link.click();link.remove();
      }else if(name==='grid'){
        surface.classList.toggle('ka-grid');fit();
      }
    }
    const x0=x=>Math.max(0,Math.min(width-1,x)),y0=y=>Math.max(0,Math.min(height-1,y));
    function xy(e) {
      const rect=canvas.getBoundingClientRect();
      const x=x0(Math.floor((e.clientX-rect.left)*width/rect.width));
      const y=y0(Math.floor((e.clientY-rect.top)*height/rect.height));
      pos.textContent=x+', '+y;
      const n=['pick','fill'].includes(tool)?1:size;
      Object.assign(tip.style,{left:(x-(n>>1))*100/width+'%',top:(y-(n>>1))*100/height+'%',width:n*100/width+'%',height:n*100/height+'%',display:e.pointerType==='touch'?'none':'block',background:tool==='eraser'?'#fff':ink});
      return {x,y};
    }
    function point(x,y) { ctx.fillRect(x-(size>>1),y-(size>>1),size,size); }
    function stroke(a,b) {
      const dx=b.x-a.x, dy=b.y-a.y, steps=Math.max(1,Math.abs(dx),Math.abs(dy));
      for (let j=0;j<=steps;j++) point(Math.round(a.x+dx*j/steps),Math.round(a.y+dy*j/steps));
    }
    function stamp({x,y}){
      const s=Math.ceil(size/2);
      ['0110110','1111111','1111111','0111110','0011100','0001000'].forEach((row,j)=>{
        [...row].forEach((bit,i)=>{if(bit==='1')ctx.fillRect(x+(i-3)*s,y+(j-2)*s,s,s)});
      });
    }
    function bucket({x,y}) {
      const pixels=snapshot(), data=new Uint32Array(pixels.data.buffer);
      const target=data[y*width+x];
      ctx.fillRect(x,y,1,1);
      const replacement=new Uint32Array(ctx.getImageData(x,y,1,1).data.buffer)[0];
      if(target===replacement) return;
      const stack=[y*width+x];
      while(stack.length) {
        const i=stack.pop();
        if(data[i]!==target) continue;
        data[i]=replacement;
        if(i%width) stack.push(i-1);
        if(i%width!==width-1) stack.push(i+1);
        if(i>=width) stack.push(i-width);
        if(i<data.length-width) stack.push(i+width);
      }
      ctx.putImageData(pixels,0,0);
    }
    function draw(p) {
      const {origin:a,previous,before}=gesture;
      ctx.fillStyle=tool==='eraser'?'#fff':ink;
      if(tool==='pen'||tool==='eraser') stroke(previous,p);
      else {
        ctx.putImageData(before,0,0);
        if(tool==='line') stroke(a,p);
        if(tool==='heart') stamp(p);
        if(tool==='rect') {
          const c={x:a.x,y:p.y},d={x:p.x,y:a.y};
          stroke(a,c);stroke(c,p);stroke(p,d);stroke(d,a);
        }
        if(tool==='circle') {
          const rx=(p.x-a.x)/2, ry=(p.y-a.y)/2;
          const steps=Math.ceil(8*Math.max(1,Math.abs(rx),Math.abs(ry)));
          for(let j=0;j<steps;j++){
            const t=2*Math.PI*j/steps;
            point(Math.round(a.x+rx+rx*Math.cos(t)),Math.round(a.y+ry+ry*Math.sin(t)));
          }
        }
      }
      gesture.previous=p;
    }
    canvas.oncontextmenu=e=>e.preventDefault();
    canvas.onpointerdown=e=>{
      if(gesture||!e.isPrimary) return;
      e.preventDefault();canvas.focus({preventScroll:true});
      const p=xy(e);
      if(tool==='pick'||e.button===2) {
        const bytes=ctx.getImageData(p.x,p.y,1,1).data.slice(0,3);
        color('#'+[...bytes].map(b=>b.toString(16).padStart(2,'0')).join(''));return;
      }
      const before=snapshot();
      if(tool==='fill'){ctx.fillStyle=ink;bucket(p);commit(before);return;}
      canvas.setPointerCapture(e.pointerId);
      gesture={origin:p,previous:p,before,id:e.pointerId};draw(p);
    };
    canvas.onpointermove=e=>{
      if(!e.isPrimary) return;
      const p=xy(e);
      if(gesture?.id===e.pointerId) draw(p);
    };
    canvas.onpointerleave=()=>{tip.style.display='none';pos.textContent=''};
    canvas.onpointerup=canvas.onpointercancel=canvas.onlostpointercapture=e=>{
      if(gesture?.id!==e.pointerId) return;
      if(e.type==='pointerup') draw(xy(e));
      commit(gesture.before);gesture=null;
      if(e.pointerType==='touch') tip.style.display='none';
    };
    picker.oninput=()=>color(picker.value);
    node.onclick=e=>{
      const btn=e.target.closest('button');if(!btn||gesture) return;
      const {hex,size:n,tool:t,action}=btn.dataset;
      if(hex) color(hex);
      if(n){size=+n;choose(tool)}
      if(t) choose(t);
      if(action) command(action);
    };
    node.onkeydown=e=>{
      if(!(e.ctrlKey||e.metaKey)) return;
      const key=e.key.toLowerCase();
      if(!['s','z','y'].includes(key)) return;
      e.preventDefault();command(key==='s'?'save':key==='y'||e.shiftKey?'redo':'undo');
    };
    restore();
    return ()=>{disposed=true;clearTimeout(timer);observer.disconnect()};
  }
  window.kaniApp = function(type,el) {
    const node = document.createElement('section');
    node.className = 'ka-app ka-'+type;
    el.replaceChildren(node);
    const cleanup=({paint,resume,contact})[type](node);
    return () => {cleanup?.();node.remove();};
  };
})();

