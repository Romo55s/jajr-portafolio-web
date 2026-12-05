import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
gsap.registerPlugin(ScrollTrigger);
const motion=gsap.matchMedia();
motion.add('(prefers-reduced-motion: no-preference)',()=>{
  const shell=document.querySelector<HTMLElement>('.direction-shell');
  const pose=shell?.dataset.direction??'galeria';
  const motionStyle: Record<string,{x:number;y:number;clip:string;duration:number}> ={
    orbita:{x:0,y:9,clip:'inset(7% 3% 7% 3% round 32px)',duration:.55},
    galeria:{x:0,y:24,clip:'inset(0% 0% 18% 0% round 12px)',duration:.72},
    firma:{x:0,y:8,clip:'inset(4% 4% 4% 4% round 22px)',duration:.57},
    plano:{x:11,y:0,clip:'inset(0% 14% 0% 0% round 1px)',duration:.49},
    lienzo:{x:0,y:16,clip:'inset(9% 2% 5% 2% round 22px)',duration:.66},
    retrato:{x:-11,y:0,clip:'inset(0% 0% 0% 12% round 1px)',duration:.63},
    secuencia:{x:0,y:19,clip:'inset(0% 0% 9% 0% round 5px)',duration:.7},
  };
  const feel=motionStyle[pose]??motionStyle.galeria;
  const hero=document.querySelector('[data-hero]');
  if(hero){const targets=[...hero.querySelectorAll('[data-reveal]')].filter(el=>!el.parentElement?.closest('[data-reveal]')).slice(0,9);
    gsap.from(targets,{x:feel.x,y:feel.y,opacity:.5,duration:feel.duration,stagger:.065,ease:'power3.out',clearProps:'transform,opacity'});}
  const sign=document.querySelector<HTMLElement>('[data-signature]');
  const replay=()=>{
    if(!sign)return;
    sign.classList.remove('is-signing');void sign.offsetWidth;sign.classList.add('is-signing');
  };
  const signatureButton=sign?.querySelector('[data-replay-signature]');
  signatureButton?.addEventListener('click',replay);
  if(sign)ScrollTrigger.create({trigger:sign,start:'top 95%',once:true,onEnter:replay});
  if(hero && hero.getBoundingClientRect().top<window.innerHeight)	replay();
  const line=document.querySelector('.ink-line');
  if(line)gsap.fromTo(line,{scaleX:.05},{scaleX:1,duration:.62,ease:'power3.out'});
  for(const shot of document.querySelectorAll('.project-shot')){
    const image=shot.querySelector('img');
    if(!image)continue;
    ScrollTrigger.create({trigger:shot,start:'top 92%',once:true,onEnter:()=>gsap.fromTo(shot,{clipPath:feel.clip},{clipPath:'inset(0% 0% 0% 0% round 0px)',ease:'power3.out',duration:feel.duration,clearProps:'clipPath'})});
  }
  for(const block of document.querySelectorAll('.service,.process-step,.story-head')){
    ScrollTrigger.create({trigger:block,start:'top 93%',once:true,onEnter:()=>gsap.from(block,{y:Math.min(feel.y+7,20),opacity:.7,duration:.47,ease:'power2.out',clearProps:'transform,opacity'})});
  }
  return ()=>signatureButton?.removeEventListener('click',replay);
});
motion.add('(min-width: 801px) and (prefers-reduced-motion: no-preference)',()=>{
 const story=document.querySelector<HTMLElement>('[data-story]');
 if(!story)return;
 const frames=[...story.querySelectorAll<HTMLElement>('[data-story-frame]')];
 const chapters=[...story.querySelectorAll<HTMLElement>('[data-story-chapter]')];
 const meter=story.querySelector('[data-story-meter]');
 const status=story.querySelector('[data-story-status]');
 if(!frames.length||!meter)return;
 story.dataset.storyReady='true';
 frames.forEach(frame=>{const img=frame.querySelector('img');if(img)img.loading='eager';});
 let active=0;
 const select=(i:number)=>{
    if(i===active)return;
    frames.forEach((frame,index)=>{frame.classList.toggle('is-current',index===i);gsap.killTweensOf(frame);});
    const shown=frames[i];
    gsap.fromTo(shown,{opacity:.74,clipPath:'inset(0% 0% 12% 0%)'},{opacity:1,clipPath:'inset(0% 0% 0% 0%)',duration:.43,ease:'power2.out',clearProps:'opacity,clipPath'});
    if(status)status.textContent=String(i+1).padStart(2,'0')+' / '+String(frames.length).padStart(2,'0');
    active=i;
 };
 chapters.forEach((chapter,i)=>ScrollTrigger.create({trigger:chapter,start:'top 57%',onEnter:()=>select(i),onEnterBack:()=>select(i)}));
 gsap.to(meter,{scaleX:1,ease:'none',scrollTrigger:{trigger:story,start:'top 55%',end:'bottom 55%',scrub:.24}});
 return ()=>{delete story.dataset.storyReady;frames.forEach((frame,i)=>frame.classList.toggle('is-current',i===0));if(status)status.textContent='01 / '+String(frames.length).padStart(2,'0');};
});
