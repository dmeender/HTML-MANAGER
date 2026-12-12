// Only stable catalog paths are stored. Resolve them against the current catalog on display.
function pageList(key, limit = Infinity) {
  let files = [];
  try {
    const saved = JSON.parse(localStorage.getItem(key));
    if (Array.isArray(saved)) files = saved.filter(file => typeof file === 'string');
  } catch { /* Local storage may be disabled. */ }

  function save(next) {
    files = next.slice(0, limit);
    try {
      localStorage.setItem(key, JSON.stringify(files));
    } catch {
      document.getElementById('storageNotice').hidden = false;
    }
  }
  return {
    has: file => files.includes(file),
    add: file => save([file, ...files.filter(item => item !== file)]),
    remove: file => save(files.filter(item => item !== file)),
    clear: () => save([]),
    items: () => files.slice()
  };
}

const favorites = pageList('unterricht-favorites-v1');
const recent = pageList('unterricht-recent-v1', 12);

function drawCode(canvas, url) {
  const code = new QRCode(0, 0); // auto size, error correction M
  code.addData(url);
  code.make();
  const size = code.getModuleCount();
  const scale = Math.ceil(1024 / (size + 8));
  canvas.width = canvas.height = (size + 8) * scale;
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = '#fff';
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.fillStyle = '#000';
  for (let row = 0; row < size; row++) {
    for (let col = 0; col < size; col++) {
      if (code.isDark(row, col)) ctx.fillRect((col + 4) * scale, (row + 4) * scale, scale, scale);
    }
  }
}

function showCode(page) {
  const canvas = $('qrCanvas');
  const url = new URL(page.file, siteRoot).href;
  drawCode(canvas, url);
  $('qrTitle').textContent = page.title;
  $('qrDownload').href = canvas.toDataURL('image/png');
  $('qrDownload').download = page.file.split('/').pop().replace(/\.html$/i, '') + '-QR.png';
  $('qrDialog').showModal();
}
