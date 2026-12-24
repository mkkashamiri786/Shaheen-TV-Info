
document.getElementById('toolsMount').innerHTML = `
<section id="tools"><div class="head reveal">
  <div class="script">Our</div><h2>Our Tools</h2>
  <p>Mere banaye hue tools — slider mein slide hote hue</p><div class="line"></div></div>
  <div class="slider" id="toolsSlider"><div class="track">
  ${TOOLS.map(t=>`<article class="card" style="--c:${t.color}">
    <div class="ic"><i class="${t.icon}"></i></div><h3>${t.name}</h3><p>${t.detail}</p>
    ${t.link?`<a class="btn" href="${t.link}" target="_blank" rel="noopener">Tool Kholein <i class="fas fa-arrow-right"></i></a>`
            :`<span class="badge">${t.badge||'Coming Soon'}</span>`}
  </article>`).join('')}
  </div></div><p class="hint">← Slide karein ya khud chalne dein →</p></section>`;
makeSlider('toolsSlider', 0.7);
