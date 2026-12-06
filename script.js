// ---------- FadeIn ----------
const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { rootMargin: '50px', threshold: 0 });
function prep(el) {
  const x = +(el.dataset.x || 0), y = +(el.dataset.y ?? 30), d = +(el.dataset.d || 0), dur = +(el.dataset.dur || 0.7);
  el.style.transform = `translate(${x}px,${y}px)`;
  el.style.transitionDuration = dur + 's';
  el.style.transitionDelay = d + 's';
  io.observe(el);
}

// ---------- Marquee ----------
const gifs = ['space-voyage','codenest','vex-ventures','stellar-ai-v2','asme','transform-data','vitara','terra','skyelite','aethera','designpro','stellar-ai','xportfolio','orbit-web3','nexora','evr-ventures','planet-orbit','new-era','wealth','luminex','celestia'];
const hashes = ['eECLH3Yc','Cgppc2qV','BczMFIiw','DjvxjG3C','B_nGDnTP','Cx5OU29N','Cjz2QYyU','BFjrCr7T','DHaZIgUv','DknSlcTa','D8c5_een','D3HL6bw1','D4A8maiC','BXt4OttD','cx5HmUgo','DZxeVFEX','DWAP8Z1P','CocuDUm9','B70idl_u','CxOP7ce6','0yO3jXO8'];
const gifUrls = gifs.map((g, i) => `https://motionsites.ai/assets/hero-${g}-preview-${hashes[i]}.gif`);
const tile = u => `<img src="${u}" loading="lazy" alt="" class="rounded-2xl object-cover shrink-0" style="width:420px;height:270px">`;
const tri = a => [...a, ...a, ...a].map(tile).join('');
document.getElementById('row1').innerHTML = tri(gifUrls.slice(0, 11));
document.getElementById('row2').innerHTML = tri(gifUrls.slice(11));

// ---------- Animated text ----------
const at = document.getElementById('atext');
const txt = at.dataset.text;
const chars = [];
at.innerHTML = txt.split(' ').map(w => '<span style="display:inline-block;white-space:nowrap">' + [...w].map(c => `<span class="ch" style="position:relative;display:inline-block"><span style="opacity:0">${c}</span><span class="a" style="position:absolute;left:0;top:0;opacity:.2">${c}</span></span>`).join('') + '</span>').join(' ');
const charEls = [...at.querySelectorAll('.a')];

// ---------- Services ----------
const services = [
  ['3D Modeling', 'Creation of detailed objects, characters, or environments tailored to specific client needs, ideal for games, products, and visualizations.'],
  ['Rendering', 'High-quality, photorealistic renders that showcase designs with custom lighting, textures, and materials to bring concepts to life.'],
  ['Motion Design', 'Dynamic animations and motion graphics that add energy and storytelling to brands, products, and digital experiences.'],
  ['Branding', 'Crafting cohesive visual identities — from logos to full brand systems — that communicate a clear and memorable presence.'],
  ['Web Design', 'Designing clean, modern, and conversion-focused websites with attention to layout, typography, and user experience.']
];
document.getElementById('services').innerHTML = services.map((s, i) => `
  <div class="fade flex items-start gap-6 sm:gap-10 md:gap-16 py-8 sm:py-10 md:py-12" data-d="${i * 0.1}" style="border-top:${i ? '1px solid rgba(12,12,12,.15)' : '0'}">
    <span class="num font-black leading-none text-[#0C0C0C]">0${i + 1}</span>
    <div class="flex flex-col gap-3 text-[#0C0C0C]">
      <h3 class="font-medium uppercase" style="font-size:clamp(1rem,2.2vw,2.1rem)">${s[0]}</h3>
      <p class="font-light leading-relaxed max-w-2xl" style="font-size:clamp(.85rem,1.6vw,1.25rem);opacity:.6">${s[1]}</p>
    </div>
  </div>`).join('');

// ---------- Projects ----------
const P = 'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_';
const img = id => `${P}${id}.png&w=1280&q=85`;
const projects = [
  ['Nextlevel Studio', 'Client', ['055344_5eff02e0-87a5-41ce-b64f-eb08da8f33db', '055431_11d841fd-8b41-46a5-82e4-b04f2407a7d8', '055451_e317bf2d-28d4-48cc-86b0-6f72f25b6327']],
  ['Aura Brand Identity', 'Personal', ['055654_911201c5-36d9-4bc6-bac7-331adfce159f', '055723_5ceda0b8-d9c2-4665-b2e3-83ba19ba76d1', '055753_adc5dcbd-a8e6-49c0-b43a-9b030d835cea']],
  ['Solaris Digital', 'Client', ['055759_963cfb0b-4bd1-4b0f-9d0a-09bd6cf95b2f', '060108_438f781a-9846-4dcc-89ab-c4e6cb830f5b', '055818_9d062121-ad7e-46b9-999a-1a6a692ef1ee']]
];
const R = 'rounded-[40px] sm:rounded-[50px] md:rounded-[60px]';
document.getElementById('cards').innerHTML = projects.map((p, i) => `
  <div class="pc h-[85vh]" data-i="${i}">
    <div class="sticky top-24 md:top-32" style="top-offset:0">
      <div class="card ${R} border-2 border-[#D7E2EA] p-4 sm:p-6 md:p-8 flex flex-col gap-4 sm:gap-6" style="background:#0C0C0C;position:relative;top:${i * 28}px;transform-origin:top center;will-change:transform">
        <div class="flex items-center justify-between gap-3 flex-wrap">
          <div class="flex items-center gap-4 sm:gap-8">
            <span class="num font-black leading-none">0${i + 1}</span>
            <div class="flex flex-col">
              <span class="uppercase font-light tracking-wide opacity-60" style="font-size:clamp(.7rem,1.2vw,1rem)">${p[1]}</span>
              <h3 class="uppercase font-medium" style="font-size:clamp(1rem,2.2vw,2.1rem)">${p[0]}</h3>
            </div>
          </div>
          <a href="#projects" class="rounded-full border-2 border-[#D7E2EA] text-[#D7E2EA] font-medium uppercase tracking-widest px-8 py-3 sm:px-10 sm:py-3.5 text-sm sm:text-base hover:bg-[#D7E2EA]/10 transition-colors">Live Project</a>
        </div>
        <div class="flex gap-3 sm:gap-4">
          <div class="flex flex-col gap-3 sm:gap-4" style="width:40%">
            <img src="${img(p[2][0])}" loading="lazy" alt="" class="w-full object-cover ${R}" style="height:clamp(130px,16vw,230px)">
            <img src="${img(p[2][1])}" loading="lazy" alt="" class="w-full object-cover ${R}" style="height:clamp(160px,22vw,340px)">
          </div>
          <div style="width:60%"><img src="${img(p[2][2])}" loading="lazy" alt="" class="w-full h-full object-cover ${R}"></div>
        </div>
      </div>
    </div>
  </div>`).join('');

document.querySelectorAll('.fade').forEach(prep);

// ---------- Magnet ----------
document.querySelectorAll('.magnet').forEach(m => {
  const pad = +m.dataset.pad, str = +m.dataset.str;
  let active = false;
  window.addEventListener('mousemove', e => {
    const r = m.getBoundingClientRect(), cx = r.left + r.width / 2, cy = r.top + r.height / 2;
    const dx = Math.abs(cx - e.clientX), dy = Math.abs(cy - e.clientY);
    const near = dx < r.width / 2 + pad && dy < r.height / 2 + pad;
    if (near) {
      m.style.transition = active ? 'transform 0.3s ease-out' : 'transform 0.3s ease-out';
      m.style.transform = `translate3d(${(e.clientX - cx) / str}px,${(e.clientY - cy) / str}px,0)`;
    } else if (active) {
      m.style.transition = 'transform 0.6s ease-in-out';
      m.style.transform = 'translate3d(0,0,0)';
    }
    active = near;
  }, { passive: true });
});

// ---------- Scroll effects ----------
const marq = document.getElementById('marquee'), r1 = document.getElementById('row1'), r2 = document.getElementById('row2');
const pcs = [...document.querySelectorAll('.pc')];
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
function onScroll() {
  const vh = window.innerHeight;
  const top = marq.getBoundingClientRect().top + window.scrollY;
  const off = (window.scrollY - top + vh) * 0.3;
  r1.style.transform = `translateX(${off - 200}px)`;
  r2.style.transform = `translateX(${-(off - 200)}px)`;
  const rect = at.getBoundingClientRect();
  const p = clamp((0.8 * vh - rect.top) / (0.6 * vh + rect.height), 0, 1), n = charEls.length;
  charEls.forEach((c, i) => c.style.opacity = 0.2 + 0.8 * clamp(p * n - i, 0, 1));
  pcs.forEach((el, i) => {
    const prog = clamp((vh - el.getBoundingClientRect().top) / vh, 0, 1);
    const target = 1 - (pcs.length - 1 - i) * 0.03;
    el.querySelector('.card').style.transform = `scale(${1 - prog * (1 - target)})`;
  });
}
window.addEventListener('scroll', onScroll, { passive: true });
window.addEventListener('resize', onScroll);
onScroll();
              
