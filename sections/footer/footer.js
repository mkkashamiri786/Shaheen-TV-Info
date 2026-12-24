
document.getElementById('footerMount').innerHTML =
`<footer>© ${new Date().getFullYear()} <b>${BANNER.name}</b> — <p>Shaheen TV Developers</p><br>
 Mirpur, Azad Jammu & Kashmir</footer>`;
// reveal animation (sab sections banne ke baad)
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)e.target.classList.add('in')}),{threshold:.12});
document.querySelectorAll('.reveal').forEach(el=>io.observe(el));
