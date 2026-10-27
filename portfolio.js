// Replace these defaults with your public portfolio details.
const defaults = {
  name: 'Balaji Sundarraj',
  headline: 'Cybersecurity Enthusiast | Linux & Networking | C & Python | Learning by building.',
  bio: "I'm curious about how systems work and how to make them more secure. I'm building my foundation in cybersecurity, networking, Linux, and programming through hands-on practice. My learning includes exploring network traffic with Wireshark, practicing web security in local labs, and writing small programs in C and Python. This portfolio is a place to share my learning, document experiments, and turn ideas into practical projects.",
  email: '',
  github: '',
  linkedin: '',
  x: '',
  youtube: '',
  instagram: '',
  calendar: '',
  photo: ''
};
const projects=[
{title:'Network Traffic Analysis',image:'network',description:'Exploring packet captures to understand DNS, HTTP, and the conversations happening across a network.',tags:['Wireshark','Networking'],body:'A practice project for learning to read packet captures and explain network behavior. Start with a capture from your own lab and build a clear record of what you find.',steps:['Review endpoints, protocol hierarchy, and conversations.','Filter DNS, HTTP, TLS, and SMB traffic.','Document unusual activity and the evidence behind each observation.'],url:'https://www.wireshark.org/docs/',resource:'Wireshark documentation'},
{title:'Web Security Lab',image:'security',description:'A local environment for practicing web security concepts with DVWA and Burp Suite.',tags:['Burp Suite','DVWA'],body:'A learning project using deliberately vulnerable applications in an isolated, authorized lab. The goal is to understand how requests work and how common weaknesses can be prevented.',steps:['Run DVWA locally in an isolated practice environment.','Inspect and replay your own application requests.','Write down the root cause and defensive fix for each lesson.'],url:'https://portswigger.net/web-security',resource:'Web Security Academy'},
{title:'Linux Learning Lab',image:'linux',description:'Building confidence with terminal commands, permissions, processes, and everyday troubleshooting.',tags:['Linux','Command Line'],body:'A collection of repeatable Linux exercises. Keep a command notebook, explain each option, and document what changed after every experiment.',steps:['Explore files, permissions, users, and groups.','Inspect running processes, services, and logs.','Document a troubleshooting problem and the steps that solved it.'],url:'https://ubuntu.com/tutorials/command-line-for-beginners',resource:'Linux command line tutorial'},
{title:'C Programming & GDB',image:'debug',description:'Small programs for understanding pointers, memory addresses, static variables, and debugging.',tags:['C','GDB'],body:'A practice collection focused on understanding what a C program actually does. Compare predictions with debugger output and explain any differences.',steps:['Compile a small program with debug symbols.','Set breakpoints and inspect variables and memory.','Step through a loop and trace how state changes.'],url:'https://sourceware.org/gdb/current/onlinedocs/gdb/',resource:'GDB manual'},
{title:'Python CLI Exercises',image:'python',description:'Simple command-line challenges for practicing lists, comparisons, loops, and clear output.',tags:['Python','Problem Solving'],body:'A learning collection of small Python programs, starting with counting daily temperature increases from command-line inputs.',steps:['Convert command-line arguments into integer values.','Compare each value with the value immediately before it.','Check increasing, decreasing, equal, and negative temperatures.'],url:'https://docs.python.org/3/tutorial/',resource:'Python tutorial'},
{title:'Interactive Web Projects',image:'web',description:'Bringing HTML, CSS, and JavaScript together through small interactive pages.',tags:['HTML','CSS','JavaScript'],body:'A place to practice frontend fundamentals with useful small projects, starting with an interactive multiplication table.',steps:['Create an accessible number input and generate button.','Render a multiplication table using JavaScript.','Add input validation and responsive styles.'],url:'https://developer.mozilla.org/en-US/docs/Learn_web_development',resource:'Learn web development'}
];
const $=s=>document.querySelector(s);
// Read profile details directly from the source so manual edits always take effect.
const profile={...defaults};
function applyProfile() {
  $('#name').textContent=profile.name;
  $('#headline').textContent=profile.headline;
  $('#bio').textContent=profile.bio;
  $('#footer-name').textContent=profile.name;
  document.title=profile.name;
  $('.avatar').setAttribute('aria-label',profile.name);
  $('#initials').textContent=profile.name.split(' ').map(n=>n[0]).slice(0,2).join('').toUpperCase();
  $('#initials').hidden=!!profile.photo;
  $('#portrait').hidden=!profile.photo;
  $('#portrait').alt=profile.name+' profile photograph';
  if(profile.photo) $('#portrait').src=profile.photo;
}
applyProfile();
const arrow='<svg viewBox="0 0 24 24"><path d="M7 17 17 7M7 7h10v10"/></svg>';
$('#project-grid').innerHTML=projects.map((p,i)=>`<button class="project-card" data-project="${i}" aria-label="View ${p.title}"><img src="assets/${p.image}.svg" alt="${p.title} project illustration" loading="lazy"><span class="project-copy"><h3>${p.title}</h3><p>${p.description}</p><span class="project-meta">${p.tags.map(t=>`<span>${t}</span>`).join('')}</span><span class="project-more">Practice project · Explore ${arrow}</span></span></button>`).join('');
for(const card of document.querySelectorAll('[data-project]'))card.addEventListener('click',()=>{const p=projects[card.dataset.project];$('#project-content').innerHTML=`<span class="section-label">Practice project</span><h2>${p.title}</h2><img src="assets/${p.image}.svg" alt="${p.title} illustration"><p>${p.body}</p><h3>Learning approach</h3><ol>${p.steps.map(s=>`<li>${s}</li>`).join('')}</ol><a class="resource" href="${p.url}" target="_blank" rel="noopener noreferrer">${p.resource} ↗</a>`;$('#project-dialog').showModal()});
for(const d of document.querySelectorAll('dialog')){d.querySelector('.close').addEventListener('click',()=>d.close());d.addEventListener('click',e=>{if(e.target===d){const r=d.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)d.close()}})}
function themeLabel(){const dark=document.documentElement.dataset.theme==='dark';$('#theme').setAttribute('aria-label',dark?'Switch to light theme':'Switch to dark theme');document.querySelector('meta[name="theme-color"]').content=dark?'#09090b':'#ffffff'}themeLabel();$('#theme').addEventListener('click',()=>{document.documentElement.dataset.theme=document.documentElement.dataset.theme==='dark'?'light':'dark';try{localStorage.setItem('portfolio-theme',document.documentElement.dataset.theme)}catch(e){}themeLabel()});
const audio=$('#audio');async function toggleAudio(){try{if(audio.paused)await audio.play();else audio.pause()}catch(e){toast('Music could not load. Please try again.')}}$('#play').addEventListener('click',toggleAudio);$('#play-label').addEventListener('click',toggleAudio);function syncMusic(){const playing=!audio.paused;$('#play').innerHTML=playing?'<svg viewBox="0 0 24 24"><path d="M8 5v14M16 5v14" stroke-width="4"/></svg>':'<svg viewBox="0 0 24 24"><path d="m9 5 11 7-11 7Z" fill="currentColor" stroke="none"/></svg>';$('#play').setAttribute('aria-label',playing?'Pause music':'Play music');$('#play-status').textContent=playing?'Now playing':'Paused';$('.music-player').classList.toggle('is-playing',playing);$('#play').setAttribute('aria-pressed',String(playing));$('#play-label').textContent=playing?'Pause Song Ⅱ':'Play Song ▶'}audio.addEventListener('play',syncMusic);audio.addEventListener('pause',syncMusic);audio.volume=.35;
let toastTimer;function toast(message){$('#toast').textContent=message;$('#toast').classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>$('#toast').classList.remove('show'),4000)}
function safeURL(value){try{const u=new URL(value);return u.protocol==='https:'||u.protocol==='http:'?u.href:''}catch(e){return ''}}
for(const el of document.querySelectorAll('[data-social]'))el.addEventListener('click',()=>{const url=safeURL(profile[el.dataset.social]);if(url)window.open(url,'_blank','noopener,noreferrer');else{toast('This link is coming soon.')}});
$('#contact-link').addEventListener('click',()=>{if(profile.email)location.href='mailto:'+encodeURIComponent(profile.email);else if(safeURL(profile.linkedin))window.open(safeURL(profile.linkedin),'_blank','noopener,noreferrer');else{toast('Contact details are coming soon.')}});
// Pointer-distance magnification, with the same spring parameters as the reference.
// Touch keeps stable 44px targets. A press receives feedback without moving links.
(function initDock(){
 const dock=document.querySelector('.dock');
 const items=Array.from(dock.querySelectorAll('a, button'),control=>{
  const wrapper=control.closest('.dock-item')||document.createElement('div');wrapper.className='dock-item';
  if(control.parentElement!==wrapper){control.before(wrapper);wrapper.append(control);}
  control.addEventListener('pointerdown',event=>{if(event.pointerType==='touch'){wrapper.classList.remove('is-pressed');requestAnimationFrame(()=>wrapper.classList.add('is-pressed'))}});
  control.addEventListener('animationend',()=>wrapper.classList.remove('is-pressed'));
  return {wrapper,control,size:40,velocity:0,target:40};
 });
 const fine=matchMedia('(hover: hover) and (pointer: fine)');
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 let frame=0,lastTime=0,base=40;
 function reset(){cancelAnimationFrame(frame);frame=0;lastTime=0;base=fine.matches&&innerWidth>=420?40:44;for(const item of items){item.size=item.target=base;item.velocity=0;item.wrapper.style.removeProperty('width');item.wrapper.style.removeProperty('height')}}
 function animate(now){
  const elapsed=lastTime?Math.min((now-lastTime)/1000,.032):1/60;lastTime=now;
  const steps=Math.ceil(elapsed/(1/240)),dt=elapsed/steps;let moving=false;
  for(const item of items){
   if(reduced.matches){item.size=item.target;item.velocity=0}else for(let step=0;step<steps;step++){
    const force=(item.target-item.size)*150-item.velocity*12;
    item.velocity+=force/.1*dt;item.size+=item.velocity*dt;
   }
   if(Math.abs(item.target-item.size)<.01&&Math.abs(item.velocity)<.01){item.size=item.target;item.velocity=0}else moving=true;
   item.wrapper.style.width=item.size.toFixed(3)+'px';item.wrapper.style.height=item.size.toFixed(3)+'px';
  }
  if(moving)frame=requestAnimationFrame(animate);else{frame=0;lastTime=0}
 }
 function start(){if(!frame)frame=requestAnimationFrame(animate)}
 function magnify(clientX){
  if(!fine.matches||innerWidth<420)return;
  let extra=0,visible=items.filter(i=>i.wrapper.offsetParent!==null);
  for(const item of visible){const r=item.wrapper.getBoundingClientRect();const proximity=Math.max(0,1-Math.abs(clientX-(r.left+r.width/2))/140);item.target=base+20*proximity;extra+=item.target-base}
  // Preserve the full dock inside narrow viewports, including when using a mouse.
  const currentExtra=visible.reduce((n,item)=>n+item.size-base,0);
  const baseWidth=dock.getBoundingClientRect().width-currentExtra;
  const budget=Math.max(0,document.documentElement.clientWidth-24-baseWidth);
  if(extra>budget)for(const item of visible)item.target=base+(item.target-base)*(budget/extra);
  start();
 }
 function settle(){for(const item of items)item.target=base;start()}
 dock.addEventListener('pointermove',event=>{if(event.pointerType!=='touch')magnify(event.clientX)});
 dock.addEventListener('pointerleave',settle);
 dock.addEventListener('pointercancel',settle);
 dock.addEventListener('focusin',event=>{if(event.target.matches(':focus-visible')){const r=event.target.getBoundingClientRect();magnify(r.left+r.width/2)}});
 dock.addEventListener('focusout',()=>queueMicrotask(()=>{if(!dock.matches(':hover')&&!dock.contains(document.activeElement))settle()}));
 window.addEventListener('blur',settle);
 window.addEventListener('resize',reset,{passive:true});fine.addEventListener('change',reset);reduced.addEventListener('change',reset);
 reset();
})();
