const menuBtn=document.getElementById('menuBtn');
const navLinks=document.getElementById('navLinks');
menuBtn.addEventListener('click',()=>{const open=navLinks.classList.toggle('open');menuBtn.setAttribute('aria-expanded',String(open));menuBtn.textContent=open?'×':'☰';});
document.querySelectorAll('.nav-links a').forEach(link=>link.addEventListener('click',()=>{navLinks.classList.remove('open');menuBtn.setAttribute('aria-expanded','false');menuBtn.textContent='☰';}));

// Scroll reveal + animated skill bars
const revealObserver=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('visible');revealObserver.unobserve(entry.target);}}),{threshold:.12});
document.querySelectorAll('.reveal').forEach(el=>revealObserver.observe(el));

// Rotating role text
const roles=['DATA SCIENCE STUDENT','ASPIRING DATA ANALYST','DASHBOARD BUILDER'];
const roleNode=document.getElementById('typedRole');let roleIndex=0,charIndex=roles[0].length,deleting=true;
function typeRole(){const current=roles[roleIndex];if(deleting){charIndex--;roleNode.textContent=current.slice(0,charIndex);if(charIndex<=0){deleting=false;roleIndex=(roleIndex+1)%roles.length;}}else{const next=roles[roleIndex];charIndex++;roleNode.textContent=next.slice(0,charIndex);if(charIndex>=next.length){deleting=true;setTimeout(typeRole,1450);return;}}setTimeout(typeRole,deleting?45:85);}setTimeout(typeRole,1600);

// Subtle mouse-follow glow
const glow=document.getElementById('cursorGlow');window.addEventListener('pointermove',e=>{glow.style.left=e.clientX+'px';glow.style.top=e.clientY+'px';},{passive:true});

// Neural-network particle field inspired by the supplied visual reference
const canvas=document.getElementById('networkCanvas');const ctx=canvas.getContext('2d');let particles=[],w=0,h=0,raf;
function resizeCanvas(){const dpr=Math.min(window.devicePixelRatio||1,2);w=canvas.clientWidth;h=canvas.clientHeight;canvas.width=w*dpr;canvas.height=h*dpr;ctx.setTransform(dpr,0,0,dpr,0,0);const count=Math.min(105,Math.floor(w/10));particles=Array.from({length:count},()=>({x:Math.random()*w,y:Math.random()*h,vx:(Math.random()-.5)*.34,vy:(Math.random()-.5)*.34,r:Math.random()*1.6+.5}));}
function drawNetwork(){ctx.clearRect(0,0,w,h);for(let i=0;i<particles.length;i++){const p=particles[i];p.x+=p.vx;p.y+=p.vy;if(p.x<0||p.x>w)p.vx*=-1;if(p.y<0||p.y>h)p.vy*=-1;for(let j=i+1;j<particles.length;j++){const q=particles[j],dx=p.x-q.x,dy=p.y-q.y,d=Math.hypot(dx,dy);if(d<115){ctx.strokeStyle=`rgba(83,181,255,${(1-d/115)*.23})`;ctx.lineWidth=.65;ctx.beginPath();ctx.moveTo(p.x,p.y);ctx.lineTo(q.x,q.y);ctx.stroke();}}ctx.fillStyle='rgba(125,211,255,.72)';ctx.beginPath();ctx.arc(p.x,p.y,p.r,0,Math.PI*2);ctx.fill();}raf=requestAnimationFrame(drawNetwork);}
const reduceMotion=window.matchMedia('(prefers-reduced-motion: reduce)').matches;if(!reduceMotion){resizeCanvas();drawNetwork();window.addEventListener('resize',resizeCanvas);document.addEventListener('visibilitychange',()=>{if(document.hidden)cancelAnimationFrame(raf);else drawNetwork();});}
document.getElementById('year').textContent=new Date().getFullYear();
