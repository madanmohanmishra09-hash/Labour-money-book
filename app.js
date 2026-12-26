'use strict';
/* Labour Money Book. All data is kept in this device's localStorage. No server. */

const KEY = 'labourBook.v1';
const $ = id => document.getElementById(id);

const T = {
  en: {title:'Labour Money Book',grand:'Total of both groups',today:'Today',week:'Last 7 days',month:'This month',all:'All',
    labourTab:'Labour list',recordTab:'All entries',moreTab:'More',give:'Give Money',newEntry:'Give money',editEntry:'Change entry',
    whichGroup:'Which group?',who:'Labour name',howMuch:'Money taken (₹)',erase:'Erase',namePh:'Type or tap a name',memoPh:'Note (not compulsory)',
    searchPh:'🔍 Search labour name',save:'✔ SAVE',del:'Delete this entry',when:'Date and time',auto:'Date and time added automatically',
    rename:'✏️ Rename',renameAsk:'New name for this group',people:'labour',times:'times',last:'Last',total:'Total till then',edit:'Change',
    needGroup:'Please choose the group',needName:'Please write the labour name',needAmt:'Please write the money amount',
    empty:'No entry yet.\nPress “Give Money” below.',saved:'Saved',deleted:'Deleted',undo:'Undo',cancel:'Cancel',yes:'Yes',
    delAsk:'Delete this entry?',bigAsk:'This is a large amount:',correct:'Is it correct?',
    share:'📤 Share report (WhatsApp)',csv:'📊 Download Excel file (CSV)',print:'🖨️ Print / Save as PDF',backup:'💾 Save backup file',
    restore:'📂 Restore from backup',clear:'🗑️ Delete all entries',note:'All data stays only in this phone. Save a backup file every week.',
    clearAsk:'Delete ALL entries of both groups?\nSave a backup first.',restoreAsk:'Replace everything now in this app with the backup?',
    badFile:'This is not a correct backup file',noSave:'COULD NOT SAVE. Phone storage is full or blocked.',restored:'Backup restored',
    report:'Labour money report',grandWord:'Grand total',group:'Group',date:'Date',time:'Time',name:'Name',money:'Money',memo:'Note'},
  hi: {title:'मज़दूर पैसा खाता',grand:'दोनों ग्रुप का कुल',today:'आज',week:'पिछले 7 दिन',month:'इस महीने',all:'सभी',
    labourTab:'मज़दूर सूची',recordTab:'सभी एंट्री',moreTab:'और',give:'पैसा दें',newEntry:'पैसा दें',editEntry:'एंट्री बदलें',
    whichGroup:'कौन सा ग्रुप?',who:'मज़दूर का नाम',howMuch:'लिया गया पैसा (₹)',erase:'मिटाएँ',namePh:'नाम लिखें या दबाएँ',memoPh:'टिप्पणी (ज़रूरी नहीं)',
    searchPh:'🔍 नाम खोजें',save:'✔ सेव करें',del:'यह एंट्री हटाएँ',when:'तारीख और समय',auto:'तारीख और समय अपने-आप जुड़ेंगे',
    rename:'✏️ नाम बदलें',renameAsk:'ग्रुप का नया नाम',people:'मज़दूर',times:'बार',last:'आख़िरी',total:'तब तक कुल',edit:'बदलें',
    needGroup:'ग्रुप चुनें',needName:'मज़दूर का नाम लिखें',needAmt:'रकम लिखें',
    empty:'अभी कोई एंट्री नहीं।\nनीचे “पैसा दें” दबाएँ।',saved:'सेव हो गया',deleted:'हटा दिया',undo:'वापस लें',cancel:'रद्द करें',yes:'हाँ',
    delAsk:'यह एंट्री हटाएँ?',bigAsk:'यह बड़ी रकम है:',correct:'क्या यह सही है?',
    share:'📤 रिपोर्ट भेजें (WhatsApp)',csv:'📊 Excel फ़ाइल (CSV) डाउनलोड',print:'🖨️ प्रिंट / PDF',backup:'💾 बैकअप सेव करें',
    restore:'📂 बैकअप से वापस लाएँ',clear:'🗑️ सभी एंट्री हटाएँ',note:'सारा डेटा सिर्फ़ इसी फ़ोन में रहता है। हर हफ़्ते बैकअप सेव करें।',
    clearAsk:'दोनों ग्रुप की सभी एंट्री हटाएँ?\nपहले बैकअप सेव करें।',restoreAsk:'ऐप का अभी का सारा डेटा बैकअप से बदलें?',
    badFile:'यह सही बैकअप फ़ाइल नहीं है',noSave:'सेव नहीं हुआ। फ़ोन की मेमोरी भरी या बंद है।',restored:'बैकअप वापस आ गया',
    report:'मज़दूर पैसा रिपोर्ट',grandWord:'कुल जोड़',group:'ग्रुप',date:'तारीख',time:'समय',name:'नाम',money:'रकम',memo:'टिप्पणी'},
  or: {title:'ଶ୍ରମିକ ଟଙ୍କା ଖାତା',grand:'ଦୁଇ ଗ୍ରୁପର ମୋଟ',today:'ଆଜି',week:'ଗତ 7 ଦିନ',month:'ଏହି ମାସ',all:'ସବୁ',
    labourTab:'ଶ୍ରମିକ ତାଲିକା',recordTab:'ସବୁ ଏଣ୍ଟ୍ରି',moreTab:'ଅଧିକ',give:'ଟଙ୍କା ଦିଅନ୍ତୁ',newEntry:'ଟଙ୍କା ଦିଅନ୍ତୁ',editEntry:'ଏଣ୍ଟ୍ରି ବଦଳାନ୍ତୁ',
    whichGroup:'କେଉଁ ଗ୍ରୁପ?',who:'ଶ୍ରମିକଙ୍କ ନାମ',howMuch:'ନେଇଥିବା ଟଙ୍କା (₹)',erase:'ଲିଭାନ୍ତୁ',namePh:'ନାମ ଲେଖନ୍ତୁ କିମ୍ବା ଦବାନ୍ତୁ',memoPh:'ଟିପ୍ପଣୀ (ଜରୁରୀ ନୁହେଁ)',
    searchPh:'🔍 ନାମ ଖୋଜନ୍ତୁ',save:'✔ ସେଭ୍ କରନ୍ତୁ',del:'ଏହି ଏଣ୍ଟ୍ରି ହଟାନ୍ତୁ',when:'ତାରିଖ ଓ ସମୟ',auto:'ତାରିଖ ଓ ସମୟ ନିଜେ ଯୋଡ଼ିହେବ',
    rename:'✏️ ନାମ ବଦଳାନ୍ତୁ',renameAsk:'ଗ୍ରୁପର ନୂଆ ନାମ',people:'ଶ୍ରମିକ',times:'ଥର',last:'ଶେଷ',total:'ସେପର୍ଯ୍ୟନ୍ତ ମୋଟ',edit:'ବଦଳାନ୍ତୁ',
    needGroup:'ଗ୍ରୁପ ବାଛନ୍ତୁ',needName:'ଶ୍ରମିକଙ୍କ ନାମ ଲେଖନ୍ତୁ',needAmt:'ଟଙ୍କା ପରିମାଣ ଲେଖନ୍ତୁ',
    empty:'ଏପର୍ଯ୍ୟନ୍ତ କୌଣସି ଏଣ୍ଟ୍ରି ନାହିଁ।\nତଳେ “ଟଙ୍କା ଦିଅନ୍ତୁ” ଦବାନ୍ତୁ।',saved:'ସେଭ୍ ହେଲା',deleted:'ହଟାଗଲା',undo:'ଫେରାନ୍ତୁ',cancel:'ବାତିଲ',yes:'ହଁ',
    delAsk:'ଏହି ଏଣ୍ଟ୍ରି ହଟାଇବେ?',bigAsk:'ଏହା ଏକ ବଡ଼ ରାଶି:',correct:'ଏହା ଠିକ୍ କି?',
    share:'📤 ରିପୋର୍ଟ ପଠାନ୍ତୁ (WhatsApp)',csv:'📊 Excel ଫାଇଲ (CSV) ଡାଉନଲୋଡ୍',print:'🖨️ ପ୍ରିଣ୍ଟ / PDF',backup:'💾 ବ୍ୟାକଅପ୍ ସେଭ୍ କରନ୍ତୁ',
    restore:'📂 ବ୍ୟାକଅପରୁ ଫେରାଇ ଆଣନ୍ତୁ',clear:'🗑️ ସବୁ ଏଣ୍ଟ୍ରି ହଟାନ୍ତୁ',note:'ସବୁ ତଥ୍ୟ କେବଳ ଏହି ଫୋନରେ ରହେ। ପ୍ରତି ସପ୍ତାହରେ ବ୍ୟାକଅପ୍ ସେଭ୍ କରନ୍ତୁ।',
    clearAsk:'ଦୁଇ ଗ୍ରୁପର ସବୁ ଏଣ୍ଟ୍ରି ହଟାଇବେ?\nପ୍ରଥମେ ବ୍ୟାକଅପ୍ ସେଭ୍ କରନ୍ତୁ।',restoreAsk:'ଆପରେ ଥିବା ସବୁ ତଥ୍ୟ ବଦଳରେ ବ୍ୟାକଅପ୍ ରଖିବେ?',
    badFile:'ଏହା ସଠିକ୍ ବ୍ୟାକଅପ୍ ଫାଇଲ ନୁହେଁ',noSave:'ସେଭ୍ ହେଲା ନାହିଁ। ଫୋନ ମେମୋରୀ ପୂର୍ଣ୍ଣ କିମ୍ବା ବନ୍ଦ।',restored:'ବ୍ୟାକଅପ୍ ଫେରିଆସିଲା',
    report:'ଶ୍ରମିକ ଟଙ୍କା ରିପୋର୍ଟ',grandWord:'ସର୍ବମୋଟ',group:'ଗ୍ରୁପ',date:'ତାରିଖ',time:'ସମୟ',name:'ନାମ',money:'ଟଙ୍କା',memo:'ଟିପ୍ପଣୀ'}
};

Object.assign(T.en, {grand:'Total of all groups',calTab:'📅 Calendar',addGroup:'＋ Add group',newGroup:'Name of the new group',remove:'🗑️ Remove',removeAsk:'Remove this empty group?',
  shareWA:'📲 Share on WhatsApp',sharePic:'🖼️ Share colour picture',shareMsg:'💬 Share as message',workDays:'Working days',dayNone:'No money given on this day',shareDay:'📲 Share this day',more:'picture'});
Object.assign(T.hi, {grand:'सभी ग्रुप का कुल',calTab:'📅 कैलेंडर',addGroup:'＋ ग्रुप जोड़ें',newGroup:'नए ग्रुप का नाम',remove:'🗑️ हटाएँ',removeAsk:'यह खाली ग्रुप हटाएँ?',
  shareWA:'📲 WhatsApp पर भेजें',sharePic:'🖼️ रंगीन फ़ोटो भेजें',shareMsg:'💬 संदेश के रूप में भेजें',workDays:'काम के दिन',dayNone:'इस दिन कोई पैसा नहीं दिया',shareDay:'📲 इस दिन की रिपोर्ट भेजें',more:'फ़ोटो'});
Object.assign(T.or, {grand:'ସବୁ ଗ୍ରୁପର ମୋଟ',calTab:'📅 କ୍ୟାଲେଣ୍ଡର',addGroup:'＋ ଗ୍ରୁପ ଯୋଡ଼ନ୍ତୁ',newGroup:'ନୂଆ ଗ୍ରୁପର ନାମ',remove:'🗑️ ହଟାନ୍ତୁ',removeAsk:'ଏହି ଖାଲି ଗ୍ରୁପ ହଟାଇବେ?',
  shareWA:'📲 WhatsApp ରେ ପଠାନ୍ତୁ',sharePic:'🖼️ ରଙ୍ଗୀନ ଫଟୋ ପଠାନ୍ତୁ',shareMsg:'💬 ମେସେଜ୍ ଭାବେ ପଠାନ୍ତୁ',workDays:'କାମ ଦିନ',dayNone:'ଏହି ଦିନ କୌଣସି ଟଙ୍କା ଦିଆଯାଇନାହିଁ',shareDay:'📲 ଏହି ଦିନର ରିପୋର୍ଟ ପଠାନ୍ତୁ',more:'ଫଟୋ'});

Object.assign(T.en,{sharePdf:'📄 Share PDF file',saved2:'File saved in Downloads. In WhatsApp press 📎 → Document and choose it.'});
Object.assign(T.hi,{sharePdf:'📄 PDF फ़ाइल भेजें',saved2:'फ़ाइल Downloads में सेव हुई। WhatsApp में 📎 → Document दबाकर चुनें।'});
Object.assign(T.or,{sharePdf:'📄 PDF ଫାଇଲ ପଠାନ୍ତୁ',saved2:'ଫାଇଲ Downloads ରେ ସେଭ୍ ହେଲା। WhatsApp ରେ 📎 → Document ଦବାଇ ବାଛନ୍ତୁ।'});

/* ---------- data ---------- */
// Money is stored as whole paise so that totals never drift.
const MAX_GROUPS = 40;
const EMOJI = ['🟩','🟦','🟧','🟪','🟥','🔷','🟫','⬛'];
const COLORS = ['#15803d','#1d4ed8','#c2410c','#7e22ce','#be123c','#0f766e','#92400e','#334155'];
const blank = () => ({version:1, groups:['Group 1','Group 2'], entries:[], lang:'en', size:0});

function clean(d){
  if (!d || !Array.isArray(d.groups) || !Array.isArray(d.entries)) throw new Error('bad');
  const out = blank();
  // a removed group stays as null so that the other groups keep their number
  out.groups = d.groups.slice(0, MAX_GROUPS).map((n,i) => n === null ? null : String(n || 'Group ' + (i+1)).slice(0,30));
  out.entries = d.entries.map(e => {
    if (!e || !Number.isInteger(e.g) || e.g < 0 || e.g >= MAX_GROUPS || !Number.isSafeInteger(e.paise) || e.paise <= 0 ||
        !String(e.name || '').trim() || !Number.isFinite(e.at)) throw new Error('bad');
    return {id:String(e.id), g:e.g, name:String(e.name).slice(0,60), paise:e.paise, at:e.at, memo:String(e.memo || '').slice(0,100)};
  });
  for (const e of out.entries) {
    while (out.groups.length <= e.g) out.groups.push(null);
    if (out.groups[e.g] === null) out.groups[e.g] = 'Group ' + (e.g+1);
  }
  if (!out.groups.some(n => n !== null)) out.groups = blank().groups;
  out.lang = T[d.lang] ? d.lang : 'en';
  out.size = [-1,0,1,2,3].includes(d.size) ? d.size : 0;
  return out;
}

function load(){
  const raw = (() => { try { return localStorage.getItem(KEY); } catch { return null; } })();
  if (!raw) return blank();
  try { return clean(JSON.parse(raw)); }
  catch {
    // keep the unreadable copy instead of overwriting it
    try { localStorage.setItem(KEY + '.damaged-' + Date.now(), raw); } catch {}
    return blank();
  }
}

let data = load();
let view = 'L', filterG = 0, period = 'today';
const opened = new Set();

const t = k => T[data.lang][k];
function persist(){
  try { localStorage.setItem(KEY, JSON.stringify(data)); return true; }
  catch { return false; }
}
// Apply a change only if it can really be written.
function commit(change){
  const before = JSON.stringify(data);
  change();
  if (persist()) { render(); return true; }
  data = JSON.parse(before);
  render(); toast(t('noSave'));
  $('error').textContent = '⚠️ ' + t('noSave'); // the toast is hidden behind an open form
  return false;
}

/* ---------- helpers ---------- */
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const rupees = p => '₹' + (p/100).toLocaleString('en-IN', {minimumFractionDigits: p%100 ? 2 : 0, maximumFractionDigits:2});
const norm = s => s.normalize('NFC').trim().replace(/\s+/g,' ');
const keyOf = s => norm(s).toLowerCase();
const sum = list => list.reduce((a,e) => a + e.paise, 0);
const pad = n => String(n).padStart(2,'0');
const dayStr = ms => { const d = new Date(ms); return `${pad(d.getDate())}-${pad(d.getMonth()+1)}-${d.getFullYear()}`; };
const timeStr = ms => new Date(ms).toLocaleTimeString('en-IN', {hour:'2-digit', minute:'2-digit', hour12:true});
const stamp = ms => `${dayStr(ms)}, ${timeStr(ms)}`;
const localInput = ms => { const d = new Date(ms); return `${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`; };

function since(p){
  const d = new Date(); d.setHours(0,0,0,0);
  if (p === 'week') d.setDate(d.getDate() - 6);
  if (p === 'month') d.setDate(1);
  return p === 'all' ? -Infinity : d.getTime();
}
const live = () => data.groups.map((n,i) => i).filter(i => data.groups[i] !== null);
const isToday = e => dayStr(e.at) === dayStr(Date.now());

// entries of one group, oldest first
const ofGroup = g => data.entries.filter(e => e.g === g).sort((a,b) => a.at - b.at);

function people(g){
  const map = new Map();
  for (const e of ofGroup(g)) {
    const k = keyOf(e.name);
    if (!map.has(k)) map.set(k, {key:k, name:e.name, list:[], paise:0, last:0});
    const p = map.get(k);
    p.list.push(e); p.paise += e.paise; p.last = e.at;
  }
  return [...map.values()].sort((a,b) => b.last - a.last);
}

// running (cumulative) total after each entry
function running(list){
  let s = 0;
  return new Map(list.map(e => [e.id, s += e.paise]));
}

/* ---------- screen ---------- */
function render(){
  document.documentElement.lang = data.lang;
  document.documentElement.dataset.size = data.size;
  $('lang').value = data.lang;
  document.querySelectorAll('[data-t]').forEach(el => el.textContent = t(el.dataset.t));
  $('search').placeholder = t('searchPh');
  $('name').placeholder = t('namePh');
  $('memo').placeholder = t('memoPh');

  const total = rupees(sum(data.entries));
  $('grand').textContent = total;
  $('grand').style.setProperty('--n', total.length); // shrink long numbers, never break them
  $('grandToday').textContent = `${t('today')}: ${rupees(sum(data.entries.filter(isToday)))}`;
  $('smallBtn').disabled = data.size <= -1;
  $('bigBtn').disabled = data.size >= 3;

  const groups = live();
  if (!groups.includes(filterG)) filterG = groups[0];
  $('cards').innerHTML = groups.map(g => {
    const list = ofGroup(g);
    return `<div class="card g${g%8} ${filterG===g?'on':''}">
      <button class="pickg" data-pick="${g}" aria-pressed="${filterG===g}">
        <span class="gname">${esc(data.groups[g])}</span>
        <span class="gtotal" style="--n:${rupees(sum(list)).length}">${rupees(sum(list))}</span>
        <small>${people(g).length} ${t('people')}</small>
        <small>${t('today')}: ${rupees(sum(list.filter(isToday)))}</small>
      </button>
      <div class="cardbtns"><button class="ren" data-rename="${g}">${t('rename')}</button>${
        !list.length && groups.length > 1 ? `<button class="ren" data-remove="${g}">${t('remove')}</button>` : ''}</div>
    </div>`;
  }).join('') + (data.groups.length < MAX_GROUPS || data.groups.includes(null) ? `<button class="addg" id="addGroup">${t('addGroup')}</button>` : '');

  for (const [id, v] of [['tabL','L'],['tabR','R'],['tabC','C'],['tabM','M']]) $(id).classList.toggle('sel', view === v);
  $('labourView').hidden = view !== 'L';
  $('recordView').hidden = view !== 'R';
  $('calView').hidden = view !== 'C';
  $('moreView').hidden = view !== 'M';
  renderList();
  renderRecords();
  renderCalendar();
}

/* ---------- calendar ---------- */
let calMonth = new Date(new Date().getFullYear(), new Date().getMonth(), 1), calDay = dayStr(Date.now());
const locale = () => ({en:'en-IN', hi:'hi-IN-u-nu-latn', or:'or-IN-u-nu-latn'})[data.lang];
const short = p => {
  const r = p/100, f = (v,u) => '₹' + Number(v.toFixed(1)) + u;
  return r >= 1e7 ? f(r/1e7,'Cr') : r >= 1e5 ? f(r/1e5,'L') : r >= 1e3 ? f(r/1e3,'k') : f(r,'');
};

function renderCalendar(){
  const y = calMonth.getFullYear(), m = calMonth.getMonth();
  $('monthName').textContent = calMonth.toLocaleDateString(locale(), {month:'long', year:'numeric'});
  const byDay = new Map();
  for (const e of data.entries) {
    const k = dayStr(e.at);
    if (!byDay.has(k)) byDay.set(k, []);
    byDay.get(k).push(e);
  }
  // 1 Jan 2023 was a Sunday
  let html = [0,1,2,3,4,5,6].map(i => `<span class="wd">${new Date(2023,0,1+i).toLocaleDateString(locale(), {weekday:'short'})}</span>`).join('');
  html += '<span></span>'.repeat(new Date(y,m,1).getDay());
  let days = 0, total = 0;
  for (let d = 1; d <= new Date(y,m+1,0).getDate(); d++) {
    const k = dayStr(new Date(y,m,d,12).getTime()), list = byDay.get(k) || [];
    if (list.length) { days++; total += sum(list); }
    const dots = [...new Set(list.map(e => e.g))].sort((a,b) => a-b).map(g => `<i class="g${g%8}"></i>`).join('');
    html += `<button class="day ${list.length?'work':''} ${k===dayStr(Date.now())?'now':''} ${k===calDay?'chosen':''}" data-day="${k}" aria-label="${k} ${list.length?rupees(sum(list)):''}">
      <b>${d}</b>${list.length ? `<span class="money-s">${short(sum(list))}</span><span class="dots">${dots}</span>` : ''}</button>`;
  }
  $('cal').innerHTML = html;
  $('monthSum').textContent = `${t('workDays')}: ${days}  •  ${rupees(total)}`;

  const list = byDay.get(calDay) || [];
  $('dayBox').innerHTML = `<p class="periodsum">📅 ${calDay}: ${rupees(sum(list))}</p>` + (list.length ? live().map(g => {
    const cum = running(ofGroup(g)), own = list.filter(e => e.g === g).sort((a,b) => b.at - a.at);
    return own.length ? `<div class="records g${g%8}"><h4><span>${esc(data.groups[g])}</span><span>${rupees(sum(own))}</span></h4>${own.map(e => itemHtml(e, cum.get(e.id), true)).join('')}</div>` : '';
  }).join('') + `<button class="wide wa" id="dayShare">${t('shareDay')}</button>` : `<p class="empty">${t('dayNone')}</p>`);
}

function itemHtml(e, cum, showName){
  return `<div class="item">
    <div class="info">${showName ? `<b>${esc(e.name)}</b>` : ''}<small>${stamp(e.at)}</small>${e.memo ? `<small>📝 ${esc(e.memo)}</small>` : ''}</div>
    <div class="amt">${rupees(e.paise)}<small>${t('total')}: ${rupees(cum)}</small></div>
    <button class="edit" data-edit="${esc(e.id)}" aria-label="${t('edit')}">✏️</button>
  </div>`;
}

function renderList(){
  const q = keyOf($('search').value);
  const list = people(filterG).filter(p => p.key.includes(q));
  $('list').innerHTML = list.length ? list.map(p => {
    const id = filterG + '|' + p.key, cum = running(p.list), isOpen = opened.has(id);
    return `<div class="person g${filterG%8}">
      <div class="phead">
        <button class="open" data-open="${esc(id)}" aria-expanded="${isOpen}">
          <span><span class="pname">${isOpen?'▾':'▸'} ${esc(p.name)}</span>
          <small>${p.list.length} ${data.lang === 'en' && p.list.length === 1 ? 'time' : t('times')} · ${t('last')}: ${dayStr(p.last)}</small></span>
          <span class="ptotal">${rupees(p.paise)}</span>
        </button>
        <button class="plus" data-plus="${esc(p.name)}" aria-label="${t('give')} ${esc(p.name)}">＋</button>
      </div>
      ${isOpen ? `<div class="hist">${[...p.list].reverse().map(e => itemHtml(e, cum.get(e.id))).join('')}</div>` : ''}
    </div>`;
  }).join('') : `<p class="empty">${esc(t('empty')).replace('\n','<br>')}</p>`;
}

function renderRecords(){
  document.querySelectorAll('#period button').forEach(b => b.classList.toggle('sel', b.dataset.p === period));
  const from = since(period);
  const shown = data.entries.filter(e => e.at >= from);
  $('periodSum').textContent = `${t(period)}: ${rupees(sum(shown))}`;
  $('records').innerHTML = live().map(g => {
    const all = ofGroup(g), cum = running(all);
    const list = all.filter(e => e.at >= from).reverse();
    return `<div class="records g${g%8}"><h4><span>${esc(data.groups[g])}</span><span>${rupees(sum(list))}</span></h4>
      ${list.map(e => itemHtml(e, cum.get(e.id), true)).join('') || '<p class="empty">—</p>'}</div>`;
  }).join('');
}

/* ---------- entry form ---------- */
let form = {g:null, id:null};

function parseAmount(){
  // accept Hindi and Odia digits too
  const s = $('amount').value.replace(/[०-९]/g, c => c.charCodeAt(0) - 0x966)
    .replace(/[୦-୯]/g, c => c.charCodeAt(0) - 0xB66).replace(/[,\s₹]/g,'');
  if (!/^(\d{1,8}(\.\d{0,2})?|\.\d{1,2})$/.test(s)) return 0;
  return Math.round(Number(s) * 100);
}

function words(n){
  const a = ['','one','two','three','four','five','six','seven','eight','nine','ten','eleven','twelve','thirteen','fourteen','fifteen','sixteen','seventeen','eighteen','nineteen'];
  const b = ['','','twenty','thirty','forty','fifty','sixty','seventy','eighty','ninety'];
  const two = x => x < 20 ? a[x] : b[Math.floor(x/10)] + (x%10 ? ' ' + a[x%10] : '');
  const parts = [];
  for (const [v, label] of [[10000000,'crore'],[100000,'lakh'],[1000,'thousand'],[100,'hundred']]) {
    if (n >= v) { parts.push(two(Math.floor(n/v)) + ' ' + label); n %= v; }
  }
  if (n) parts.push(two(n));
  return parts.join(' ');
}

function amountWords(p){
  if (!p) return '';
  const r = Math.floor(p/100), ps = p % 100;
  if (data.lang === 'en') return [r ? words(r) + ' rupees' : '', ps ? words(ps) + ' paise' : ''].filter(Boolean).join(' and ');
  const units = data.lang === 'hi' ? ['करोड़','लाख','हज़ार','सौ','रुपये','पैसे'] : ['କୋଟି','ଲକ୍ଷ','ହଜାର','ଶହ','ଟଙ୍କା','ପଇସା'];
  let n = r; const out = [];
  [10000000,100000,1000,100].forEach((v,i) => { if (n >= v) { out.push(Math.floor(n/v) + ' ' + units[i]); n %= v; } });
  if (n) out.push(String(n));
  return (r ? out.join(' ') + ' ' + units[4] : '') + (ps ? ` ${ps} ${units[5]}` : '');
}

function formChanged(){
  const p = parseAmount(), name = norm($('name').value);
  $('words').textContent = amountWords(p);
  $('summary').textContent = [name, form.g === null ? '' : data.groups[form.g], p ? rupees(p) : ''].filter(Boolean).join('  •  ');
  $('error').textContent = '';
}

function renderPick(){
  $('groupPick').innerHTML = live().map(g =>
    `<button type="button" class="g${g%8} ${form.g===g?'sel':''}" data-g="${g}" aria-pressed="${form.g===g}">${form.g===g?'✔ ':''}${esc(data.groups[g])}</button>`).join('');
  renderChips();
}

function renderChips(){
  const q = keyOf($('name').value);
  const list = form.g === null ? [] : people(form.g);
  const exact = list.some(p => p.key === q);
  $('nameChips').innerHTML = list.filter(p => exact || p.key.includes(q))
    .map(p => `<button type="button" data-name="${esc(p.name)}" class="${p.key===q?'sel':''}">${esc(p.name)}</button>`).join('');
}

function openEntry({entry, name} = {}){
  // A new entry never pre-selects a group unless it comes from a labour row.
  form = {g: entry ? entry.g : name ? filterG : null, id: entry ? entry.id : null};
  $('entryTitle').textContent = t(entry ? 'editEntry' : 'newEntry');
  $('name').value = entry ? entry.name : name || '';
  $('amount').value = entry ? entry.paise/100 : '';
  $('memo').value = entry ? entry.memo : '';
  $('whenWrap').hidden = !entry;
  $('when').value = entry ? localInput(entry.at) : '';
  $('autoTime').hidden = !!entry;
  $('autoTime').textContent = `🕒 ${t('auto')}: ${stamp(Date.now())}`;
  $('delBtn').hidden = !entry;
  renderPick(); formChanged();
  $('entryDlg').showModal();
  $('entryDlg').scrollTop = 0;
  if (name) $('amount').focus();
}

let saving = false;
async function saveEntry(ev){
  ev.preventDefault();
  if (saving) return;
  const name = norm($('name').value), paise = parseAmount();
  const err = form.g === null ? 'needGroup' : !name ? 'needName' : !paise ? 'needAmt' : null;
  if (err) { $('error').textContent = '⚠️ ' + t(err); return; }
  saving = true;
  try {
    if (paise >= 10000 * 100 && !await ask(`${t('bigAsk')}\n${rupees(paise)}\n${amountWords(paise)}\n${t('correct')}`)) return;
    const old = data.entries.find(e => e.id === form.id);
    // same person typed with different capitals keeps the first spelling
    const same = people(form.g).find(p => p.key === keyOf(name));
    let at = old ? old.at : Date.now();
    if (old && $('when').value && $('when').value !== localInput(old.at)) at = new Date($('when').value).getTime();
    const entry = {id: old ? old.id : Date.now().toString(36) + Math.random().toString(36).slice(2,8),
      g:form.g, name: same ? same.name : name, paise, at, memo: norm($('memo').value)};
    const ok = commit(() => {
      if (old) data.entries[data.entries.findIndex(e => e.id === old.id)] = entry;
      else data.entries.push(entry);
      filterG = entry.g;
      $('search').value = '';
    });
    if (!ok) return;
    $('entryDlg').close();
    toast(`✔ ${t('saved')}: ${entry.name} ${rupees(paise)}`, () => commit(() => {
      data.entries = data.entries.filter(e => e.id !== entry.id);
      if (old) data.entries.push(old);
    }));
    if (navigator.vibrate) navigator.vibrate(60);
  } finally { saving = false; }
}

/* ---------- dialogs and messages ---------- */
function ask(text, value){
  const dlg = $('askDlg'), input = $('askInput');
  $('askText').textContent = text;
  input.hidden = value === undefined;
  input.value = value || '';
  dlg.returnValue = '';
  dlg.showModal();
  return new Promise(res => dlg.addEventListener('close', () => {
    const yes = dlg.returnValue === 'yes';
    res(value === undefined ? yes : yes ? input.value : null);
  }, {once:true}));
}

let toastTimer, undoFn;
function toast(msg, undo){
  clearTimeout(toastTimer);
  undoFn = undo;
  $('toastText').textContent = msg;
  $('undo').hidden = !undo;
  $('toast').hidden = false;
  toastTimer = setTimeout(() => $('toast').hidden = true, 8000);
}

/* ---------- reports ---------- */
// one section per group. day = null means everything so far
function reportData(day){
  const list = data.entries.filter(e => !day || dayStr(e.at) === day);
  const sections = live().map(g => {
    const own = list.filter(e => e.g === g);
    const names = new Map();
    for (const e of own) {
      const k = keyOf(e.name);
      if (!names.has(k)) names.set(k, {name:e.name, paise:0});
      names.get(k).paise += e.paise;
    }
    return {g, title:data.groups[g], total:sum(own), rows:[...names.values()].sort((a,b) => b.paise - a.paise)};
  }).filter(x => x.rows.length || !day);
  return {sections, total:sum(list), when: day || stamp(Date.now())};
}

function reportText(day){
  const r = reportData(day);
  let s = `📒 *${t('report')}*\n📅 ${r.when}\n`;
  for (const x of r.sections) {
    const mark = EMOJI[x.g%8];
    s += `\n${mark} *${x.title}: ${rupees(x.total)}*\n`;
    for (const p of x.rows) s += `   👷 ${p.name}: ${rupees(p.paise)}\n`;
  }
  return s + `\n💰 *${t('grandWord')}: ${rupees(r.total)}*`;
}

// colourful report pictures; a long report continues on the next picture
function drawReport(day, MAXH = 2600){
  const r = reportData(day), W = 1080;
  const font = 'system-ui, "Noto Sans Devanagari", "Noto Sans Oriya", sans-serif';
  const blocks = [];
  for (const x of r.sections) {
    const colour = COLORS[x.g%8];
    blocks.push({head:true, colour, left:x.title, right:rupees(x.total), h:110});
    x.rows.forEach((p,i) => blocks.push({colour, group:blocks.length, title:x.title, left:p.name, right:rupees(p.paise), h:82, odd:i%2}));
  }
  const pages = [[]];
  let used = 0;
  for (const b of blocks) {
    // do not leave a group heading alone at the bottom
    if (used + b.h + (b.head ? 82 : 0) > MAXH) {
      pages.push([]); used = 0;
      if (!b.head) { pages.at(-1).push({head:true, colour:b.colour, left:b.title, right:'', h:110}); used = 110; }
    }
    pages.at(-1).push(b); used += b.h;
  }
  return pages.map((page, n) => {
    const c = document.createElement('canvas');
    c.width = W; c.height = 300 + page.reduce((a,b) => a + b.h, 0) + 190;
    const x = c.getContext('2d');
    const box = (bx,by,w,h,fill) => { x.fillStyle = fill; x.fillRect(bx,by,w,h); };
    const text = (s, tx, ty, size, fill, align = 'left', max) => {
      x.font = `bold ${size}px ${font}`; x.fillStyle = fill; x.textAlign = align; x.textBaseline = 'middle';
      x.fillText(s, tx, ty, max);
    };
    box(0,0,W,c.height,'#fbf7ee');
    box(0,0,W,260,'#14532d');
    text(t('report'), W/2, 85, 60, '#fff', 'center', 1000);
    text(r.when + (pages.length > 1 ? `  (${n+1}/${pages.length})` : ''), W/2, 180, 40, '#fde68a', 'center', 1000);
    let y = 290;
    for (const b of page) {
      if (b.head) {
        box(30,y+10,W-60,100,b.colour);
        text(b.left, 60, y+60, 48, '#fff', 'left', 540);
        text(b.right, W-60, y+60, 52, '#fff', 'right', 380);
      } else {
        box(30,y,W-60,b.h, b.odd ? '#f1ecdf' : '#ffffff');
        box(30,y,14,b.h,b.colour);
        text(b.left, 70, y+41, 40, '#1c1917', 'left', 560);
        text(b.right, W-60, y+41, 42, b.colour, 'right', 340);
      }
      y += b.h;
    }
    box(30,y+30,W-60,130,'#fbbf24');
    text(t('grandWord'), 60, y+95, 46, '#1c1917', 'left', 450);
    text(rupees(r.total), W-60, y+95, 62, '#1c1917', 'right', 480);
    return c;
  });
}

// minimal PDF writer: one A4 page for each canvas
function makePdf(canvases){
  const enc = new TextEncoder(), parts = [], offsets = [];
  let size = 0;
  const put = x => { const b = typeof x === 'string' ? enc.encode(x) : x; parts.push(b); size += b.length; };
  const obj = (n, head, stream) => {
    offsets[n] = size;
    put(`${n} 0 obj\n${head}\n`);
    if (stream) { put('stream\n'); put(stream); put('\nendstream\n'); }
    put('endobj\n');
  };
  const count = canvases.length;
  put('%PDF-1.4\n');
  obj(1, '<< /Type /Catalog /Pages 2 0 R >>');
  obj(2, `<< /Type /Pages /Count ${count} /Kids [${canvases.map((c,i) => `${3+i*3} 0 R`).join(' ')}] >>`);
  canvases.forEach((c,i) => {
    const page = 3 + i*3, W = 595, H = 842;
    const k = Math.min(W / c.width, H / c.height), w = c.width*k, h = c.height*k;
    const jpg = Uint8Array.from(atob(c.toDataURL('image/jpeg', .92).split(',')[1]), ch => ch.charCodeAt(0));
    const draw = `q ${w.toFixed(2)} 0 0 ${h.toFixed(2)} ${((W-w)/2).toFixed(2)} ${(H-h).toFixed(2)} cm /Im0 Do Q`;
    obj(page, `<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${W} ${H}] /Resources << /XObject << /Im0 ${page+2} 0 R >> >> /Contents ${page+1} 0 R >>`);
    obj(page+1, `<< /Length ${draw.length} >>`, draw);
    obj(page+2, `<< /Type /XObject /Subtype /Image /Width ${c.width} /Height ${c.height} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${jpg.length} >>`, jpg);
  });
  const xref = size, total = 3 + count*3;
  put(`xref\n0 ${total}\n0000000000 65535 f \n`);
  for (let n = 1; n < total; n++) put(String(offsets[n]).padStart(10,'0') + ' 00000 n \n');
  put(`trailer\n<< /Size ${total} /Root 1 0 R >>\nstartxref\n${xref}\n%%EOF`);
  return new File(parts, `labour-report-${localInput(Date.now()).slice(0,10)}.pdf`, {type:'application/pdf'});
}

let shareDay = null, pictures = [], pdfFile = null;
async function openShare(day = null){
  shareDay = day; pictures = [];
  $('shareBox').hidden = true;
  $('shareNote').textContent = '';
  // wa.me opens WhatsApp with the message already typed
  $('waLink').href = 'https://wa.me/?text=' + encodeURIComponent(reportText(day));
  pdfFile = makePdf(drawReport(day, 1030));
  $('preview').innerHTML = '';
  $('picBtn').disabled = true;
  $('shareDlg').showModal();
  const canvases = drawReport(day);
  for (const c of canvases) {
    const img = document.createElement('img');
    img.src = c.toDataURL('image/png'); img.alt = t('report');
    $('preview').appendChild(img);
  }
  // made ready now: phones only allow sharing straight after a tap
  const blobs = await Promise.all(canvases.map(c => new Promise(res => c.toBlob(res, 'image/png'))));
  pictures = blobs.map((b,i) => new File([b], `labour-report-${i+1}.png`, {type:'image/png'}));
  $('picBtn').disabled = false;
}

/* PLATFORM */
async function sharePictures(files){
  if (navigator.canShare && navigator.canShare({files})) {
    try { await navigator.share({files}); return; } catch (e) { if (e.name === 'AbortError') return; }
  }
  for (const f of files) download(f.name, f.type, f);
  $('shareNote').textContent = t('saved2');
}
/* END PLATFORM */

function download(name, type, content){
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([content], {type}));
  a.download = name;
  document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 2000);
}

function csv(){
  // quote every text cell; stop spreadsheet programs running a name as a formula
  const cell = v => { let s = String(v); if (/^[=+\-@\t\r]/.test(s)) s = "'" + s; return '"' + s.replace(/"/g,'""') + '"'; };
  const rows = [[t('group'),t('name'),t('date'),t('time'),t('money'),t('total'),t('memo')].map(cell)];
  for (const g of live()) for (const p of people(g)) {
    const cum = running(p.list);
    for (const e of p.list) rows.push([cell(data.groups[g]), cell(e.name), cell(dayStr(e.at)), cell(timeStr(e.at)), e.paise/100, cum.get(e.id)/100, cell(e.memo)]);
  }
  return '\ufeff' + rows.map(r => r.join(',')).join('\r\n');
}

function buildPrint(){
  $('printArea').innerHTML = `<h1>${t('report')}</h1><p>${stamp(Date.now())} · ${t('grandWord')}: <b>${rupees(sum(data.entries))}</b></p>` +
    live().map(g => `<h2>${esc(data.groups[g])}: ${rupees(sum(ofGroup(g)))}</h2>` + people(g).map(p =>
      `<h3>${esc(p.name)}: ${rupees(p.paise)}</h3><table><tr><th>${t('date')}</th><th>${t('money')}</th><th>${t('total')}</th><th>${t('memo')}</th></tr>` +
      (() => { const cum = running(p.list); return p.list.map(e => `<tr><td>${stamp(e.at)}</td><td>${rupees(e.paise)}</td><td>${rupees(cum.get(e.id))}</td><td>${esc(e.memo)}</td></tr>`).join(''); })() +
      '</table>').join('')).join('');
}

/* ---------- events ---------- */
document.addEventListener('click', async ev => {
  const b = ev.target.closest('button');
  if (!b) return;
  const d = b.dataset;
  if (d.close !== undefined) b.closest('dialog').close();
  else if (b.id === 'addGroup') {
    const free = data.groups.indexOf(null), g = free < 0 ? data.groups.length : free;
    const v = await ask(t('newGroup'), 'Group ' + (g+1));
    if (v && norm(v)) commit(() => { data.groups[g] = norm(v).slice(0,30); filterG = g; });
  }
  else if (d.remove !== undefined) {
    const g = +d.remove, name = data.groups[g];
    if (await ask(`${t('removeAsk')}\n${name}`) && !ofGroup(g).length && live().length > 1)
      if (commit(() => data.groups[g] = null)) toast(`${t('deleted')}: ${name}`, () => commit(() => data.groups[g] = name));
  }
  else if (d.day) { calDay = d.day; renderCalendar(); }
  else if (b.id === 'dayShare') openShare(calDay);
  else if (d.pick !== undefined) { filterG = +d.pick; if (view === 'M') view = 'L'; render(); }
  else if (d.rename !== undefined) {
    const g = +d.rename;
    const v = await ask(t('renameAsk'), data.groups[g]);
    if (v && norm(v)) commit(() => data.groups[g] = norm(v).slice(0,30));
  }
  else if (d.open !== undefined) { opened.has(d.open) ? opened.delete(d.open) : opened.add(d.open); renderList(); }
  else if (d.plus !== undefined) openEntry({name:d.plus});
  else if (d.edit !== undefined) openEntry({entry: data.entries.find(e => e.id === d.edit)});
  else if (d.g !== undefined) { form.g = +d.g; renderPick(); formChanged(); }
  else if (d.name !== undefined) { $('name').value = d.name; renderChips(); formChanged(); }
  else if (d.a !== undefined) {
    const next = d.a === '0' ? 0 : parseAmount() + d.a * 100;
    $('amount').value = next ? next/100 : ''; formChanged();
  }
  else if (d.p) { period = d.p; renderRecords(); }
});

// Enter on the keyboard means Yes, not the first button (Cancel)
$('askInput').addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); $('askDlg').close('yes'); } });
$('addBtn').onclick = () => openEntry();
$('entryForm').addEventListener('submit', saveEntry);
$('name').oninput = () => { renderChips(); formChanged(); };
$('amount').oninput = formChanged;
$('search').oninput = renderList;
$('tabL').onclick = () => { view = 'L'; render(); };
$('tabR').onclick = () => { view = 'R'; render(); };
$('tabM').onclick = () => { view = 'M'; render(); };
$('lang').onchange = e => commit(() => data.lang = e.target.value);
$('smallBtn').onclick = () => commit(() => data.size = Math.max(-1, data.size - 1));
$('bigBtn').onclick = () => commit(() => data.size = Math.min(3, data.size + 1));
$('tabC').onclick = () => { view = 'C'; render(); };
const moveMonth = step => {
  calMonth = new Date(calMonth.getFullYear(), calMonth.getMonth() + step, 1);
  calDay = dayStr(calMonth.getTime());
  renderCalendar();
};
$('prevMonth').onclick = () => moveMonth(-1);
$('nextMonth').onclick = () => moveMonth(1);
$('waBtn').onclick = () => openShare();
$('picBtn').onclick = () => sharePictures(pictures);
$('pdfBtn').onclick = () => sharePictures([pdfFile]);
$('undo').onclick = () => { $('toast').hidden = true; if (undoFn) undoFn(); undoFn = null; };

$('delBtn').onclick = async () => {
  const old = data.entries.find(e => e.id === form.id);
  if (!old || !await ask(`${t('delAsk')}\n${old.name} – ${rupees(old.paise)}`)) return;
  if (commit(() => data.entries = data.entries.filter(e => e.id !== old.id))) {
    $('entryDlg').close();
    toast(`${t('deleted')}: ${old.name} ${rupees(old.paise)}`, () => commit(() => data.entries.push(old)));
  }
};

$('shareBtn').onclick = () => openShare();
$('csvBtn').onclick = () => download(`labour-money-${localInput(Date.now()).slice(0,10)}.csv`, 'text/csv;charset=utf-8', csv());
$('printBtn').onclick = () => { buildPrint(); window.print(); };
window.addEventListener('beforeprint', buildPrint);
$('backupBtn').onclick = () => download(`labour-backup-${localInput(Date.now()).slice(0,10)}.json`, 'application/json', JSON.stringify(data));
$('restoreBtn').onclick = () => $('restoreFile').click();
$('restoreFile').onchange = async ev => {
  const file = ev.target.files[0];
  ev.target.value = '';
  if (!file) return;
  let next;
  try { next = clean(JSON.parse(await file.text())); } catch { toast(t('badFile')); return; }
  if (!await ask(t('restoreAsk'))) return;
  const old = data;
  if (commit(() => data = next)) toast(t('restored'), () => commit(() => data = old));
};
$('clearBtn').onclick = async () => {
  if (!data.entries.length || !await ask(t('clearAsk'))) return;
  const old = data.entries;
  if (commit(() => data.entries = [])) toast(t('deleted'), () => commit(() => data.entries = old.concat(data.entries)));
};

/* voice typing for the name, where the browser supports it */
const Speech = window.SpeechRecognition || window.webkitSpeechRecognition;
if (!Speech) $('mic').hidden = true;
else $('mic').onclick = () => {
  const r = new Speech();
  r.lang = {en:'en-IN', hi:'hi-IN', or:'or-IN'}[data.lang];
  r.onresult = e => { $('name').value = e.results[0][0].transcript.replace(/[.।]$/,''); renderChips(); formChanged(); };
  r.onend = () => $('mic').classList.remove('live');
  $('mic').classList.add('live');
  try { r.start(); } catch { $('mic').classList.remove('live'); }
};

// another tab of the app saved something: show it
window.addEventListener('storage', e => { if (e.key === KEY) { data = load(); render(); } });
// refresh "today" totals when the app is opened again
document.addEventListener('visibilitychange', () => { if (!document.hidden) render(); });

if (navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(() => {});
if ('serviceWorker' in navigator && location.protocol.startsWith('http')) navigator.serviceWorker.register('sw.js');
render();
