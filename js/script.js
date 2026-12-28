const CONTACT = { 
  email: 'nazmiinurull@gmail.com', 
  instagram: 'https://www.instagram.com/nazzm.ii', 
  linkedin: 'https://www.linkedin.com/in/nazminurul', 
  github: 'https://github.com/nazminurul' };

  const PROJECT_LINKS = {
  ashami: {
    "User Guideline": 'https://drive.google.com/file/d/1_HA9uKYgqhgbR449-unW9qrgTl2d0Uc3/view', 
    Slides: 'https://drive.google.com/file/d/15j91crjVBkr1zKaj4PngPo8mg_xR8_jM/view', 
    "Website Syntax": 'https://drive.google.com/drive/folders/1hnSH2tUl9K9MIqCLKYGGgFeL2V_wgUw0?usp=drive_link'},

  province: { 
    Dashboard: 'https://github.com/bijanaditri-dotcom/indonesia-sdg-clustering', 
    Slides: 'https://drive.google.com/file/d/1s8GawiBy3M1dz6LyCoiYBz2fns4Me-2d/view?usp=drive_link', 
    Rpubs: 'https://rpubs.com/nazminurul/projek-damin'},

  oaxaca: { 
    Report: 'https://drive.google.com/file/d/1MbXm0sAT_SgM_NtYq35aGcf0JBbfE4nt/view?usp=sharing',
    Dashboard: 'https://nazminurul.shinyapps.io/spasial-dashboard/', 
    Slides: 'https://canva.link/dzirhd8r5f4ieyz' 
     },

  eurosat: {
    Report: 'https://drive.google.com/drive/folders/1jNrf5phdjCySlTp_qEkPFC5kR1Kf5JBX', 
    Colab: 'https://colab.research.google.com/drive/1I-K8SUzOYQpusXf8ELMbzkKLMI6xmtlp'
  },

  'time-series': { 
    "Worksheet 1": 'https://docs.google.com/spreadsheets/d/1FGipif9fa_keyv4tSJn-1ImQONhobbPby3B0Po-vCYY/edit?usp=sharing', 
    "Worksheet 2": 'https://docs.google.com/spreadsheets/d/1w8wUz7WMP1nm3nHKWfMk8ga0k6z_Y7FOB73L0e__vII/edit?usp=sharing'},
  
  stateko: {
    Report: 'https://drive.google.com/file/d/1DuoxU3UcSehje1U-9G8AbECVArH2Swdb/view?usp=sharing'
  },

  greym: {
    Report: 'https://drive.google.com/file/d/1H5r2LDNq_yR62iDOI4B74xKqyg_YoOci/view?usp=sharing'
  },

  comp: {
    Report: 'https://drive.google.com/file/d/1ejOuzDXk7OkjREoF_vOGsD5vRXo3FmRf/view?usp=sharing'
  },

  adm2: {
    Report: 'https://drive.google.com/file/d/1il3yj_tI7EC1YobkiYGIKe30pTm9lDUa/view?usp=sharing',
    Slides: 'https://drive.google.com/file/d/1p5Ua0J2N6s2-psPEHHNjgxY2ZAh8UIdk/view?usp=sharing'
  },

  adk: {
    Report: 'https://drive.google.com/file/d/1ASAbzzJvHDkuWXY54H7rmanBDqr0Y7x2/view?usp=sharing',
    Slides: 'https://rpubs.com/nazminurul/project-adk'
  },

  sosio: {
    Report: 'https://drive.google.com/file/d/1hf06P6syHF4uQghrvPsZEfc42t3obVhL/view?usp=sharing'
  },

  ekmet: {
    Report: 'https://drive.google.com/file/d/1ehImSThEKogk_kE0yY9g2X3462t0W0tU/view?usp=sharing'
  },

  adm1: {
    Report: 'https://drive.google.com/file/d/1SSX_fIa1qlK7PURhOoVVRa_TItnXqtJS/view?usp=sharing'
  },

  pub: {'View Publication': 'https://statistics.unpad.ac.id/departemen/?journal=prosidingsns&page=article&op=1908'}
};

const $ = s => document.querySelector(s);
const el = (tag, text) => Object.assign(document.createElement(tag), { textContent: text });
const link = (text, href) => Object.assign(el('a', text), { href });

const CONTACT_LABELS = {
  email: 'Send me an email',
  instagram: 'Visit Instagram',
  linkedin: 'View LinkedIn Profile',
  github: 'View GitHub Profile'
};

Object.entries(CONTACT).forEach(([key, value]) => {
  if (!value) return;

  document.querySelectorAll(`.contact [data-contact="${key}"] span`).forEach(span => {
    const a = link(
      CONTACT_LABELS[key],
      key === 'email' ? 'mailto:' + value : value
    );

    if (key !== 'email') {
      Object.assign(a, {
        target: '_blank',
        rel: 'noopener noreferrer'
      });
    }

    span.replaceWith(a);
  });
});

Object.entries(PROJECT_LINKS).forEach(([id, urls]) => {
  const box = $(`[data-links=${id}]`), entries = Object.entries(urls);
  if (!box || !entries.length) return;
  box.replaceChildren(...entries.map(([label, url]) => {
    if (url) return Object.assign(link(label, url), { target: '_blank', rel: 'noopener noreferrer' });
    return Object.assign(el('span', label), { title: 'Link not added yet' });
  }));
});

const menu = $('#menu'), toggle = $('#toggle');
const setMenu = open => { menu.classList.toggle('open', open); toggle.setAttribute('aria-expanded', open); };
toggle.addEventListener('click', () => setMenu(!menu.classList.contains('open')));
menu.addEventListener('click', e => { if (e.target.closest('a')) setMenu(false); });
document.addEventListener('keydown', e => { if (e.key === 'Escape') setMenu(false); });

const links = [...menu.querySelectorAll('a')], sections = [...document.querySelectorAll('main > section')];
function mark() {
  let current = sections.filter(s => s.getBoundingClientRect().top < innerHeight * .4).pop() || sections[0];
  if (innerHeight + scrollY >= document.body.scrollHeight - 4) current = sections.at(-1);
  links.forEach(a => a.hash === '#' + current.id ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current'));
}
addEventListener('scroll', mark, { passive: true }); mark();

const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }));
document.querySelectorAll('.reveal').forEach(n => io.observe(n));
$('#year').textContent = new Date().getFullYear();

const box = $('#box');
const frame = Object.assign(el('iframe', ''), { title: 'PDF preview' });
const openPdf = Object.assign(link('Open PDF in a new tab', ''), { target: '_blank', rel: 'noopener' });
box.append(frame, openPdf);
document.querySelectorAll('.shot').forEach(b => {
  const img = b.querySelector('img'), pdf = b.dataset.pdf;
  if (pdf && img.src.endsWith('placeholder.svg')) img.src = 'assets/images/pdf.svg';
  b.addEventListener('click', () => {
    const pdf = b.dataset.pdf;
    const view = box.querySelector('img');
    view.hidden = !!pdf;
    frame.hidden = openPdf.hidden = !pdf;
    if (pdf) { frame.src = openPdf.href = pdf; }
    else { frame.removeAttribute('src'); view.src = img.src; view.alt = img.alt; }
    box.querySelector('p').textContent = b.textContent;
    box.showModal();
  });
});
box.addEventListener('click', e => { if (e.target === box || e.target.id === 'close') box.close(); });

document.querySelectorAll('.carousel').forEach(box => {
  const q = s => box.querySelector(s), track = q('.track'), dots = q('.dots');
  const count = track.children.length, step = () => track.children[0].offsetWidth + 24, now = () => Math.round(track.scrollLeft / step());
  const go = i => track.scrollTo({ left: ((i + count) % count) * step() });
  const mark = () => {
    [...track.children].forEach((s, i) => s.classList.toggle('active', i === now()));
    [...dots.children].forEach((d, i) => i === now() ? d.setAttribute('aria-current', 'true') : d.removeAttribute('aria-current'));
  };
  dots.replaceChildren(...Array.from({ length: count }, (_, i) => {
    const b = el('button', ''); b.ariaLabel = 'Item ' + (i + 1); b.onclick = () => go(i); return b;
  }));
  q('.prev').onclick = () => go(now() - 1);
  q('.next').onclick = () => go(now() + 1);
  track.addEventListener('scroll', mark, { passive: true });
  mark();
});

const figure = $('figure');
if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
  figure.addEventListener('pointermove', e => {
    const r = figure.getBoundingClientRect();
    figure.style.setProperty('--x', ((e.clientX - r.left) / r.width - .5) * 30 + 'px');
    figure.style.setProperty('--y', ((e.clientY - r.top) / r.height - .5) * 30 + 'px');
  });
  figure.addEventListener('pointerleave', () => figure.removeAttribute('style'));
}

$('#msg').addEventListener('submit', e => {
  e.preventDefault();
  if (!CONTACT.email) { $('#note').textContent = 'The email address has not been set yet (js/script.js).'; return; }
  const d = new FormData(e.target);
  const body = `${d.get('message')}\n\n${d.get('name')} (${d.get('from')})`;
  location.href = `mailto:${CONTACT.email}?subject=${encodeURIComponent(d.get('subject'))}&body=${encodeURIComponent(body)}`;
});

// soft light that follows the cursor anywhere on the page
const glow = Object.assign(el('div', ''), { id: 'glow' });
glow.ariaHidden = 'true';
document.body.append(glow);
addEventListener('pointermove', e => {
  if (e.pointerType === 'touch') return;
  glow.style.translate = `${e.clientX}px ${e.clientY}px`;
  glow.classList.add('on');
});
document.documentElement.addEventListener('pointerleave', () => glow.classList.remove('on'));

// colour change on click for project and publication links
document.querySelectorAll('.res a, .res span').forEach(chip => {
  const press = () => {
    if (chip.classList.contains('clicked')) return;
    const label = chip.textContent;
    chip.classList.add('clicked');
    if (chip.tagName === 'SPAN') chip.textContent = 'Not added yet';
    setTimeout(() => { chip.classList.remove('clicked'); chip.textContent = label; }, 1000);
  };
  chip.tabIndex = 0;
  chip.addEventListener('click', press);
  chip.addEventListener('keydown', e => { if (e.key === 'Enter') press(); });
});
