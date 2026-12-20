const works=[
 {id:'skate',date:'2022年10月',name:'花滑短片',type:'校园新媒体短视频｜北京体育大学校记者团',title:'你能数出<br>几圈？',tint:['#c9e8f5','#e3f2ee','#225870'],intro:'以北京体育大学花样滑冰运动员为拍摄对象，围绕花样滑冰标志性的旋转动作进行短视频创作，通过音乐与运动画面的结合，展现花样滑冰的艺术表现力与运动员的专业技术水平。',idea:["在策划过程中，我选取具有视觉冲击力的旋转动作作为核心内容，通过不同运动员、不同旋转姿态的镜头组合，配合音乐节奏进行卡点剪辑，突出花样滑冰的节奏感与技术难度。", "结合抖音平台的传播特点，设计“眩晕预警”“你能数出他们转了几圈？”等互动式文案，引导用户参与讨论，增强视频的趣味性与互动性。"]},
 {id:'doc',date:'2023年1月',name:'体育纪录片',type:'体育纪实影像｜美式橄榄球',title:'哨声前后',tint:['#d3e8de','#f5efd9','#305e4c'],intro:'以美式橄榄球运动为题材，结合运动员采访、赛前准备及比赛现场记录，从运动员的视角出发，呈现竞技体育中的个人表现、团队协作与赛场经历。',idea:["我参与了纪录片的前期采访与现场拍摄，并负责全片的后期剪辑。", "在叙事结构上，以比赛进程为时间线，将运动员的赛前、赛后采访与比赛实况相结合。通过采访补充人物视角，结合比赛过程调整镜头编排与剪辑节奏，在呈现赛事本身的同时，保留运动员的真实表达与情感变化。"]},
 {id:'drama',date:'2024年5月',name:'恋与丘比特',type:'校园轻喜剧｜系列剧情短片 · 共四集',title:'恋与丘比特',tint:['#f3dfe9','#fbeee2','#894456'],intro:'如果月老也需要完成 KPI？<br>实习月老裘彼特因为业绩不佳，面临无法转正的危机。为了完成最后一次考核，他来到人间，决定帮助从未谈过恋爱的田径运动员夏雨追求暗恋对象顾云飞。<br>一个急于完成业绩的月老，一个对爱情充满期待的女孩，由此展开了一场充满意外的校园追爱之旅。',idea:["在前期创作中，我参与剧情构思与人物设定修改，将传统月老形象与现代职场的实习、绩效考核机制相结合，利用人物身份与现实情境之间的反差制造喜剧效果。", "在制作过程中，我协助现场拍摄，主要负责四集作品的剪辑与特效制作。通过人物反应镜头、对白衔接及转场设计把控喜剧节奏，并使用 Adobe After Effects（AE）制作剧情所需的视觉特效，增强奇幻情节的表现力。"]},
 {id:'design',date:'2024年1月—4月',name:'蓝夹缬',type:'浙南蓝夹缬非遗文化信息可视化设计',title:'雕花夹布浸，<br>蓝白相与间',tint:['#d9e4f7','#f6f0de','#203f80'],intro:'蓝夹缬是流传于浙南地区的传统印染技艺。项目围绕蓝夹缬的历史沿革、制作工艺、传统纹样及当代传承展开，通过五幅系列信息可视化作品，探索传统非遗文化的视觉传播方式。',idea:["作为项目负责人，我组织团队开展前期资料搜集与文化研究，梳理蓝夹缬的知识体系，并独立完成五幅作品的视觉设计。", "设计中提取靛蓝染布、传统雕版及纹样等视觉元素，以布料的延展构建历史时间轴，将制作工具与工艺流程相结合，通过信息图形、场景插画及版面设计，降低传统工艺的理解门槛，同时保留蓝夹缬独特的文化特征。", "使用 Adobe Illustrator 完成图形绘制、版面编排及 3D 视觉效果制作，使用 Procreate 完成人物与场景插画。"]},
];
const episodes=[
 ['天上掉下个裘彼特','面临转正危机的实习月老意外来到人间，遇见正在训练的夏雨，一场关于爱情与业绩的合作就此开始。'],
 ['在一起就只差加上微信！','夏雨尝试迈出追求顾云飞的第一步，裘彼特决定施展自己的业务能力，却让事情变得更加复杂。'],
 ['震撼开追','在裘彼特的帮助下，夏雨正式展开追求计划，一系列出人意料的状况接连发生。'],
 ['被拒绝的勇气','随着对顾云飞的了解逐渐深入，夏雨开始重新审视自己的感情，裘彼特的转正计划也迎来了意想不到的变化。']
];
const plates=[
 ['历史来源','以蓝色染布的延展与转折串联历史节点，呈现蓝夹缬的起源与发展脉络。'],
 ['制作工艺·雕版打样','结合传统雕版工具与人物操作插画，展示蓝夹缬前期制作工艺。'],
 ['制作工艺·夹缬印染','以染缸、布料及操作场景为视觉引导，呈现夹缬印染的制作流程。'],
 ['夹缬纹样','从图案结构、纹样题材及文化寓意等角度，展示蓝夹缬的传统美学特征。'],
 ['缬韵新生','通过现代生活场景与传统工艺的结合，展示蓝夹缬在当代生活中的传承与应用。']
];
const art=['历史来源','雕版打样','夹缬印染','夹缬纹样','缬韵新生'];

const $=s=>document.querySelector(s);
const main=$('main'),reduce=matchMedia('(prefers-reduced-motion: reduce)');
const url='https://www.douyin.com/video/7157968407017655589';
const video=(id,name)=>'<div class="film"><video aria-label="'+name+'" playsinline controls preload="none" poster="assets/'+id+'-'+(id==='doc'?3:1)+'.jpg" data-film="'+id+'"></video></div>';
const tabs=labels=>'<div class="switch">'+labels.map((t,i)=>'<button data-n="'+i+'">'+t+'</button>').join('')+'</div>';
const images=i=>'assets/design'+(i+1)+'.jpg';
const caption=t=>'<figcaption class="legend">'+t+'</figcaption>';
const dialog=$('dialog');
let active=-1,n=0;
function animate(el,frames,duration=580,delay=0){
 if(!reduce.matches)el.animate(frames,{duration,delay,easing:'cubic-bezier(.2,.8,.24,1)',fill:'backwards'});
}
function mark(){
 const item=$('nav [aria-current]'),line=$('.marker');
 line.style.width=item.offsetWidth+'px';line.style.transform='translateX('+item.offsetLeft+'px)';
 const btn=$('.switch [aria-pressed=true]');
 if($('.pin')&&btn)$('.pin').style.transform='translateX('+(btn.offsetLeft+btn.offsetWidth/2)+'px)';
}
function display(p){
 if(p.id==='skate')return '<div class="stage skate">'+video('skate',p.name)+'<aside class="stats" inert><b>北京体育大学<br>官方抖音</b><span>点赞<strong>3,689</strong></span><span>评论<strong>168</strong></span><span>收藏<strong>92</strong></span><span>分享<strong>146</strong></span><a target="_blank" rel="noopener" href="'+url+'">查看原发布页 ↗</a></aside><button class="peek" data-n="1">发布数据</button><button class="restore" hidden data-n="0" aria-label="返回花滑原片"></button></div>'+caption('<span>北京体育大学校记者团　·　00:26</span>'+tabs(['原片','发布数据']));
 if(p.id==='doc')return '<div class="stage">'+video('doc',p.name)+'</div>'+caption('美式橄榄球　·　07:59');
 if(p.id==='drama')return '<div class="stage"></div>'+tabs(['第一集','第二集','第三集','第四集']).replace('</div>','<svg class="thread" viewBox="0 0 500 18" preserveAspectRatio="none" aria-hidden="true"><path d="M0 9 C90 -4 145 24 238 9 C258 6 250 -3 244 6 C241 16 261 15 276 9 Q340 -1 420 9 T500 9"/></svg><i class="pin"></i></div>')+'<div class="episode" aria-live="polite"></div>';
 return '<div class="stage gallery">'+art.map((name,i)=>'<button aria-label="'+name+'" data-art="'+i+'"><img draggable="false" src="'+images(i)+'" alt="'+name+'"></button>').join('')+'</div>' +tabs(art)+'<div class="episode" aria-live="polite"></div>'+caption('第 17 届中国大学生计算机设计大赛 · 北京市级三等奖');
}
function attachFilm(v){
 if(!v || v.dataset.ready)return;
 v.dataset.ready="1";
 const id=v.dataset.film;
 if(id==='skate'){v.src='assets/skate.mp4';return}
 const src='streams/'+id+'/index.m3u8';
 if(v.canPlayType('application/vnd.apple.mpegurl')){v.src=src;return}
 if(window.Hls&&Hls.isSupported()){
  const h=v.stream=new Hls({autoStartLoad:false,maxBufferLength:20,backBufferLength:20});
  h.attachMedia(v);
  h.loadSource(src);
  v.addEventListener('play',()=>h.startLoad(),{once:true});
  let retries=0;
  h.on(Hls.Events.ERROR,(_,err)=>{
   if(!err.fatal||retries++>2)return;
   if(err.type===Hls.ErrorTypes.NETWORK_ERROR)h.startLoad();
   if(err.type===Hls.ErrorTypes.MEDIA_ERROR)h.recoverMediaError();
  });
 }else v.src=src;
}
function stopFilm(v){v.pause();v.stream?.destroy();v.stream=null}
function select(k,initial=false){
 const p=works[active],dir=k<n?-1:1;
 n=k;
 main.querySelectorAll('.switch button').forEach((b,i)=>b.setAttribute('aria-pressed',i===n));
 if(p.id==='skate'){
  $('.skate').classList.toggle('show-data',!!n);
  $('.stats').inert=!n;$('.film').inert=!!n;$('.peek').hidden=!!n;$('.restore').hidden=!n;
  if(n)$('video').pause();
  if(!initial)animate(n?$('.stats'):$('.film'),[{translate:'0 0'},{translate:(n?18:-12)+'px -12px',offset:.42},{translate:'0 0'}],740);
 }
 if(p.id==='drama'){
  const stage=$('.stage'),old=stage.querySelector('.film:last-child');
  if(old){stopFilm(old.querySelector('video'));old.inert=true;old.style.cssText='position:absolute;inset:0;pointer-events:none';
   animate(old,[{opacity:1},{opacity:0,transform:'translateX('+(-8*dir)+'%) scale(.9)'}],430);
   old.style.opacity=0;setTimeout(()=>old.remove(),440)}
  stage.insertAdjacentHTML('beforeend',video('drama'+(n+1),episodes[n][0]));
  $('.episode').innerHTML='<h3>'+episodes[n][0]+'</h3><p>'+episodes[n][1]+'</p>';
  if(!initial){
   animate(stage.lastElementChild,[{opacity:0,transform:'translateX('+dir*9+'%) rotateY('+(-dir*7)+'deg) scale(.95)'},{opacity:1,transform:'none'}]);
   animate($('.episode'),[{opacity:0,transform:'translateY(12px)'},{opacity:1,transform:'none'}],460,85);
   animate($('.thread'),[{transform:'scaleY(1)'},{transform:'scaleY(-.8)'},{transform:'scaleY(1)'}],700);
  }
 }
 if(p.id==='design'){
  const note=$('.episode');
  note.innerHTML='<h3>0'+(n+1)+'　'+plates[n][0]+'</h3><p>'+plates[n][1]+'</p>';
  if(!initial)animate(note,[{opacity:0,transform:'translateY(12px)'},{opacity:1,transform:'none'}],460,85);
 }
 if(p.id==='design')main.querySelectorAll('[data-art]').forEach((el,i)=>{
  const d=(i-n+7)%5-2,dist=Math.abs(d);
  el.style.cssText='--shift:'+d*51+'%;--tilt:'+d*-24+'deg;--scale:'+(1-dist*.28)+';--layer:'+(4-dist)+';--alpha:'+[1,.64,0][dist];
  el.toggleAttribute('aria-current',!d);el.inert=dist===2;
 });
 attachFilm(main.querySelector(".film:not([inert]) video"));
 mark();
}
function showDetail(){
 $('#detail').classList.remove('large');
 $('#detail').innerHTML='<img src="'+images(n)+'" alt="'+art[n]+'">';
 $('#zoom').textContent='放大';$('#detail').scrollTop=0;
 if(!dialog.open)dialog.showModal();
}
function zoom(){
 const large=$('#detail').classList.toggle('large');
 $('#zoom').textContent=large?'适应窗口':'放大';
 animate($('#detail img'),[{opacity:.6,transform:'scale(.91)'},{opacity:1,transform:'none'}],350);
}
$('#detail').onclick=zoom;$('#zoom').onclick=zoom;$('#close').onclick=()=>dialog.close();
function move(d){
 const len=$('.switch')?.querySelectorAll('button').length||0;
 if(len){select((n+d+len)%len);if(dialog.open)showDetail()}
}
$('#left').onclick=()=>move(-1);$('#right').onclick=()=>move(1);
let suppress=false;
main.onclick=e=>{
 if(suppress)return;
 const btn=e.target.closest('button');if(!btn)return;
 if(btn.hasAttribute('data-art')&&Number(btn.dataset.art)===n)return showDetail();
 const k=Number(btn.dataset.n??btn.dataset.art);
 if(k!==n)select(k);
};
function gestures(stage){
 let start,time=0;
 stage.onpointerdown=e=>{if(e.clientY<stage.getBoundingClientRect().bottom-50||stage.matches('.gallery'))start=e.clientX};
 stage.onpointercancel=()=>start=null;
 stage.onpointerup=e=>{
  if(start!=null&&Math.abs(e.clientX-start)>42){suppress=true;setTimeout(()=>suppress=false,250);move(e.clientX<start?1:-1)}
  start=null;
 };
 if(stage.matches('.gallery'))stage.addEventListener('wheel',e=>{
  if(e.ctrlKey)return;
  const d=Math.abs(e.deltaX)>Math.abs(e.deltaY)?e.deltaX:e.deltaY;
  if((d>0&&n===4)||(d<0&&n===0))return;
  e.preventDefault();
  if(Date.now()-time>600&&Math.abs(d)>4){time=Date.now();move(Math.sign(d))}
 },{passive:false});
}
function render(){
 const i=Math.max(0,works.findIndex(p=>'#'+p.id===location.hash));
 if(i===active)return;
 const last=active;
 main.querySelectorAll('video').forEach(stopFilm);
 if(dialog.open)dialog.close();
 active=i;n=0;
 const p=works[i];
 document.title=p.name+' · 创作手记';document.body.dataset.page=p.id;
 document.body.style.setProperty('--tone',p.tint[2]);
 document.querySelectorAll('nav a').forEach((a,j)=>{if(j===i)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')});
 document.querySelectorAll('#sky i').forEach((a,j)=>a.classList.toggle('live',j===i));
 const leaving=$('.ink');
 if(leaving&&!reduce.matches){
  const rect=leaving.getBoundingClientRect();document.body.append(leaving);
  Object.assign(leaving.style,{position:'fixed',left:rect.x+'px',top:rect.y+'px',margin:0,width:rect.width+'px',pointerEvents:'none',opacity:0});
  animate(leaving,[{opacity:1},{opacity:0,transform:'translate(-42px,10px) rotate(-8deg)'}],280);setTimeout(()=>leaving.remove(),300);
 }
 main.innerHTML='<div class="hero"><div class="intro"><p class="eyeline">'+p.type+'<span class="made">制作时间　'+p.date+'</span></p><h1>'+p.title+'</h1><p class="summary">'+p.intro+'</p><div class="ink" aria-hidden="true" style="background-position:'+['0 0','100% 0','0 100%','100% 100%'][i]+'"></div>'+(i===0?'<svg class="rink" viewBox="0 0 300 50"><path pathLength="1" d="M0 36 Q72 61 193 24 C277 -3 71 4 91 26 S215 53 312 16"/></svg>':'')+'</div><figure>'+display(p)+'</figure></div><section class="notes"><h2>创作思路</h2><div>'+p.idea.map(line=>'<p>'+line+'</p>').join('')+'</div></section>';
 select(0,true);gestures($('.stage'));
 const prev=works[(i+3)%4],next=works[(i+1)%4];
 $('#back').href='#'+prev.id;$('#back').textContent='← '+prev.name;
 $('#forward').href='#'+next.id;$('#forward').textContent=next.name+' →';
 window.scrollTo(0,0);
 main.querySelectorAll('.eyeline,h1,.summary,.ink').forEach((el,j)=>animate(el,[{opacity:0,transform:j===3?'translate(-20px,15px) rotate(-8deg)':'translateY(16px)'},{opacity:1,transform:'none'}],630,j*72));
 animate($('figure'),[{opacity:0,transform:'translate('+((i<last?-1:1)*22)+'px,14px) scale(.972)'},{opacity:1,transform:'none'}],700,65);
}
$('#sky').innerHTML=works.map(w=>'<i style="--a:'+w.tint[0]+';--b:'+w.tint[1]+'"></i>').join('');
window.addEventListener('resize',mark);
window.addEventListener('hashchange',render);
document.addEventListener('keydown',e=>{
 if(e.target.tagName==='VIDEO'||e.altKey||e.metaKey)return;
 if(e.key==='ArrowRight'||e.key==='ArrowLeft')move(e.key==='ArrowRight'?1:-1);
});
render();
