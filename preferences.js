const preferences = (() => {
  const key = 'unterricht-settings-v1';
  const defaults = {theme:'system', size:'normal', spacing:'normal', idle:'0'};
  const choices = {
    theme:['system','light','dark'], size:['small','normal','large'],
    spacing:['compact','normal','roomy'], idle:['0','5','15','30','60']
  };
  const settings = {...defaults};
  try {
    const saved = JSON.parse(localStorage.getItem(key));
    for (const name in defaults) {
      if (choices[name].includes(saved?.[name])) settings[name] = saved[name];
    }
  } catch {}
  const system = window.matchMedia('(prefers-color-scheme: dark)');
  let themeButtons = [];
  function apply() {
    const root = document.documentElement.dataset;
    root.theme = settings.theme === 'system' ? (system.matches ? 'dark' : 'light') : settings.theme;
    for (const [button, mode] of themeButtons) {
      button.setAttribute('aria-pressed',String(root.theme === mode));
    }
    root.size = settings.size;
    root.spacing = settings.spacing;
  }
  apply();
  system.addEventListener('change',apply);

  let timer, deadline = 0;
  function stop() {
    clearTimeout(timer);
    deadline = 0;
  }
  function check() {
    if (!deadline) return false;
    if (Date.now() < deadline) return false;
    stop();
    showLock();
    $('lockError').textContent = 'Der Manager wurde wegen Inaktivität gesperrt.';
    return true;
  }
  function schedule() {
    if (!check() && deadline) timer = setTimeout(schedule, Math.max(1,deadline-Date.now()));
  }
  function start() {
    stop();
    if (settings.idle === '0' || !$('lockScreen').hidden) return;
    deadline = Date.now() + Number(settings.idle)*60000;
    schedule();
  }
  function activity(event) {
    if (!deadline || !event.isTrusted) return;
    if (check()) {
      event.preventDefault();
      event.stopImmediatePropagation();
    } else {
      deadline = Date.now() + Number(settings.idle)*60000;
    }
  }

  function init() {
    const dialog = $('settingsDialog');
    const form = $('settingsForm');
    const notice = $('settingsNotice');
    function sync() {
      for (const name in defaults) form.elements[name].value = settings[name];
      form.elements.layout.value = document.body.dataset.layout;
    }
    function save() {
      const layout = form.elements.layout.value;
      for (const name in defaults) settings[name] = form.elements[name].value;
      apply();
      if (layout !== document.body.dataset.layout) setLayout(layout);
      start();
      try {
        localStorage.setItem(key,JSON.stringify(settings));
        notice.textContent = 'Ansicht bis zum Neuladen. Weitere Einstellungen sind gespeichert.';
      } catch {
        notice.textContent = 'Speichern nicht möglich. Die Auswahl gilt bis zum Neuladen.';
      }
    }
    $('settingsButton').onclick = () => {
      maskPasswords();
      sync();
      notice.textContent = 'Beim Neuladen startet der Manager in der Kompaktansicht.';
      dialog.showModal();
    };
    themeButtons = [[$('day'),'light'],[$('night'),'dark']];
    for (const [button, mode] of themeButtons) {
      button.onclick = () => {
        maskPasswords();
        sync();
        form.elements.theme.value = mode;
        save();
      };
    }
    apply();
    form.onchange = save;
    $('settingsReset').onclick = () => {
      Object.assign(settings,defaults);
      sync();
      form.elements.layout.value = 'compact';
      save();
    };
    for (const type of ['pointerdown','keydown','wheel','touchstart','input','click']) {
      document.addEventListener(type,activity,{capture:true,passive:false});
    }
    document.addEventListener('visibilitychange',check);
    window.addEventListener('focus',check);
    window.addEventListener('pageshow',check);
  }
  return {init,start,stop};
})();
