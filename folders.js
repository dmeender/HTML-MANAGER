const folderKey = 'unterricht-mappen-v1';
let selectedFolder = null;
let folders = [];
let storageWarning = false;

// Keep imported data separate from catalog metadata and presentation permissions.
function readFolders(raw) {
  const data = JSON.parse(raw);
  if (!Array.isArray(data)) throw Error();
  return data.map(({name, steps}) => {
    if (typeof name !== 'string' || !name.trim() || name.length > 100 || !Array.isArray(steps)) throw Error();
    return {name: name.trim(), steps: steps.map(({file, phase, minutes, notes}) => {
      if (typeof file !== 'string' || typeof phase !== 'string' || typeof notes !== 'string'
          || !Number.isInteger(minutes) || minutes < 0 || minutes > 999) throw Error();
      return {file, phase, minutes, notes};
    })};
  });
}
try {
  folders = readFolders(localStorage.getItem(folderKey) || '[]');
} catch { storageWarning = true; }

function saveFolders() {
  try {
    if (storageWarning) throw Error();
    localStorage.setItem(folderKey, JSON.stringify(folders));
  } catch {
    $('storageNotice').hidden = false;
  }
}

function folderNode(tag, text, css = '') {
  const el = document.createElement(tag);
  el.className = css;
  el.textContent = text;
  return el;
}

function folderButton(label, action, css = 'secondary-button') {
  const button = folderNode('button', label, css);
  button.type = 'button';
  button.addEventListener('click', action);
  return button;
}

function addStep(folder, page) {
  folder.steps.push({file:page.file, phase:'', minutes:0, notes:''});
  saveFolders();
}

function folderSummary(folder) {
  const n = folder.steps.length;
  const time = folder.steps.reduce((sum, step) => sum + step.minutes, 0);
  return (n === 1 ? '1 Material' : n + ' Materialien') + (time ? ' · ' + time + ' Min.' : '');
}

function chooseFolder(page, status, edit = null) {
  const dialog = $('folderDialog');
  const input = $('folderName');
  $('folderHeading').textContent = page ? 'Zur Mappe hinzufügen' : edit ? 'Mappe umbenennen' : 'Neue Unterrichtsmappe';
  $('folderTarget').textContent = page?.title || '';
  $('folderChoices').replaceChildren();
  function assign(folder) {
    addStep(folder, page);
    feedback(status,'Hinzugefügt zu „' + folder.name + '“');
    dialog.close();
  }
  if (page) {
    for (const folder of folders) {
      const included = folder.steps.some(step => step.file === page.file);
      const choice = folderButton(folder.name + (included ? ' · Bereits enthalten' : ''), () => assign(folder));
      choice.disabled = included;
      $('folderChoices').append(choice);
    }
  }
  input.value = edit?.name || '';
  input.setCustomValidity('');
  input.oninput = () => input.setCustomValidity('');
  $('saveFolder').textContent = page ? 'Neue Mappe erstellen und hinzufügen' : edit ? 'Speichern' : 'Mappe erstellen';
  $('folderForm').onsubmit = event => {
    event.preventDefault();
    const name = input.value.trim();
    if (!name || folders.some(f => f !== edit && normalize(f.name) === normalize(name))) {
      input.setCustomValidity(name ? 'Dieser Name ist bereits vergeben.' : 'Bitte einen Namen eingeben.');
      input.reportValidity();
      return;
    }
    const folder = edit || {steps:[]};
    folder.name = name;
    if (!edit) folders.unshift(folder);
    if (page) return assign(folder);
    saveFolders();
    dialog.close();
    openFolder(folder);
  };
  dialog.showModal();
  if (!page || !folders.length) input.focus();
}

function openFolder(folder) {
  selectedFolder = folder;
  resetFilters();
}

function uniqueName(name) {
  let next = name;
  for (let n = 2; folders.some(f => normalize(f.name) === normalize(next)); n++) {
    next = name.slice(0, 90) + ' (' + n + ')';
  }
  return next;
}

function exportFolder(folder) {
  const link = document.createElement('a');
  link.href = URL.createObjectURL(new Blob([JSON.stringify([folder], null, 2)], {type:'application/json'}));
  link.download = folder.name.replace(/[^\p{L}\p{N} _-]/gu, '_') + '.json';
  link.click();
  setTimeout(() => URL.revokeObjectURL(link.href), 30000);
}

async function importFolders(file) {
  if (!file) return;
  let imported;
  try {
    imported = readFolders(await file.text());
    if (!imported.length) throw Error();
  } catch {
    alert('Diese Datei enthält keine gültige Unterrichtsmappe.');
    return;
  }
  for (const folder of imported) {
    folder.name = uniqueName(folder.name);
    folders.unshift(folder);
  }
  saveFolders();
  if (!presenting && view === 'Unterrichtsmappen') openFolder(imported[0]);
}

function moveStep(folder, from, to) {
  if (from === to || from < 0 || to < 0 || from >= folder.steps.length || to >= folder.steps.length) return;
  folder.steps.splice(to, 0, folder.steps.splice(from, 1)[0]);
  saveFolders();
  render();
  const moved = $('step-' + to);
  moved.focus({preventScroll:true});
  moved.scrollIntoView({block:'nearest'});
}

function editStep(folder, step, index) {
  const page = library.get(step.file)?.page;
  const card = folderNode('article', '', 'step');
  card.id = 'step-' + index;
  card.tabIndex = -1;
  const bar = folderNode('div', '', 'folder-bar');
  const handle = folderNode('span', '⠿ ' + (index + 1), 'grip');
  handle.title = 'Zum Verschieben ziehen';
  handle.draggable = true;
  handle.ondragstart = event => event.dataTransfer.setData('application/x-lesson-step', String(index));
  card.ondragover = event => {
    if (event.dataTransfer.types.includes('application/x-lesson-step')) event.preventDefault();
  };
  card.ondrop = event => {
    const source = event.dataTransfer.getData('application/x-lesson-step');
    if (!/^\d+$/.test(source)) return;
    event.preventDefault();
    moveStep(folder, Number(source), index);
  };
  const up = folderButton('↑', () => moveStep(folder,index,index-1));
  const down = folderButton('↓', () => moveStep(folder,index,index+1));
  up.disabled = index === 0;
  down.disabled = index === folder.steps.length - 1;
  up.setAttribute('aria-label','Nach oben');
  down.setAttribute('aria-label','Nach unten');
  bar.append(handle,folderNode('h3',page?.title || 'Material nicht im Katalog'),up,down,
    folderButton('Entfernen', () => {
      if (!confirm('Diesen Schritt einschließlich Notizen aus der Mappe entfernen?')) return;
      folder.steps.splice(index,1);
      saveFolders();
      render();
    }));
  card.append(bar);
  if (!page?.presentable) card.append(folderNode('small','Wird beim Präsentieren übersprungen.'));
  const fields = folderNode('div','','step-fields');
  for (const [key,label] of [['phase','Unterrichtsphase'],['minutes','Minuten'],['notes','Private Notizen']]) {
    const wrapper = folderNode('label',label);
    const input = document.createElement(key === 'notes' ? 'textarea' : 'input');
    input.value = step[key] || '';
    if (key === 'minutes') {
      input.type = 'number';
      input.min = 0;
      input.max = 999;
    }
    input.oninput = () => {
      if (key === 'minutes') {
        step.minutes = Math.max(0, Math.min(999, Math.round(Number(input.value) || 0)));
        if (input.value) input.value = step.minutes;
        $('count').textContent = folderSummary(folder);
      } else step[key] = input.value;
      saveFolders();
    };
    wrapper.append(input);
    fields.append(wrapper);
  }
  card.append(fields);
  if (page) card.append(resourceActions(page));
  return card;
}

function renderFolders(matches) {
  if (storageWarning) $('storageNotice').hidden = false;
  const panel = $('catalog');
  const folder = selectedFolder;
  const bar = folderNode('div','','folder-bar');
  panel.append(bar);
  if (!folder) {
    const upload = document.createElement('input');
    upload.type = 'file';
    upload.accept = '.json,application/json';
    upload.hidden = true;
    upload.onchange = () => { importFolders(upload.files[0]); upload.value = ''; };
    bar.append(folderButton('＋ Neue Mappe', () => chooseFolder(), 'lumara-create'),
      folderButton('Importieren', () => upload.click()), upload);
    const grid = folderNode('div','','folder-grid');
    const shown = folders.filter(f => matches(f.name,...f.steps.map(s => library.get(s.file)?.page.title || '')));
    $('count').textContent = shown.length === 1 ? '1 Mappe' : shown.length + ' Mappen';
    for (const item of shown) {
      const tile = folderButton('', () => openFolder(item), 'folder-tile');
      tile.append(folderNode('strong',item.name),folderNode('span',folderSummary(item)));
      grid.append(tile);
    }
    if (shown.length) panel.append(grid);
    else panel.append(folderNode('p', folders.length ? 'Keine passende Mappe gefunden.' :
      'Erstelle deine erste Mappe oder füge eine Unterrichtsseite direkt aus den Favoriten hinzu.'));
    return;
  }
  $('heading').textContent = folder.name;
  $('count').textContent = folderSummary(folder);
  $('search').placeholder = 'In allen Mappen suchen';
  bar.append(folderButton('← Alle Mappen', () => openFolder(null)),
    folderButton('Umbenennen', () => chooseFolder(null,null,folder)),
    folderButton('Duplizieren', () => {
      const copy = {name:uniqueName(folder.name.slice(0,90)+' – Kopie'),steps:folder.steps.map(s=>({...s}))};
      folders.unshift(copy);
      saveFolders();
      openFolder(copy);
    }),
    folderButton('Exportieren', () => exportFolder(folder)),
    folderButton('Löschen', () => {
      if (!confirm('Mappe „'+folder.name+'“ mit allen Notizen löschen? Die Unterrichtsseiten bleiben erhalten.')) return;
      folders.splice(folders.indexOf(folder),1);
      saveFolders();
      openFolder(null);
    }));
  const controls = folderNode('div','','folder-bar');
  const select = document.createElement('select');
  select.setAttribute('aria-label','Material auswählen');
  select.add(new Option('Material auswählen …',''));
  const groups = new Map();
  for (const {page,subject,group} of library.values()) {
    if (!folder.steps.some(s => s.file === page.file)) {
      if (!groups.has(group)) {
        const section = document.createElement('optgroup');
        section.label = subject.name+' · '+group.name;
        groups.set(group,section);
        select.append(section);
      }
      groups.get(group).append(new Option(page.title,page.file));
    }
  }
  const add = folderButton('Hinzufügen', () => {
    addStep(folder,library.get(select.value).page);
    render();
    $('step-'+(folder.steps.length-1)).focus();
  });
  add.disabled = true;
  select.onchange = () => add.disabled = !select.value;
  const pages = lessonPages(folder);
  const start = folderButton('▷ Unterricht starten', () => startLesson(pages),'lumara-create');
  start.disabled = !pages.length;
  controls.append(select,add,start);
  panel.append(controls);
  if (folder.steps.length) {
    panel.append(folderNode('small',pages.length+' von '+folder.steps.length+' Schritten im Unterricht sichtbar. Phasen, Zeiten und Notizen bleiben privat.'));
  }
  folder.steps.forEach((step,i)=>panel.append(editStep(folder,step,i)));
}

function lessonPages(folder) {
  return folder.steps.map(step => library.get(step.file)?.page).filter(page => page?.presentable === true);
}

function startLesson(pages) {
  if (!pages.length) return;
  // Switch the underlying dashboard first. Closing the dialog must not reveal notes.
  if (!presenting) $('present').click();
  const dialog = $('lesson');
  let index = 0;
  function show() {
    const page = pages[index];
    const title = folderNode('h2',page.title);
    title.id = 'lessonTitle';
    title.setAttribute('aria-live','polite');
    const back = folderButton('← Zurück',()=>go(-1));
    const forward = folderButton('Weiter →',()=>go(1));
    back.disabled = index === 0;
    forward.disabled = index === pages.length-1;
    const nav = folderNode('div','','folder-bar');
    nav.append(back,folderNode('strong',(index+1)+' / '+pages.length),forward);
    dialog.replaceChildren(folderNode('span','Unterricht','eyebrow'),title,resourceActions(page),nav,
      folderButton('Zur Präsentationsansicht',()=>dialog.close()));
    if (dialog.open) (forward.disabled ? back : forward).focus();
  }
  function go(delta) {
    if (!pages[index+delta]) return;
    index += delta;
    show();
  }
  dialog.onkeydown = event => {
    if (event.key === 'ArrowRight') go(1);
    if (event.key === 'ArrowLeft') go(-1);
  };
  show();
  dialog.showModal();
}
