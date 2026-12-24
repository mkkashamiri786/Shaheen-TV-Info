
document.getElementById('projectsMount').innerHTML = `
<section id="projects"><div class="head reveal">
  <div class="script">My</div><h2>My Projects</h2>
  <p>Mera kaam — har project slider mein slide hota hua</p><div class="line"></div></div>
  <div class="slider" id="projectsSlider"><div class="track">
  ${PROJECTS.map(p=>`<article class="card" style="--c:${p.color}">
    ${p.image?`<div class="cover"><img src="${p.image}" alt="${p.name}" loading="lazy"></div>`
             :`<div class="ic"><i class="${p.icon}"></i></div>`}
    <div class="tag">${p.tag}</div><h3>${p.name}</h3><p>${p.detail}</p>
    ${p.link?`<a class="btn" href="${p.link}" target="_blank" rel="noopener">Project Dekhein <i class="fas fa-arrow-right"></i></a>`
            :`<span class="badge">${p.badge||'Coming Soon'}</span>`}
  </article>`).join('')}
  </div></div><p class="hint">← Slide karein ya khud chalne dein →</p></section>`;
makeSlider('projectsSlider', 0.55);
