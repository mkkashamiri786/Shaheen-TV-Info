
document.getElementById('menuMount').innerHTML = `
<button id="menuBtn" aria-label="Menu kholein"><i class="fas fa-bars"></i></button>
<div id="overlay"></div>
<aside id="drawer">
  <button id="closeBtn" aria-label="Band karein"><i class="fas fa-xmark"></i></button>
  <div class="who"><img src="${BANNER.photo}" alt="${BANNER.name}">
    <h3>${BANNER.name}</h3><p>Shaheen TV Developers</p></div>
  <h4>Mere Social Media Accounts</h4>
  ${SOCIALS.map(s=>`<a class="soc" style="--c:${s.color}" href="${s.link}" target="_blank" rel="noopener">
    <span class="ic"><i class="${s.icon}"></i></span>
    <span><b>${s.name}</b><span>Follow / Message karein</span></span>
    <i class="fas fa-arrow-up-right-from-square go"></i></a>`).join('')}
</aside>`;
const drawer=document.getElementById('drawer'), ov=document.getElementById('overlay');
const setMenu=o=>{drawer.classList.toggle('open',o);ov.classList.toggle('show',o)};
document.getElementById('menuBtn').onclick=()=>setMenu(true);
document.getElementById('closeBtn').onclick=()=>setMenu(false);
ov.onclick=()=>setMenu(false);
