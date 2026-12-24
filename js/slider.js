
/* Auto-slide engine: cards ko khud slide karta hai, chahe
   jitne marzi add karein. Hover / touch / drag par ruk jata hai. */
function makeSlider(id, speed){
  const box=document.getElementById(id); if(!box) return;
  const track=box.querySelector('.track');
  track.innerHTML += track.innerHTML;           // loop ke liye copy
  let paused=false, down=false, startX=0, startScroll=0;
  box.addEventListener('pointerenter',()=>paused=true);
  box.addEventListener('pointerleave',()=>{paused=false;down=false});
  box.addEventListener('pointerdown',e=>{down=true;startX=e.clientX;startScroll=box.scrollLeft});
  window.addEventListener('pointermove',e=>{if(down) box.scrollLeft=startScroll-(e.clientX-startX)});
  window.addEventListener('pointerup',()=>down=false);
  box.addEventListener('touchstart',()=>paused=true,{passive:true});
  box.addEventListener('touchend',()=>setTimeout(()=>paused=false,2500),{passive:true});
  (function step(){
    if(!paused && !down){
      box.scrollLeft += speed;
      const half = track.scrollWidth/2;
      if(box.scrollLeft >= half) box.scrollLeft -= half;
      if(box.scrollLeft < 0) box.scrollLeft += half;
    }
    requestAnimationFrame(step);
  })();
}
