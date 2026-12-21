// AES-GCM payload: 16-byte salt, 12-byte IV, ciphertext with authentication tag.
async function openVault(password, encoded) {
  const data = Uint8Array.from(atob(encoded), c => c.charCodeAt(0));
  const base = await crypto.subtle.importKey('raw', new TextEncoder().encode(password),
    'PBKDF2', false, ['deriveKey']);
  const key = await crypto.subtle.deriveKey({
    name: 'PBKDF2', hash: 'SHA-256', salt: data.slice(0,16), iterations: 600000
  }, base, {name:'AES-GCM',length:256}, false, ['decrypt']);
  const bytes = await crypto.subtle.decrypt({name:'AES-GCM',iv:data.slice(16,28)}, key, data.slice(28));
  try {
    return JSON.parse(new TextDecoder().decode(bytes));
  } finally {
    new Uint8Array(bytes).fill(0);
  }
}

let passwords = null;
let lockGeneration = 0;
function showAccessInfo(page) {
  if (presenting || !passwords || !page.infoKey) return;
  maskPasswords();
  $('accessTitle').textContent = page.bundle;
  const entries = passwords['#info:' + page.infoKey];
  const values = $('accessValues');
  if (Array.isArray(entries)) {
    for (const [label, value] of entries) {
      const term = document.createElement('dt');
      const detail = document.createElement('dd');
      term.textContent = label;
      detail.textContent = value;
      values.append(term, detail);
    }
  } else {
    values.textContent = 'Zugangsinformationen fehlen. Bitte den Manager neu laden.';
  }
  $('accessInfo').showModal();
}
function maskPasswords() {
  $('accessInfo').close();
  $('accessValues').replaceChildren();
  document.querySelectorAll('.vault-row').forEach(row => row.mask());
}
function showLock() {
  preferences.stop();
  lockGeneration++;
  passwords = null;
  maskPasswords();
  document.querySelectorAll('dialog[open]').forEach(dialog => dialog.close());
  document.querySelector('header').inert = document.querySelector('.app-shell').inert = true;
  $('lockScreen').hidden = false;
  $('password').value = '';
  $('lockError').textContent = '';
  $('password').focus();
}

function passwordRow(file,label='Passwort') {
  const row = document.createElement('div');
  row.className = 'tool-password private material-password vault-row';
  const value = document.createElement('code');
  const status = document.createElement('span');
  status.setAttribute('role','status');
  const reveal = document.createElement('button');
  const copy = document.createElement('button');
  for (const button of [reveal,copy]) {
    button.type = 'button';
    button.className = 'resource-copy';
  }
  function icon(button, label, path) {
    button.title = label;
    button.setAttribute('aria-label', label);
    button.innerHTML = '<svg aria-hidden="true" viewBox="0 0 24 24"><path d="'+path+'"/></svg>';
  }
  icon(copy,label+' kopieren','M9 5H5v16h14V5h-4M9 3h6v4H9zM9 12h6m-6 4h6');
  let timer;
  row.mask = () => {
    clearTimeout(timer);
    value.textContent = '••••••••';
    icon(reveal,label+' anzeigen','M2 12Q12 -3 22 12Q12 27 2 12ZM9 12a3 3 0 1 0 6 0a3 3 0 1 0 -6 0');
    reveal.setAttribute('aria-pressed','false');
    status.textContent = '';
  };
  row.mask();
  reveal.onclick = () => {
    if (presenting || !passwords?.[file] || reveal.getAttribute('aria-pressed') === 'true') return row.mask();
    maskPasswords();
    value.textContent = passwords[file];
    icon(reveal,label+' verbergen','M3 3l18 18M2 12Q12 -3 22 12Q12 27 2 12Z');
    reveal.setAttribute('aria-pressed','true');
    timer = setTimeout(row.mask,15000);
  };
  copy.onclick = async () => {
    if (presenting || !passwords?.[file]) return;
    const generation = lockGeneration;
    const ok = await copyText(passwords[file]);
    if (generation === lockGeneration && !presenting) {
      copyFeedback(copy,status,ok ? label+' kopiert' : 'Bitte anzeigen und manuell kopieren.',ok);
    }
  };
  if(label!=='Passwort')row.classList.add('labeled-password');
  row.append(label,value,reveal,copy,status);
  return row;
}

function initVault() {
  $('accessInfo').onclose = () => {
    if (!$('accessInfo').open) $('accessValues').replaceChildren();
  };
  try { localStorage.removeItem('unterricht-dashboard-unlocked-v1'); } catch {}
  for (const link of document.querySelectorAll('.tool-card a[href], a.tool-card[href]')) {
    const file = link.getAttribute('href');
    if (!file.endsWith('.html')) continue;
    prepareMaterialLink(link,file);
    const group = document.createElement('div');
    group.className = 'vault-tool';
    link.replaceWith(group);
    group.append(link,passwordRow(file));
  }
  $('unlockForm').addEventListener('submit',async event => {
    event.preventDefault();
    const generation = ++lockGeneration;
    const submit = event.currentTarget.querySelector('button');
    submit.disabled = true;
    $('lockError').textContent = '';
    try {
      if (!window.MATERIAL_VAULT || !crypto.subtle) {
        $('lockError').textContent = 'Passwortspeicher nicht verfügbar. Bitte über HTTPS oder lokal öffnen.';
        return;
      }
      const pending = openVault($('password').value, window.MATERIAL_VAULT);
      $('password').value = '';
      const result = await pending;
      if (generation !== lockGeneration) return;
      passwords = result;
      $('lockScreen').hidden = true;
      preferences.start();
      document.querySelector('header').inert = document.querySelector('.app-shell').inert = false;
      $('search').focus();
    } catch {
      $('lockError').textContent = 'Passwort falsch oder Passwortspeicher beschädigt.';
      $('password').focus();
    } finally { submit.disabled = false; }
  });
  window.addEventListener('pagehide',showLock);
  document.addEventListener('visibilitychange',()=>{if(document.hidden)maskPasswords()});
  showLock();
}
