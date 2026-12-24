
document.getElementById('bannerMount').innerHTML = `
<section id="banner"><div class="wrap"><div class="grid">
  <div>
    <span class="pill">${BANNER.badge}</span>
    <h1>${BANNER.name.split(' ').slice(0,-1).join(' ')} <span class="grad">${BANNER.name.split(' ').slice(-1)}</span></h1>
    <div class="role"><span id="roleTxt"></span><span class="cur">|</span></div>
    <p class="tag">${BANNER.tagline}</p>
    <div class="cta">
      <a class="btn" href="#projects"><i class="fas fa-layer-group"></i> My Projects</a>
      <a class="btn ghost" href="${BANNER.whatsapp}" target="_blank" rel="noopener"><i class="fab fa-whatsapp"></i> WhatsApp Karein</a>
    </div>
    <div class="stats">${BANNER.stats.map(s=>`<div class="stat"><b>${s.num}</b><span>${s.label}</span></div>`).join('')}</div>
  </div>
  <div class="photoBox"><img src="${BANNER.photo}" alt="${BANNER.name}">
    <div class="loc"><i class="fas fa-location-dot"></i> ${BANNER.location}</div></div>
</div><div class="scrollDown">NEECHE DEKHEIN<br><i class="fas fa-chevron-down"></i></div></div></section>`;
// typing roles
(function(){const el=document.getElementById('roleTxt');let r=0,c=0,del=false;
 (function tick(){const word=BANNER.roles[r];
  el.textContent=word.slice(0,c);
  if(!del){c++; if(c>word.length){del=true; return setTimeout(tick,1500);}}
  else{c--; if(c===0){del=false; r=(r+1)%BANNER.roles.length;}}
  setTimeout(tick, del?38:78);})();})();
