/* Page behaviour. Content lives in projects.js and documents.js. */
const ICONS = {
  menu: 'M4 7h16M4 12h16M4 17h16',
  sun: 'M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8ZM12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.5 1.5M17.5 17.5 19 19M19 5l-1.5 1.5M6.5 17.5 5 19',
  up: 'M12 19V5M6 11l6-6 6 6',
  code: 'M8 7l-5 5 5 5M16 7l5 5-5 5',
  server: 'M4 4h16v6H4zM4 14h16v6H4zM8 7h.01M8 17h.01',
  database: 'M4 6c0-4 16-4 16 0s-16 4-16 0v12c0 4 16 4 16 0V6M4 12c0 4 16 4 16 0',
  tool: 'M14 6a4 4 0 0 0 5 5l-9 9a3.5 3.5 0 0 1-5-5l9-9ZM14 6l3-3 4 4-2 4',
  shield: 'M12 3l8 3v6c0 5-4 8-8 9-4-1-8-4-8-9V6z',
  layout: 'M3 4h18v16H3zM3 9h18M9 9v11',
  briefcase: 'M3 8h18v12H3zM8 8V5h8v3M3 13h18',
  cart: 'M3 4h3l2 11h10l2-8H7M9 20h.01M17 20h.01',
  edit: 'M4 20l4-1L19 8l-3-3L5 16zM14 7l3 3',
  link: 'M10 14l4-4M8 12l-3 3a3 3 0 0 0 4 4l3-3M16 12l3-3a3 3 0 0 0-4-4l-3 3',
  check: 'M5 12l5 5 9-10',
  mail: 'M3 5h18v14H3zM3 6l9 7 9-7',
  chat: 'M4 20l2-5a8 8 0 1 1 3 3z',
  pin: 'M12 21s7-6 7-11a7 7 0 1 0-14 0c0 5 7 11 7 11ZM12 8v4'
};

const SERVICES = [
  ['Full-Stack Web Development', 'code', 'Web applications built from the interface to the database.'],
  ['Frontend Development', 'layout', 'Responsive, accessible interfaces that work on any screen.'],
  ['Business Websites', 'briefcase', 'Clear sites that present your business and bring enquiries.'],
  ['E-commerce Websites', 'cart', 'Online stores with product listings and ordering flows.'],
  ['WordPress Development', 'edit', 'WordPress sites you can update yourself.'],
  ['Website Maintenance', 'tool', 'Fixes, updates and content changes to keep your site healthy.'],
  ['API Integration', 'link', 'Connecting your site to payment, messaging and data services.'],
  ['Security Improvements', 'shield', 'Practical hardening such as safer forms, HTTPS and updates.']
];

const REASONS = [
  ['Computer Science foundation', 'database', 'A completed diploma in Computer Science.'],
  ['Full-Stack capability', 'server', 'Comfortable across frontend, backend and data.'],
  ['Security awareness', 'shield', 'Currently studying Cybersecurity, with an interest in secure code.'],
  ['Problem solving', 'tool', 'I start from the problem, then choose the technology.'],
  ['Continuous learning', 'layout', 'I keep building my skills alongside my studies.'],
  ['Attention to detail', 'check', 'I care about how things look and behave.'],
  ['Committed delivery', 'briefcase', 'I aim for solutions that work, not just mock-ups.']
];

// Editing controls: open the site locally, or add ?edit to the address.
const ownerMode = ['localhost', '127.0.0.1', ''].includes(location.hostname) || new URLSearchParams(location.search).has('edit');
document.body.classList.toggle('owner-mode', ownerMode);

const $ = selector => document.querySelector(selector);

function icon(name) {
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  svg.setAttribute('viewBox', '0 0 24 24');
  svg.setAttribute('class', 'icon');
  svg.setAttribute('aria-hidden', 'true');
  const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
  path.setAttribute('d', ICONS[name]);
  svg.append(path);
  return svg;
}
document.querySelectorAll('[data-icon]').forEach(node => node.append(icon(node.dataset.icon)));

function toast(message) {
  const box = $('#toast');
  box.textContent = message;
  clearTimeout(toast.timer);
  toast.timer = setTimeout(() => { box.textContent = ''; }, 5000);
}

const chips = items => el('ul', { className: 'chips' }, ...items.map(t => el('li', { textContent: t })));
const iconBox = name => el('span', { className: 'card-icon' }, icon(name));

/* ----- Content ----- */
SKILLS.forEach(group => $('#skillsGrid').append(
  el('article', { className: 'card' }, iconBox(group.icon), el('h3', { textContent: group.title }), chips(group.items))));

[[SERVICES, '#serviceGrid'], [REASONS, '#whyGrid']].forEach(([list, target]) => list.forEach(([title, name, text]) =>
  $(target).append(el('article', { className: 'card' }, iconBox(name), el('h3', { textContent: title }), el('p', { textContent: text })))));

/* ----- Projects ----- */
function projectCard(p) {
  const links = el('div', { className: 'actions' });
  if (p.live) links.append(el('a', { className: 'btn btn-small', href: p.live, target: '_blank', rel: 'noopener', textContent: 'Live website' }));
  if (p.github) links.append(el('a', { className: 'btn btn-small btn-outline', href: p.github, target: '_blank', rel: 'noopener', textContent: 'GitHub repository' }));
  if (!p.live && !p.github) links.append(el('span', { className: 'form-note', textContent: 'Links coming soon' }));
  return el('article', { className: 'card project' },
    el('img', { src: p.image || 'assets/images/projects/placeholder.svg', alt: p.image ? `Screenshot of ${p.title}` : '', loading: 'lazy' }),
    el('div', { className: 'project-body' },
      el('span', { className: 'tag', textContent: p.category }),
      el('h3', { textContent: p.title }),
      el('p', { textContent: p.description }),
      chips(p.technologies),
      el('ul', { className: 'features' }, ...p.features.map(f => el('li', { textContent: f }))),
      links));
}

function showProjects(category) {
  $('#projectGrid').replaceChildren(...PROJECTS.filter(p => category === 'All' || p.category === category).map(projectCard));
}

['All', ...new Set(PROJECTS.map(p => p.category))].forEach(category => {
  const button = el('button', { type: 'button', className: 'btn btn-small btn-outline', textContent: category });
  button.setAttribute('aria-pressed', category === 'All');
  button.addEventListener('click', () => {
    [...$('#filters').children].forEach(b => b.setAttribute('aria-pressed', b === button));
    showProjects(category);
  });
  $('#filters').append(button);
});
showProjects('All');

initDocuments(ownerMode);

/* ----- Contact details ----- */
const contacts = [
  ['Email', 'mail', PROFILE.email, `mailto:${PROFILE.email}`],
  ['WhatsApp', 'chat', PROFILE.whatsapp, `https://wa.me/${PROFILE.whatsapp}`],
  ['LinkedIn', 'briefcase', PROFILE.linkedin, PROFILE.linkedin],
  ['GitHub', 'code', PROFILE.github, PROFILE.github]
];
contacts.forEach(([label, name, value, href]) => {
  if (!value && !ownerMode) return;
  const content = value
    ? el('a', { href, textContent: label === 'Email' ? value : label, target: label === 'Email' ? '_self' : '_blank', rel: 'noopener' })
    : el('span', { textContent: `${label}: add it in js/projects.js` });
  $('#contactList').append(el('li', {}, icon(name), content));
  if (value) document.querySelectorAll('[data-social]').forEach(list => {
    const link = el('a', { href, target: '_blank', rel: 'noopener' }, icon(name));
    link.setAttribute('aria-label', label);
    list.append(el('li', {}, link));
  });
});
$('#contactList').append(el('li', {}, icon('pin'), el('span', { textContent: PROFILE.location })));

/* ----- CV buttons ----- */
document.querySelectorAll('[data-cv]').forEach(button => button.addEventListener('click', () => {
  const file = currentFile(DOCUMENTS[0]);
  if (!file) {
    toast(ownerMode ? 'No CV yet. Upload one in the Documents section.' : 'The CV is available on request. Please use the contact form.');
    $(ownerMode ? '#documents' : '#contact').scrollIntoView();
    return;
  }
  const link = el('a', { href: file.url, download: file.name });
  document.body.append(link);
  link.click();
  link.remove();
}));

/* ----- Profile photo preview ----- */
const photos = document.querySelectorAll('[data-photo]');
const defaultPhoto = 'assets/images/placeholder-profile.svg';
let photoUrl = '';
const savedPhoto = PROFILE.photo || defaultPhoto;
const setPhoto = src => photos.forEach(img => { img.src = src; });
setPhoto(savedPhoto);

$('#photoInput').addEventListener('change', event => {
  const file = event.target.files[0];
  if (!file) return;
  const problem = checkFile(file, ['image/jpeg', 'image/png']);
  $('#photoStatus').textContent = problem || `Previewing ${file.name}. Not uploaded.`;
  if (problem) return;
  URL.revokeObjectURL(photoUrl);
  photoUrl = URL.createObjectURL(file);
  setPhoto(photoUrl);
});
$('#photoReset').addEventListener('click', () => {
  URL.revokeObjectURL(photoUrl);
  photoUrl = '';
  $('#photoInput').value = '';
  $('#photoStatus').textContent = 'Photo reset.';
  setPhoto(savedPhoto);
});

/* ----- Contact form (mailto) ----- */
const form = $('#contactForm');
const status = $('#formStatus');
form.addEventListener('submit', event => {
  event.preventDefault();
  const fields = [...form.querySelectorAll('[required]')];
  fields.forEach(f => f.setAttribute('aria-invalid', !f.value.trim() || !f.validity.valid));
  const bad = fields.find(f => f.getAttribute('aria-invalid') === 'true');
  if (bad) {
    status.textContent = bad.type === 'email' && bad.value ? 'Enter a valid email address.' : 'Please fill in every required field.';
    bad.focus();
    return;
  }
  if (!PROFILE.email) {
    status.textContent = 'Email is not set up yet, so nothing was sent.';
    return;
  }
  const d = Object.fromEntries(new FormData(form));
  const body = `${d.message}\n\n${d.name}${d.company ? `\n${d.company}` : ''}\n${d.email}`;
  location.href = `mailto:${PROFILE.email}?subject=${encodeURIComponent(d.subject)}&body=${encodeURIComponent(body)}`;
  status.textContent = 'Opening your email app. Press send there to deliver the message.';
});
$('#hireBtn').addEventListener('click', () => {
  form.elements.subject.value = 'Hiring enquiry';
  form.scrollIntoView();
  form.elements.name.focus({ preventScroll: true });
});

/* ----- Navigation ----- */
const menu = $('#navMenu');
const menuBtn = $('#menuBtn');
function setMenu(open) {
  menu.classList.toggle('open', open);
  menuBtn.setAttribute('aria-expanded', open);
  menuBtn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
}
menuBtn.addEventListener('click', () => setMenu(!menu.classList.contains('open')));
menu.addEventListener('click', e => { if (e.target.closest('a')) setMenu(false); });
document.addEventListener('keydown', e => { if (e.key === 'Escape') setMenu(false); });

const navLinks = [...menu.querySelectorAll('a')];
const navTargets = navLinks.map(a => $(a.getAttribute('href')));
function onScroll() {
  let current = navTargets[0];
  navTargets.forEach(s => { if (s.getBoundingClientRect().top <= 120) current = s; });
  if (window.innerHeight + window.scrollY >= document.body.scrollHeight - 4) current = navTargets.at(-1);
  navLinks.forEach(a => a.classList.toggle('active', a.getAttribute('href') === `#${current.id}`));
  $('#toTop').classList.toggle('show', window.scrollY > 500);
}
addEventListener('scroll', onScroll, { passive: true });
onScroll();

/* ----- Theme ----- */
function setTheme(theme) {
  document.documentElement.dataset.theme = theme;
  $('#themeBtn').setAttribute('aria-label', `Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`);
  try { localStorage.setItem('theme', theme); } catch { /* storage blocked */ }
}
try { if (localStorage.getItem('theme') === 'dark') setTheme('dark'); } catch { /* storage blocked */ }
$('#themeBtn').addEventListener('click', () => setTheme(document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark'));

/* ----- Scroll reveal ----- */
const observer = new IntersectionObserver(entries => entries.forEach(entry => {
  if (entry.isIntersecting) { entry.target.classList.add('visible'); observer.unobserve(entry.target); }
}), { threshold: 0.08 });
document.querySelectorAll('.section h2, .card').forEach(node => { node.classList.add('reveal'); observer.observe(node); });

$('#year').textContent = new Date().getFullYear();
