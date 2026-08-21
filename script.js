// =========================================================
// Rizu Paudel — Portfolio interactivity
// =========================================================

/* ---------- Nav: scroll state + mobile toggle ---------- */
const nav = document.getElementById('siteNav');
const navToggle = document.getElementById('navToggle');
const navLinks = document.getElementById('navLinks');

function onScroll(){
  if(window.scrollY > 40){ nav.classList.add('is-scrolled'); }
  else{ nav.classList.remove('is-scrolled'); }
}
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

navToggle.addEventListener('click', () => {
  const open = navLinks.classList.toggle('is-open');
  navToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
});
navLinks.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
  navLinks.classList.remove('is-open');
  navToggle.setAttribute('aria-expanded', 'false');
}));

/* ---------- Research theme galleries ---------- */
const GALLERIES = {
  'safe-space': [
    { src: 'assets/img/safe-space-scenario.jpg', caption: 'Dissertation, Ch. 3 — interview stimulus depicting a teen\u2019s online risk, used to surface gaps in parent-child communication.' },
    { src: 'assets/img/conflict-design-process.jpg', caption: 'Dissertation, Ch. 4 — from focus groups with child and UX experts to a prototype evaluated with 15 parent-child dyads.' },
    { src: 'assets/img/ai-mediator-study.jpg', caption: 'Dissertation, Ch. 5 — parents reacting to speculative AI-mediated conflict-resolution features.' },
  ],
  'storytelling': [
    { src: 'assets/img/storytelling-design.jpg', caption: 'Dissertation, Ch. 2 — turning security jargon like \u201chacker\u201d into a narrative children can relate to.' },
    { src: 'assets/img/t2-logos.jpg', caption: '\u201cPriming through Persuasion\u201d (CSCW \u201924) \u2014 the Logos design, using statistics to prime users before password creation.' },
    { src: 'assets/img/t2-personal.jpg', caption: 'The Personal design \u2014 portraying the emotional stakes of a weak password at an individual level.' },
    { src: 'assets/img/t2-metaphor.jpg', caption: 'The Metaphor design \u2014 password strength visualized as the size of a dartboard.' },
    { src: 'assets/img/t2-colleagues.jpg', caption: 'Social-Colleagues \u2014 showing how one weak password can cascade into a workplace-wide breach.' },
    { src: 'assets/img/t2-family.jpg', caption: 'Social-Family \u2014 the same cascade effect, reframed around a household.' },
    { src: 'assets/img/t2-iteration-process.jpg', caption: 'How participant feedback became concrete design changes across 4 rounds of lab-study iteration.' },
    { src: 'assets/img/t2-ratings-chart.jpg', caption: 'Participant ratings (7-pt scale) across all five designs, from the 131-participant online study.' },
  ],
  'privacy': [
    { src: 'assets/img/t3-drawings.jpg', caption: 'Participants\u2019 hand-drawn mental models of how third-party apps access their Facebook data (32 semi-structured interviews).' },
    { src: 'assets/img/t3-treatment-designs.jpg', caption: 'Mental-model-based privacy policy designs, each addressing a specific participant misconception.' },
    { src: 'assets/img/t3-tc-chart.jpg', caption: 'Treatment vs. control ratings \u2014 the mental-model design significantly outperformed Facebook\u2019s existing privacy policy.' },
  ],
  'cross-cultural': [
    { src: 'assets/img/t4-prototype-ui.jpg', caption: 'The phone-sharing prototype I designed and evaluated with 50 participants across the US, Turkey, and Nepal.' },
    { src: 'assets/img/t4-sensitivity-chart.jpg', caption: 'Sensitivity level assigned to each relationship type \u2014 trust scales with closeness (r = 0.54, p < .001).' },
  ],
};

function renderGalleries(){
  document.querySelectorAll('.theme-media[data-gallery]').forEach(container => {
    const key = container.dataset.gallery;
    const images = GALLERIES[key];
    if(!images || !images.length) return;

    const mainWrap = document.createElement('div');
    mainWrap.className = 'media-main';
    mainWrap.innerHTML = `<img src="${images[0].src}" alt="${images[0].caption.replace(/"/g,'&quot;')}"><span class="zoom-hint">⤢</span>`;

    const caption = document.createElement('div');
    caption.className = 'media-caption';
    caption.textContent = images[0].caption;

    const thumbs = document.createElement('div');
    thumbs.className = 'media-thumbs';
    if(images.length > 1){
      images.forEach((img, i) => {
        const b = document.createElement('button');
        if(i === 0) b.classList.add('is-active');
        b.innerHTML = `<img src="${img.src}" alt="">`;
        b.addEventListener('click', () => {
          mainWrap.querySelector('img').src = img.src;
          caption.textContent = img.caption;
          thumbs.querySelectorAll('button').forEach(x => x.classList.remove('is-active'));
          b.classList.add('is-active');
          mainWrap.dataset.current = i;
        });
        thumbs.appendChild(b);
      });
    } else {
      thumbs.style.display = 'none';
    }

    mainWrap.dataset.current = 0;
    mainWrap.addEventListener('click', () => {
      openLightbox(key, parseInt(mainWrap.dataset.current, 10));
    });

    container.appendChild(mainWrap);
    container.appendChild(caption);
    if(images.length > 1) container.appendChild(thumbs);
  });
}
renderGalleries();

/* ---------- Lightbox ---------- */
let lbGalleryKey = null;
let lbIndex = 0;

const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightboxImg');
const lightboxCaption = document.getElementById('lightboxCaption');
const lightboxCounter = document.getElementById('lightboxCounter');

function openLightbox(key, index){
  lbGalleryKey = key;
  lbIndex = index;
  updateLightbox();
  lightbox.classList.add('is-open');
  document.body.style.overflow = 'hidden';
}
function closeLightbox(){
  lightbox.classList.remove('is-open');
  document.body.style.overflow = '';
}
function updateLightbox(){
  const images = GALLERIES[lbGalleryKey];
  if(!images) return;
  const item = images[lbIndex];
  lightboxImg.src = item.src;
  lightboxImg.alt = item.caption;
  lightboxCaption.textContent = item.caption;
  lightboxCounter.textContent = images.length > 1 ? `${lbIndex + 1} / ${images.length}` : '';
}
function lbNext(){
  const images = GALLERIES[lbGalleryKey];
  lbIndex = (lbIndex + 1) % images.length;
  updateLightbox();
}
function lbPrev(){
  const images = GALLERIES[lbGalleryKey];
  lbIndex = (lbIndex - 1 + images.length) % images.length;
  updateLightbox();
}

document.getElementById('lightboxClose').addEventListener('click', closeLightbox);
document.getElementById('lightboxNext').addEventListener('click', lbNext);
document.getElementById('lightboxPrev').addEventListener('click', lbPrev);
lightbox.addEventListener('click', (e) => { if(e.target === lightbox) closeLightbox(); });
document.addEventListener('keydown', (e) => {
  if(!lightbox.classList.contains('is-open')) return;
  if(e.key === 'Escape') closeLightbox();
  if(e.key === 'ArrowRight') lbNext();
  if(e.key === 'ArrowLeft') lbPrev();
});

/* ---------- Publications data ---------- */
const THEME_LABEL = {
  'safe-space': 'Safe Space & Conflict',
  'storytelling': 'Storytelling & Priming',
  'privacy': 'Mental Models & Privacy',
  'cross-cultural': 'Cross-Cultural & Professional'
};
const THEME_TAGCLASS = {
  'safe-space': 'tag-rose',
  'storytelling': 'tag-marigold',
  'privacy': 'tag-teal',
  'cross-cultural': 'tag-plum'
};

const SCHOLAR_URL = 'https://scholar.google.com/citations?hl=en&user=FpV5PAIAAAAJ';

const PUBLICATIONS = {
  "Refereed Journal Articles": [
    { year: 2025, title: `"It's definitely new and different… It's really engaging": Understanding the Power of Storytelling Towards Secure Password Creation`, venue: 'International Journal of Human-Computer Interaction (IJHCI)', themes: ['storytelling'] },
    { year: 2024, title: 'Mental Model-Based Designs: The Study in Privacy Policy Landscape', venue: 'International Journal of Human-Computer Interaction (IJHCI)', themes: ['privacy'] },
    { year: 2023, title: `"…I have my dad, sister, brother, and mom's password": Unveiling Users' Mental Models of Security and Privacy-Preserving Tools`, venue: 'Information & Computer Security', themes: ['privacy'] },
  ],
  "Referred Conference Proceedings": [
    { year: 2026, title: "Understanding Parent's Expectations of Teens-AI Interactions towards Conflict Resolution", venue: 'ACM CSCW, Companion Publication', themes: ['safe-space'] },
    { year: 2026, title: 'Risk Communication to End Users: Exploring Design Opportunities with Password Breach Alert', venue: 'ACM CSCW, Companion Publication', themes: ['storytelling'] },
    { year: 2026, title: `"We listen, we don't judge": Exploring Design Opportunities for Emotional Literacy and Normalization in Parent-Child Interactions`, venue: 'ACM SIGCHI Interaction Design and Children (IDC)', themes: ['safe-space'] },
    { year: 2025, title: `Understanding Teen's Expectations and Challenges to Seek Help in Social Media`, venue: 'ACM SIGCHI Interaction Design and Children (IDC)', themes: ['safe-space'] },
    { year: 2025, title: `A First Look into Parental Strategies, and Challenges around Children's Device Usage in Urban Nepal`, venue: 'International Conference on Human-Computer Interaction (HCII)', themes: ['cross-cultural'] },
    { year: 2024, title: 'Hacker, Their Actions, and Fear Appeal: A First Look Through the Lens of Children', venue: 'ACM CSCW, Companion Publication', themes: ['storytelling'] },
    { year: 2024, title: 'Leveraging the Power of Storytelling to Encourage and Empower Children towards Strong Passwords', venue: 'ACM CSCW, Companion Publication', themes: ['storytelling'] },
    { year: 2024, title: 'Priming through Persuasion: Towards Secure Password Behavior', venue: 'ACM CSCW, Companion Publication', themes: ['storytelling'] },
    { year: 2024, title: `A Deep Dive into User's Preferences and Behavior around Mobile Phone Sharing`, venue: 'ACM CSCW, Companion Publication', themes: ['cross-cultural'] },
    { year: 2023, title: `"It doesn't just feel like something a lawyer slapped together." Mental-Model-Based Privacy Policy for Third-Party Applications on Facebook`, venue: 'ACM CSCW, Companion Publication', themes: ['privacy'] },
    { year: 2023, title: 'Understanding the Challenges in Academia to Prepare Nursing Students for Digital Technology Use at Workplace', venue: 'ACM CSCW, Companion Publication', themes: ['cross-cultural'] },
    { year: 2023, title: `"I Have Learned that Things are Different here": Understanding the Transitional Challenges with Technology Use After Relocating to the USA`, venue: 'International Conference on Human-Computer Interaction (HCII)', themes: ['cross-cultural'] },
    { year: 2023, title: 'Towards Improving the Efficacy of Windows Security Notifier for Apps from Unknown Publishers: The Role of Rhetoric', venue: 'International Conference on Human-Computer Interaction (HCII)', themes: ['storytelling'] },
    { year: 2023, title: 'Understanding the Behavior, Challenges, and Privacy Risks in Digital Technology Use by Nursing Professionals', venue: 'ACM CSCW, Companion Publication', themes: ['cross-cultural'] },
  ]
};

/* ---------- Render publications ---------- */
const pubListEl = document.getElementById('pubList');

function renderPubs(){
  let html = '';
  Object.entries(PUBLICATIONS).forEach(([group, items]) => {
    html += `<div class="pub-group-label">${group}</div>`;
    items.forEach(pub => {
      const tags = pub.themes.map(t => `<span class="pub-tag ${THEME_TAGCLASS[t]}">${THEME_LABEL[t]}</span>`).join('');
      html += `
        <div class="pub-item" data-themes="${pub.themes.join(',')}">
          <div class="pub-year">${pub.year}</div>
          <div class="pub-main">
            <h4>${pub.title}</h4>
            <div class="venue">${pub.venue}</div>
            <div class="pub-tags">${tags}</div>
          </div>
          <a class="pub-link" href="${SCHOLAR_URL}" target="_blank" rel="noopener">View on Scholar ↗</a>
        </div>`;
    });
  });
  pubListEl.innerHTML = html;
}
renderPubs();

/* ---------- Filtering ---------- */
const pills = document.querySelectorAll('.pill');
function applyFilter(filter){
  pills.forEach(p => p.classList.toggle('is-active', p.dataset.filter === filter));
  document.querySelectorAll('.pub-item').forEach(item => {
    const themes = item.dataset.themes.split(',');
    const show = filter === 'all' || themes.includes(filter);
    item.classList.toggle('is-hidden', !show);
  });
  // hide group labels with no visible items
  document.querySelectorAll('.pub-group-label').forEach(label => {
    let el = label.nextElementSibling;
    let anyVisible = false;
    while(el && el.classList.contains('pub-item')){
      if(!el.classList.contains('is-hidden')) anyVisible = true;
      el = el.nextElementSibling;
    }
    label.style.display = anyVisible ? '' : 'none';
  });
}

pills.forEach(pill => {
  pill.addEventListener('click', () => applyFilter(pill.dataset.filter));
});

document.querySelectorAll('.js-filter').forEach(link => {
  link.addEventListener('click', (e) => {
    const filter = link.dataset.filter;
    setTimeout(() => applyFilter(filter), 300); // let smooth-scroll begin first
  });
});

/* ---------- Scroll reveal ---------- */
const revealEls = document.querySelectorAll('.reveal');
if('IntersectionObserver' in window){
  const io = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if(entry.isIntersecting){
        entry.target.classList.add('is-visible');
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -60px 0px' });
  revealEls.forEach(el => io.observe(el));
} else {
  revealEls.forEach(el => el.classList.add('is-visible'));
}
