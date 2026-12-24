/* SKILLS section — Mr Saqib style design, Shaheen ka apna data.
   Saara data data/skills-data.js se aata hai. */
(function(){
const byName = n => SKILLS.find(s=>s.name===n) || SKILLS[0];
const pos = [ [16,16],[84,16],[10,52],[90,52],[18,86],[82,86] ]; // node positions %
const nodes = SKILL_NODES.map((n,i)=>({...byName(n), x:pos[i][0], y:pos[i][1]}));
const top3 = [...SKILLS].sort((a,b)=>b.level-a.level).slice(0,3);
const uiux = byName("UI / UX Design"), content = byName("Content Creation"), mkt = byName("Digital Marketing");
const barRow = s => `<div class="barRow" style="--c:${s.color}">
  <div class="lbl">${s.name}<span>${s.level}%</span></div>
  <div class="bar"><i data-w="${s.level}"></i></div></div>`;

document.getElementById('skillsMount').innerHTML = `
<section id="skills"><div class="wrap">
  <span class="sk-eyebrow reveal">✦ SHAHEEN TV DEVELOPERS • SKILL MATRIX</span>
  <h2 class="sk-title reveal">SHAHEEN <span class="grad">SKILLS</span> &amp;<br>TECH STACK</h2>
  <p class="sk-sub reveal">Web development, bot automation aur AI tools — ye meri woh skills hain
  jin se main har website, bot aur tool banata hoon, Mirpur AJK se duniya bhar ke clients ke liye.</p>

  <!-- Circuit matrix: photo beech mein, skills gird -->
  <div class="sk-panel circuit reveal">
    <div class="sk-tag">⬢ Developer Core Circuit Matrix</div>
    <div class="circuitBox">
      <svg viewBox="0 0 100 100" preserveAspectRatio="none">
        ${nodes.map(n=>`<line x1="50" y1="50" x2="${n.x}" y2="${n.y}"/>`).join('')}
      </svg>
      ${nodes.map(n=>`<div class="node" style="--c:${n.color};left:${n.x}%;top:${n.y}%">
        <i class="${n.icon}"></i><span><b>${n.name}</b><span>${n.level}%</span></span></div>`).join('')}
      <div class="corePhoto"><img src="${BANNER.photo}" alt="${BANNER.name}">
        <b>SHAHEEN</b><span>Core Developer</span></div>
    </div>
  </div>

  <!-- Bento row 1 -->
  <div class="bento">
    <article class="sk-panel reveal">
      <div class="sk-tag">⚡ Bot Automation &amp; Full-Stack Development</div>
      <h3>WhatsApp / Telegram Bots + Modern Websites</h3>
      <p>Pairing, admin panel aur smart commands wale bots, aur un ke sath fast,
      mobile-friendly websites — pura system ek hi jagah se control hota hai.</p>
      ${top3.map(barRow).join('')}
    </article>
    <article class="sk-panel reveal">
      <div class="sk-tag">🛠 Development Flow</div>
      <h3>Mera Tech Flow</h3>
      <div class="flowIcons">${TECH_STACK.slice(0,8).map(t=>
        `<span style="--c:${t.color}" title="${t.name}"><i class="${t.icon}"></i></span>`).join('')}</div>
      <div class="codeBox"><span class="k">const</span> shaheen = {
  skills: [<span class="s">"Web"</span>, <span class="s">"Bots"</span>, <span class="s">"AI"</span>],
  build: () =&gt; <span class="f">launch</span>(<span class="s">"production"</span>)
};</div>
    </article>
  </div>

  <!-- Bento row 2 -->
  <div class="bento3">
    <article class="sk-panel reveal" style="--c:${uiux.color}">
      <div class="sk-tag">🎨 UI / UX Design</div>
      <h3>Premium Interfaces</h3><p>${uiux.detail}</p>
      <div class="chips"><span>Dark Themes</span><span>Glassmorphism</span><span>Mobile First</span></div>
      ${barRow(uiux)}
    </article>
    <article class="sk-panel reveal" style="--c:${content.color}">
      <div class="sk-tag">🎬 Content Creation</div>
      <h3>Video, Poster &amp; Reels</h3><p>${content.detail}</p>
      <div class="miniBars">${[42,66,50,82,60,95,74].map(h=>`<i data-h="${h}"></i>`).join('')}</div>
      ${barRow(content)}
    </article>
    <article class="sk-panel reveal" style="--c:${mkt.color};text-align:center">
      <div class="sk-tag">📣 Digital Marketing</div>
      <h3>Audience Growth</h3><p>${mkt.detail}</p>
      <div class="ring" style="--p:${mkt.level}"><b>${mkt.level}%</b></div>
      <p style="margin-top:8px;font-weight:700;color:${mkt.color}">15.6K+ Followers</p>
    </article>
  </div>

  <!-- AI expertise + quote -->
  <div class="bento">
    <article class="sk-panel reveal">
      <div class="sk-tag">🤖 AI Chatbots Expertise</div>
      <h3>Smart Bots &amp; AI Tools</h3>
      <p>AI ko sirf istemal nahi karta, us se tools banata hoon — smart chat,
      auto-reply aur automation systems jo logon ka waqt bachayein.</p>
      <div class="chips">
        <span><i class="fas fa-comments"></i>Chatbots</span><span><i class="fas fa-plug"></i>AI APIs</span>
        <span><i class="fas fa-gears"></i>Automation</span><span><i class="fas fa-terminal"></i>Prompt Design</span>
        <span><i class="fas fa-photo-film"></i>AI Media</span>
      </div>
    </article>
    <article class="sk-panel reveal">
      <div class="sk-tag">💬 Meri Soch</div>
      <p class="quote">"Har project ek <b>idea</b> se shuru hota hai. Meri taqat ye hai ke main
      idea ko sirf sochta nahi — usay <b>asal product</b> bana kar dikhata hoon,
      design aur technology ko jod kar."</p>
      <p style="margin-top:14px;font-weight:700">— Muhammad Kashif Sultan<br>
      <span style="color:var(--acc);font-size:12px">SHAHEEN TV DEVELOPERS</span></p>
    </article>
  </div>

  <!-- Core pillars -->
  <h3 class="sk-h reveal">CORE <span class="grad">PILLARS</span> &amp; SPECIALIZED ROLES</h3>
  <p class="sk-hsub reveal">Char bunyadi maharatein jin par mera saara kaam khada hai</p>
  <div class="bento2" style="margin-top:0">
    ${PILLARS.map(p=>`<article class="sk-panel pillar reveal" style="--c:${p.color}">
      <div class="ic"><i class="${p.icon}"></i></div><h3>${p.title}</h3><p>${p.detail}</p></article>`).join('')}
  </div>

  <!-- Tech stack -->
  <h3 class="sk-h reveal">FULL EXPERT <span class="grad">TECH STACK</span></h3>
  <p class="sk-hsub reveal">Woh technologies jin se main roz kaam karta hoon</p>
  <div class="stackGrid reveal">
    ${TECH_STACK.map(t=>`<div class="stackTile" style="--c:${t.color}">
      <div class="ic"><i class="${t.icon}"></i></div><b>${t.name}</b></div>`).join('')}
  </div>

  <h3 class="sk-h reveal" style="font-size:20px">SOFTWARE <span class="grad">SKILLS</span></h3>
  <div class="softRow reveal">
    ${SOFTWARE.map(s=>`<span class="soft" style="--c:${s.color}"><i>${s.short}</i>${s.name}</span>`).join('')}
  </div>

  <div class="bento2">
    <article class="sk-panel reveal">
      <div class="sk-tag">🎓 Self-Taught &amp; Professional</div>
      <h3>Khud Seekha, Khud Banaya</h3>
      <p>Har skill practice aur asal projects se seekhi — bots, websites, stores aur tools,
      sab live aur logon ke istemal mein.</p>
    </article>
    <article class="sk-panel reveal">
      <div class="sk-tag">📺 Content Creator</div>
      <h3>Shaheen TV Network</h3>
      <p>15.6K+ followers ke sath har platform par growing audience —
      YouTube, TikTok, Instagram, Facebook aur WhatsApp Channel.</p>
    </article>
  </div>

  <!-- Terminal -->
  <div class="term reveal">
    <div class="termHead"><i style="background:#ff5f57"></i><i style="background:#febc2e"></i>
      <i style="background:#28c840"></i>&nbsp; LIVE SYSTEM TERMINAL — shaheen@developers</div>
    <div class="termBody" id="termBody"></div>
  </div>

  <!-- FAQ -->
  <h3 class="sk-h reveal">FREQUENTLY ASKED <span class="grad">QUESTIONS</span></h3>
  <p class="sk-hsub reveal">Aksar poochhe jane wale sawal</p>
  ${SKILL_FAQS.map(f=>`<details class="faq reveal"><summary>${f.q}</summary><p>${f.a}</p></details>`).join('')}

  <!-- CTA -->
  <div class="sk-cta reveal">
    <h3>READY TO BUILD YOUR<br><span class="grad" style="background:linear-gradient(90deg,#22d3ee,#ec4899);-webkit-background-clip:text;background-clip:text;color:transparent">DIGITAL BREAKTHROUGH?</span></h3>
    <p>Website, bot ya AI tool — jo bhi banwana hai, WhatsApp par details bhejein,
    main saaf estimate dunga. Koi hidden charges nahi.</p>
    <a class="btn" style="margin:0;padding:15px 30px;font-size:15px" href="${BANNER.whatsapp}" target="_blank" rel="noopener">
      <i class="fab fa-whatsapp"></i> WhatsApp Par Baat Karein</a>
  </div>
</div></section>`;

/* bars + mini chart animation jab screen par aaye */
const bio=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){
  e.target.querySelectorAll('.bar i').forEach(b=>b.style.width=b.dataset.w+'%');
  e.target.querySelectorAll('.miniBars i').forEach(b=>b.style.height=b.dataset.h+'%');
  bio.unobserve(e.target);}}),{threshold:.2});
document.querySelectorAll('#skills .sk-panel').forEach(el=>bio.observe(el));

/* terminal typing */
const lines=[
  '<span class="cmd">$ shaheen skills --production</span>',
  '<span class="dim">▸ loading skill matrix ............</span> <span class="ok">OK</span>',
  '<span class="dim">▸ web development .................</span> <span class="ok">92%</span>',
  '<span class="dim">▸ bot automation ..................</span> <span class="ok">94%</span>',
  '<span class="dim">▸ ai tools ........................</span> <span class="ok">90%</span>',
  '<span class="cmd">$ status: open for new projects ✓</span>'
];
const term=document.getElementById('termBody');
const tio=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){tio.disconnect();
  lines.forEach((l,i)=>setTimeout(()=>{term.innerHTML+=l+'\n';}, i*420));}}),{threshold:.3});
tio.observe(term);
})();
