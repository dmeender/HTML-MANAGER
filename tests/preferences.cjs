const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const source = fs.readFileSync(require.resolve('../preferences.js'),'utf8');
const storage = new Map();

function setup() {
  let now = 0, pending, locks = 0;
  const listeners = {};
  const listen = (event,fn) => { listeners[event]=fn; };
  const system = {matches:true,addEventListener:listen};
  const document = {documentElement:{dataset:{}},body:{dataset:{layout:'list'}},addEventListener:listen};
  const fields = Object.fromEntries(['layout','theme','size','spacing','idle'].map(k=>[k,{}]));
  const themeButton = () => ({setAttribute(name,value){this[name]=value}});
  const controls = {day:themeButton(),night:themeButton(),settingsDialog:{showModal(){}},settingsForm:{elements:fields},lockScreen:{hidden:true}};
  const $ = id => controls[id] ??= {};
  const context = {
    document, $, window:{matchMedia:()=>system,addEventListener:listen},
    Date:{now:()=>now}, setTimeout:(fn,delay)=>pending={fn,at:now+delay}, clearTimeout:()=>pending=null,
    localStorage:{getItem:k=>storage.get(k),setItem:(k,v)=>storage.set(k,v)},
    setLayout:v=>document.body.dataset.layout=v,
    maskPasswords(){}, showLock(){locks++;controls.lockScreen.hidden=false}
  };
  vm.runInNewContext(source+'\npreferences.init()',context);
  $('settingsButton').onclick();
  return {fields,body:document.body,root:document.documentElement.dataset,system,listeners,$,
    save:()=>$('settingsForm').onchange(),locked:()=>locks,
    advance(ms,background=false){
      now+=ms;
      if (!background && pending && pending.at<=now) pending.fn();
    }};
}

const toolbar=setup();
assert.equal(toolbar.$('night')['aria-pressed'],'true');
toolbar.$('day').onclick();
assert.equal(toolbar.root.theme,'light');
assert.equal(toolbar.$('night')['aria-pressed'],'false');
assert.equal(setup().root.theme,'light');
toolbar.$('night').onclick();
assert.equal(toolbar.fields.theme.value,'dark');
toolbar.fields.theme.value='system';
toolbar.save();
toolbar.system.matches=false;
toolbar.listeners.change();
assert.equal(toolbar.$('day')['aria-pressed'],'true');
storage.clear();
const app=setup();
assert.equal(app.root.theme,'dark');
app.system.matches=false;
app.listeners.change();
assert.equal(app.root.theme,'light');
assert.equal(app.fields.layout.value,'list');
app.fields.theme.value='dark';
app.fields.size.value='large';
app.fields.spacing.value='compact';
app.fields.layout.value='cards';
app.save();
assert.equal(app.body.dataset.layout,'cards');
assert.equal(storage.has('unterricht-layout-v1'),false);
app.listeners.change();
assert.equal(app.root.theme,'dark');
assert.equal(setup().root.spacing,'compact');
assert.equal(setup().root.size,'large');
app.advance(7200000);
assert.equal(app.locked(),0);
for(const minutes of [5,15,30,60]){
  const test=setup();
  test.fields.idle.value=String(minutes);
  test.save();
  test.advance(minutes*60000-1000);
  test.listeners.keydown({isTrusted:true});
  test.advance(1000);
  assert.equal(test.locked(),0);
  test.advance(minutes*60000-1000);
  assert.equal(test.locked(),1);
}
const wake=setup();
wake.save();
wake.advance(7200000,true);
wake.listeners.visibilitychange();
assert.equal(wake.locked(),1);
app.$('settingsReset').onclick();
assert.equal(app.fields.idle.value,'0');
assert.equal(app.body.dataset.layout,'compact');
assert.equal(app.root.theme,'light');
console.log('Anzeige, Speicherung, Standardwerte, vier Zeitlimits und Hintergrundpause geprüft.');
