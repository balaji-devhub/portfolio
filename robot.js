// One six-second greeting above the music player when it first comes into view.
(()=>{
 const stage=document.querySelector('.robot-stage');if(!stage)return;
 const robot=stage.querySelector('.robot-companion'),peek=stage.querySelector('.robot-peek');
 const reduced=matchMedia('(prefers-reduced-motion:reduce)').matches;
 async function run(){
  await Promise.all(document.querySelector('.music').getAnimations().map(a=>a.finished.catch(()=>{})));
  try{await Promise.all([...stage.querySelectorAll('img')].map(i=>i.decode()))}catch{stage.remove();return}
  const narrow=innerWidth<600,w=stage.clientWidth,y=stage.clientHeight-(narrow?83:95),stop=Math.max(15,w-(narrow?90:110)),outside=w+25;
  robot.hidden=false;robot.style.transform=`translate(${outside}px,${y}px)`;peek.style.top=(y+6)+'px';
  const cleanup=()=>{stage.getAnimations({subtree:true}).forEach(a=>a.cancel());stage.remove()};
  const deadline=setTimeout(cleanup,6000);
  if(reduced){robot.className='robot-companion say-hi';robot.style.transform=`translate(${stop}px,${y}px)`;return}
  const move=async(el,frames,duration,easing='linear')=>{if(!stage.isConnected)return;try{await el.animate(frames,{duration,easing,fill:'forwards'}).finished}catch{}};
  robot.className='robot-companion walking face-left';robot.dataset.state='walking-in';
  await move(robot,[{transform:`translate(${outside}px,${y}px)`},{transform:`translate(${stop}px,${y}px)`}],1400);
  robot.className='robot-companion say-hi face-left';robot.dataset.state='standing';
  await move(robot,[{transform:`translate(${stop}px,${y}px)`},{transform:`translate(${stop}px,${y}px)`}],1000);
  robot.className='robot-companion face-left';robot.dataset.state='jump-turn';
  setTimeout(()=>{if(stage.isConnected)robot.className='robot-companion face-right'},300);
  await move(robot,[{transform:`translate(${stop}px,${y}px)`},{transform:`translate(${stop}px,${y-24}px)`,offset:.48},{transform:`translate(${stop}px,${y}px)`}],600,'cubic-bezier(.35,0,.65,1)');
  robot.className='robot-companion walking face-right';robot.dataset.state='walking-away';
  await move(robot,[{transform:`translate(${stop}px,${y}px)`},{transform:`translate(${outside}px,${y}px)`}],1200);robot.hidden=true;
  if(!stage.isConnected)return;peek.hidden=false;peek.dataset.state='half-body-peek';
  await move(peek,[{transform:'translateX(0)'},{transform:'translateX(-70px)'}],500,'ease-out');
  await move(peek,[{transform:'translateX(-70px)'},{transform:'translateX(-75px)',offset:.5},{transform:'translateX(-70px)'}],800,'ease-in-out');
  await move(peek,[{transform:'translateX(-70px)'},{transform:'translateX(8px)'}],500,'ease-in');
  clearTimeout(deadline);if(stage.isConnected)cleanup();
 }
 const observer=new IntersectionObserver(entries=>{if(entries.some(e=>e.isIntersecting)){observer.disconnect();run()}},{threshold:.2});observer.observe(document.querySelector('#player'));
})();
