(() => {
 const gallery=document.querySelector('.studio-gallery'),track=gallery.querySelector('.studio-track');
 const slides=[...track.querySelectorAll('.studio-slide')],pause=gallery.querySelector('[data-gallery="pause"]');
 const dialog=document.querySelector('.photo-dialog'),large=dialog.querySelector('img');
 const motion=window.matchMedia('(prefers-reduced-motion: reduce)');
 let paused=motion.matches,hover=false,focused=false,inView=false,timer=null;
 const showState=()=>{pause.textContent=window.MokshaI18n.t(paused?'play':'pause');pause.setAttribute('aria-label',window.MokshaI18n.t(paused?'play-carousel':'pause-carousel'));pause.setAttribute('aria-pressed',String(paused));};
 const step=()=>slides.length>1?slides[1].offsetLeft-slides[0].offsetLeft:track.clientWidth;
 const move=direction=>{
  const max=track.scrollWidth-track.clientWidth;
  let target=Math.round(track.scrollLeft/step())*step()+direction*step();
  if(direction>0&&track.scrollLeft>=max-3) target=0;
  if(direction<0&&track.scrollLeft<=3) target=max;
  track.scrollTo({left:Math.max(0,Math.min(max,target)),behavior:motion.matches?'instant':'smooth'});
 };
 const schedule=()=>{clearInterval(timer);timer=null;if(!paused&&!hover&&!focused&&inView&&!document.hidden&&!dialog.open)timer=setInterval(()=>move(1),3000);};
 gallery.querySelector('[data-gallery="prev"]').addEventListener('click',()=>{move(-1);schedule();});
 gallery.querySelector('[data-gallery="next"]').addEventListener('click',()=>{move(1);schedule();});
 pause.addEventListener('click',()=>{paused=!paused;showState();schedule();});
 gallery.addEventListener('pointerenter',event=>{if(event.pointerType==='mouse'){hover=true;schedule();}});
 gallery.addEventListener('pointerleave',()=>{hover=false;schedule();});
 gallery.addEventListener('focusin',event=>{focused=event.target.matches(':focus-visible');schedule();});
 gallery.addEventListener('focusout',event=>{focused=gallery.contains(event.relatedTarget)&&event.relatedTarget.matches(':focus-visible');schedule();});
 track.addEventListener('keydown',event=>{if(event.key==='ArrowRight'||event.key==='ArrowLeft'){event.preventDefault();move(event.key==='ArrowRight'?1:-1);schedule();}});
 gallery.addEventListener('pointerdown',()=>{focused=false;clearInterval(timer);timer=null;});
 gallery.addEventListener('pointerup',schedule);gallery.addEventListener('pointercancel',schedule);
 document.addEventListener('visibilitychange',schedule);
 if('IntersectionObserver' in window){new IntersectionObserver(entries=>{inView=entries[0].isIntersecting;schedule();},{threshold:.15}).observe(gallery);}else{inView=true;}
 slides.forEach(slide=>slide.addEventListener('click',()=>{const image=slide.querySelector('img');large.src=image.src;large.alt=image.alt;dialog.showModal();schedule();}));
 dialog.querySelector('.photo-close').addEventListener('click',()=>dialog.close());
 dialog.addEventListener('click',event=>{if(event.target===dialog){const r=dialog.getBoundingClientRect();if(event.clientX<r.left||event.clientX>r.right||event.clientY<r.top||event.clientY>r.bottom)dialog.close();}});
 dialog.addEventListener('close',schedule);
 motion.addEventListener('change',()=>{if(motion.matches){paused=true;showState();schedule();}});
 document.addEventListener('moksha:languagechange',()=>{showState();if(dialog.open){const source=slides.map(slide=>slide.querySelector('img')).find(img=>img.src===large.src);if(source)large.alt=source.alt;}});
 showState();schedule();
})();
