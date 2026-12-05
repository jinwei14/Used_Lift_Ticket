'use strict';

const $ = (id) => document.getElementById(id);
const form = $('post-form');
const fields = form.elements;
const storageKey = 'lift-ticket.posts.v1';
const localDate = (date = new Date()) =>
  [date.getFullYear(), String(date.getMonth() + 1).padStart(2, '0'), String(date.getDate()).padStart(2, '0')].join('-');

$('board-date').textContent = localDate().replaceAll('-', ' / ');
$('board-date').dateTime = localDate();

const examples = [
  { kind:'sell', resort:'将军山国际滑雪度假区', handoff:'14:00', end:'18:00', place:'A 区雪具大厅', description:'下午提前下山，交接后还能滑到六点。' },
  { kind:'buy', resort:'可可托海国际滑雪度假区', handoff:'13:00', start:'13:30', end:'17:00', place:'游客中心门口', description:'午后到雪场，想收一张下午的残票。' },
  { kind:'sell', resort:'万龙滑雪场', handoff:'12:30', end:'16:30', place:'双龙酒店雪具大厅', description:'午饭后离场，方便在大厅碰面。' }
].map(post => ({ ...post, date:localDate(), example:true }));

function readPosts() {
  const posts = JSON.parse(localStorage.getItem(storageKey) || '[]');
  if (!Array.isArray(posts)) throw new Error('Invalid local data');
  return posts;
}
let posts = [];
let visibleKind = 'all';
let storageAvailable = true;
function loadPosts() {
  try { posts = readPosts(); storageAvailable = true; }
  catch { storageAvailable = false; }
}
function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}
function showContact(post) {
  $('contact-context').textContent = post.resort + ' · ' + post.date + ' ' + post.handoff + ' 交接';
  $('wechat-id').textContent = post.example ? '示例票源，无实际联系人' : post.wechat;
  $('copy').hidden = !!post.example;
  $('copy-status').textContent = '';
  $('contact-dialog').showModal();
}
function card(post) {
  const selling = post.kind === 'sell';
  const article = el('article','listing');
  const head = el('div','listing-head');
  head.append(el('span','tag ' + post.kind,selling ? '出残票' : '收残票'), el('h3','',post.resort), el('span','date-label',post.date));
  const meta = el('div','meta');
  meta.append(el('span','',post.handoff + ' 交接'), el('span','',selling ? '可滑至 ' + post.end : '想滑 ' + post.start + '–' + post.end), el('span','','地点 · ' + post.place));
  const foot = el('div','listing-foot');
  const contact = el('button','button contact','查看微信');
  contact.type = 'button';
  contact.addEventListener('click',() => showContact(post));
  foot.append(el('span','origin',post.example ? '示例票源' : '本机发布'),contact);
  article.append(head, meta, el('p','description',post.description), foot);
  return article;
}
function render() {
  const all = [...posts,...examples];
  const resorts = [...new Set(all.map(post => post.resort))];
  const resort = $('resort-filter');
  const selected = resort.value;
  resort.replaceChildren(new Option('全部雪场',''), ...resorts.map(name => new Option(name,name)));
  resort.value = resorts.includes(selected) ? selected : '';
  $('resorts').replaceChildren(...resorts.map(name => new Option(name,name)));
  $('sell-count').textContent = all.filter(post => post.kind === 'sell').length;
  $('buy-count').textContent = all.filter(post => post.kind === 'buy').length;
  $('resort-count').textContent = resorts.length;
  for (const button of $('filters').querySelectorAll('button')) button.setAttribute('aria-pressed',String(button.dataset.kind === visibleKind));
  const visible = all.filter(post => (visibleKind === 'all' || post.kind === visibleKind) && (!resort.value || post.resort === resort.value));
  $('result-count').textContent = '共 ' + visible.length + ' 条';
  $('list').replaceChildren(...visible.map(card));
  if (!visible.length) $('list').append(el('p','empty','这个雪场暂时没有匹配的票源，可以切换筛选或发布一条。'));
}
$('filters').addEventListener('click',event => {
  if (!event.target.dataset.kind) return;
  visibleKind = event.target.dataset.kind;
  render();
});
$('resort-filter').addEventListener('change',render);
function updateForm() {
  const buying = fields.kind.value === 'buy';
  $('start-field').hidden = !buying;
  fields.start.disabled = !buying;
  fields.start.required = buying;
  $('end-label').textContent = buying ? '想滑到几点' : '雪票有效至';
  $('handoff-label').textContent = buying ? '预计交接时间' : '交接时间（你滑到几点）';
}
$('open-post').addEventListener('click',() => {
  form.reset();
  fields.date.min = fields.date.value = localDate();
  fields.kind.value = visibleKind === 'buy' ? 'buy' : 'sell';
  fields.resort.value = $('resort-filter').value;
  $('form-error').hidden = true;
  updateForm();
  $('post-dialog').showModal();
});
form.addEventListener('change',updateForm);
for (const button of document.querySelectorAll('.close')) button.addEventListener('click',() => button.closest('dialog').close());
function formError(message) {
  $('form-error').textContent = message;
  $('form-error').hidden = false;
}
let noticeTimer;
form.addEventListener('submit',async event => {
  event.preventDefault();
  const post = Object.fromEntries(new FormData(form));
  for (const key of Object.keys(post)) post[key] = post[key].trim();
  if (Object.values(post).some(value => !value)) return formError('请填写所有必填项，内容不能只有空格。');
  if (post.kind === 'buy' && post.handoff > post.start) return formError('交接时间应在想开始滑雪的时间之前或同时。');
  if ((post.start || post.handoff) >= post.end) return formError('结束时间应晚于开始滑雪或交接的时间。');
  const save = () => {
    const updated = [post,...readPosts()];
    localStorage.setItem(storageKey,JSON.stringify(updated));
    posts = updated;
  };
  const submitButton = form.querySelector('[type="submit"]');
  if (submitButton.disabled) return;
  submitButton.disabled = true;
  try {
    if (navigator.locks) await navigator.locks.request(storageKey,save);
    else save();
  } catch { return formError('当前浏览器无法保存，请检查本地存储空间或浏览器权限。'); }
  finally { submitButton.disabled = false; }
  visibleKind = 'all';
  $('resort-filter').value = '';
  render();
  $('post-dialog').close();
  $('notice').textContent = '已发布到本机广场';
  clearTimeout(noticeTimer);
  noticeTimer = setTimeout(() => { $('notice').textContent = ''; },3000);
});
$('copy').addEventListener('click',async () => {
  try {
    await navigator.clipboard.writeText($('wechat-id').textContent);
    $('copy-status').textContent = '微信号已复制';
  } catch { $('copy-status').textContent = '请选中上方微信号，手动复制。'; }
});
window.addEventListener('storage',event => {
  if (event.key === storageKey || event.key === null) { loadPosts(); render(); }
});
loadPosts();
render();
if (!storageAvailable) $('notice').textContent = '本地发布记录暂时无法读取';
