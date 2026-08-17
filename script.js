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
