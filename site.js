// A small pixel-art skyline drawn at the current aspect ratio.
function skyline(){
 const canvas=document.querySelector('#city');
 const w=canvas.width=Math.round(canvas.clientWidth/2.5),h=canvas.height=Math.round(canvas.clientHeight/2.5);
 const ctx=canvas.getContext('2d');
 let seed=7093;
 function random(){seed=seed*16807%2147483647;return seed/2147483647}
 function rect(x,y,a,b,c){ctx.fillStyle=c;ctx.fillRect(Math.round(x),Math.round(y),Math.round(a),Math.round(b))}
 function line(x,y,x2,y2,c){const steps=Math.ceil(Math.max(Math.abs(x2-x),Math.abs(y2-y)));for(let i=0;i<=steps;i++)rect(x+(x2-x)*i/steps,y+(y2-y)*i/steps,1,1,c)}
 const grad=ctx.createLinearGradient(0,0,0,h);
 [[0,'#070e22'],[.33,'#101c42'],[.62,'#213268'],[.78,'#52447c'],[.88,'#ca617f'],[1,'#0a1127']].forEach(([a,c])=>grad.addColorStop(a,c));
 ctx.fillStyle=grad;ctx.fillRect(0,0,w,h);
 for(let i=0;i<w*h/290;i++){
  let x=random()*w,y=random()*h*.76;
  if((w>328 && x>w*.088 && x<w*.48 && y>h*.085 && y<h*.65)||
     (w<=328 && x>w*.08 && x<w*.92 && y>h*.036 && y<h*.39)) continue;
  const color=['#4c6397','#5875ae','#93aedc','#394d80','#7d9fd5'][i%5];
  rect(x,y,1,1,color);
  if(i%27===0){rect(x-1,y,3,1,color);rect(x,y-1,1,3,color);rect(x,y,1,1,'#ffffff')}
 }
 for(let k=0;k<24;k++){
  const x=random()*w,y=(.48+random()*.36)*h;
  for(let j=0;j<12;j++){rect(x+(random()-.5)*68,y+random()*6,random()*42+4,1+random()*3,'#8193f215')}
 }
 for(let j=0;j<3;j++){
  let x=-8;
  while(x<w){
   const bw=4+Math.floor(random()*(10+j*5)),bh=3+Math.floor(random()*(j===2?31:20)),y=Math.round(h-((2-j)*9+bh));
   const wall=['#323560','#1b264c','#0d1731'][j];
   rect(x,y,bw,h-y,wall);
   rect(x,y,bw,1,['#72618b','#514572','#303660'][j]);
   if(random()<.6){rect(x+2,y-3,bw*.4,3,wall);rect(x+3,y-6,1,5,wall)}
   if(random()<.14){rect(x+3,y-9,1,9,wall);rect(x+3,y-10,1,1,'#ff6658')}
   for(let row=y+3;row<h;row+=3){
    for(let col=x+2;col<x+bw-1;col+=3){
     if(random()<.5)rect(col,row,random()<.6?1:2,1,random()<.37?['#b78289','#ffa879','#ffd188'][j]:['#565786','#4668a5','#297baa'][j])
    }
   }
   x+=bw+Math.floor(random()*2)
  }
 }
 function tower(x,y,s){
  const c='#171d40',lit='#fe925c';
  for(let i=-1;i<=1;i+=2){
   for(let j=0;j<=s;j++){
    let width=(j/s)**2*13;
    rect(x+i*width-1,y+j,3,2,c);
    if(j>6&&j%2===1)rect(x+i*width,y+j,1,1,lit)
   }
  }
  rect(x,y-10,1,12,c);rect(x,y-11,1,1,'#ff5c55');
  for(let j=1;j<=3;j++){
   let yp=y+Math.round(s*j/4),a=j*j+2;
   rect(x-a,yp,2*a,4,c);rect(x-a,yp+1,2*a,1,lit)
  }
 }
 if(w>340)tower(Math.round(w*.506),h-63,53);
 const fade=ctx.createLinearGradient(0,h-28,0,h);
 fade.addColorStop(0,'#090f2200');fade.addColorStop(.7,'#090f22e0');fade.addColorStop(1,'#090f22');
 ctx.fillStyle=fade;ctx.fillRect(0,h-28,w,28);
}
skyline();
new ResizeObserver(skyline).observe(document.querySelector('.hero'));
const $=s=>document.querySelector(s);
const dialog=$('dialog'),strip=$('.strip'),shots=[...strip.querySelectorAll('button')],menu=$('.hamb');
let active=0;
const order=i=>String(i).padStart(2,'0');
function select(index){
 active=(shots.length+index)%shots.length;
 const item=shots[active],img=item.querySelector('img');
 for(const shot of shots)shot.setAttribute('aria-pressed',String(shot===item));
 for(const frame of [$('#frame'),$('#large')]){frame.src=img.src;frame.alt=img.alt}
 $('#caption').textContent=img.alt;
 $('#position').textContent=order(active+1)+' / '+order(shots.length);
 $('#counter').firstChild.textContent=order(active+1)+' ';
 const offset=item.getBoundingClientRect().left-strip.getBoundingClientRect().left;
 if(offset<0||offset+item.offsetWidth>strip.clientWidth+1){
  strip.scrollLeft+=offset-(strip.clientWidth-item.offsetWidth)/2
 }
}
function enlarge(){select(active);dialog.showModal();document.body.style.overflow='hidden'}
function toggle(open){menu.setAttribute('aria-expanded',String(open));menu.setAttribute('aria-label',open?'메뉴 닫기':'메뉴 열기');$('#nav').classList.toggle('open',open)}
shots.forEach((shot,i)=>shot.addEventListener('click',()=>{select(i);enlarge()}));
document.querySelectorAll('.next,.prev').forEach(b=>b.addEventListener('click',()=>select(active+(b.classList.contains('next')?1:-1))));
$('#watch').onclick=enlarge;$('#closeBtn').onclick=()=>dialog.close();
dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close()});
dialog.addEventListener('close',()=>document.body.style.overflow='');
menu.onclick=()=>toggle(menu.getAttribute('aria-expanded')!=='true');
document.addEventListener('click',e=>{if(!menu.contains(e.target))toggle(false)});
document.addEventListener('keydown',e=>{
 if(e.key==='Escape')toggle(false);
 if(dialog.open||e.target.closest('#screens')){
  if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();select(active+(e.key==='ArrowRight'?1:-1))}
 }
});
let start;
$('#large').addEventListener('touchstart',e=>{start=e.changedTouches[0].clientX},{passive:true});
$('#large').addEventListener('touchend',e=>{const d=e.changedTouches[0].clientX-start;if(Math.abs(d)>45)select(active+(d<0?1:-1))},{passive:true});
document.querySelectorAll('.hash button').forEach(button=>{
 const code=button.closest('.hash').querySelector('code');
 const notice=button.closest('.sources,details').querySelector('.notice');
 const label=button.closest('.track')?.querySelector('b').textContent||'ZIP';
 button.onclick=async()=>{
  try{
   await navigator.clipboard.writeText(code.textContent);
   notice.textContent=label+'의 SHA-256을 복사했습니다.';
  }catch{
   const r=document.createRange();r.selectNodeContents(code);
   const sel=window.getSelection();sel.removeAllRanges();sel.addRange(r);
   notice.textContent=label+'의 선택된 값을 직접 복사하세요.';
  }
 };
});
function openLinkedFaq(){
 if(location.hash==='#emulator-help')$('#emulator-help').open=true;
}
window.addEventListener('hashchange',openLinkedFaq);
document.querySelectorAll('a[href="#emulator-help"]').forEach(link=>{
 link.addEventListener('click',()=>{$('#emulator-help').open=true});
});
openLinkedFaq();
select(0);
