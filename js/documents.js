/* Documents section.
   To PUBLISH a file: put it in assets/documents/ and set `file` below.
   Anything listed here is visible to everyone once the site is deployed. */
const DOCUMENTS = [
  { id: 'cv', title: 'Curriculum Vitae', type: 'CV / Resume', file: '' },                 // 'assets/documents/cv.pdf'
  { id: 'diploma', title: 'Diploma in Computer Science', type: 'Certificate', file: '' }, // 'assets/documents/diploma-certificate.pdf'
  { id: 'training', title: 'Professional Training', type: 'Training certificate', file: '' },
  { id: 'other', title: 'Other Qualification', type: 'Supporting document', file: '' }
];

const MAX_BYTES = 5 * 1024 * 1024;
const ALLOWED = { 'application/pdf': 'pdf', 'image/jpeg': 'jpg', 'image/png': 'png' };

/* Returns an error message, or '' when the file is acceptable. */
function checkFile(file, types = Object.keys(ALLOWED)) {
  if (!types.includes(file.type)) {
    return `"${file.name}" is not supported. Choose a ${types.map(t => ALLOWED[t].toUpperCase()).join(', ')} file.`;
  }
  if (file.size > MAX_BYTES) return `"${file.name}" is larger than 5 MB. Choose a smaller file.`;
  if (file.size === 0) return `"${file.name}" is empty.`;
  return '';
}

/* Local previews only. For cloud storage later, replace these two methods
   with calls to your storage service, which must check the signed-in owner. */
const documentStore = {
  local: new Map(),
  save(id, file) {
    this.remove(id);
    this.local.set(id, { url: URL.createObjectURL(file), name: file.name, isPdf: file.type === 'application/pdf' });
  },
  remove(id) {
    const old = this.local.get(id);
    if (old) URL.revokeObjectURL(old.url);
    this.local.delete(id);
  }
};

function currentFile(doc) {
  const local = documentStore.local.get(doc.id);
  if (local) return local;
  if (!doc.file) return null;
  return { url: doc.file, name: doc.file.split('/').pop(), isPdf: /\.pdf$/i.test(doc.file) };
}

function el(tag, props = {}, ...children) {
  const node = Object.assign(document.createElement(tag), props);
  node.append(...children);
  return node;
}

function renderDocument(doc, card, ownerMode) {
  const file = currentFile(doc);
  const frame = el('div', { className: doc.id === 'diploma' ? 'frame certificate' : 'frame' });
  if (!file) frame.append(el('p', { textContent: ownerMode ? 'No file selected yet.' : 'Available on request.' }));
  else if (file.isPdf) frame.append(el('iframe', { src: file.url, title: `${doc.title} preview` }));
  else frame.append(el('img', { src: file.url, alt: `${doc.title} preview` }));

  const actions = el('div', { className: 'actions' });
  if (file) {
    actions.append(
      el('a', { className: 'btn btn-small', href: file.url, target: '_blank', rel: 'noopener', textContent: 'View Document' }),
      el('a', { className: 'btn btn-small btn-outline', href: file.url, download: file.name, textContent: doc.id === 'cv' ? 'Download CV' : 'Download' })
    );
  }

  const error = el('p', { className: 'error' });
  error.setAttribute('role', 'alert');
  const input = el('input', { type: 'file', className: 'visually-hidden', accept: '.pdf,.jpg,.jpeg,.png' });
  input.addEventListener('change', () => {
    const chosen = input.files[0];
    if (!chosen) return;
    const problem = checkFile(chosen);
    if (problem) { error.textContent = problem; input.value = ''; return; }
    documentStore.save(doc.id, chosen);
    renderDocument(doc, card, ownerMode);
  });
  const controls = el('div', { className: 'actions owner-only' },
    el('label', { className: 'btn btn-small btn-outline' }, file ? 'Replace' : 'Upload', input));
  if (documentStore.local.has(doc.id)) {
    const remove = el('button', { type: 'button', className: 'btn btn-small btn-ghost', textContent: 'Remove' });
    remove.addEventListener('click', () => { documentStore.remove(doc.id); renderDocument(doc, card, ownerMode); });
    controls.append(remove);
  }

  card.replaceChildren(
    el('span', { className: 'tag', textContent: doc.type }),
    el('h3', { textContent: doc.title }),
    frame,
    el('p', { className: 'file-name', textContent: file ? file.name : '' }),
    actions, controls, error
  );
}

function initDocuments(ownerMode) {
  const grid = document.getElementById('documentGrid');
  DOCUMENTS.forEach(doc => {
    // Visitors do not need to see empty optional slots.
    if (!ownerMode && !doc.file && (doc.id === 'training' || doc.id === 'other')) return;
    const card = el('article', { className: 'card' });
    grid.append(card);
    renderDocument(doc, card, ownerMode);
  });
}
