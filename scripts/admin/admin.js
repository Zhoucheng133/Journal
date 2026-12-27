const $ = selector => document.querySelector(selector);
const dialog = $('dialog');
const form = $('#editor');
const fields = $('#fields');
const query = $('#query');
const list = $('#list');
const names = { projects: '开发项目', travel: '游记目的地', featured: '首页推荐' };
const types = { application: '应用', service: '服务', script: '脚本' };
const platforms = { d: '桌面端', m: '移动端', s: '服务器' };
const paths = {
  box: 'M12 2 2.5 7.5v10L12 23l9.5-5.5v-10L12 2Zm0 21V13l9.5-5.5M12 13 2.5 7.5M7 5l10 5.5',
  map: 'm3 6 6-3 6 3 6-3v15l-6 3-6-3-6 3zM9 3v15M15 6v15',
  star: 'm12 2 3 6.6 7 .9-5.2 5 1.4 7.2-6.2-3.6-6.2 3.6 1.4-7.2-5.2-5 7-.9z',
  external: 'M6 18 18 6M6 6h12v12',
  search: 'M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0m-2 5 6 6',
  edit: 'M13 5H5a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8M10 14l.8-4L18 2.8a2.3 2.3 0 0 1 3.2 3.3L14 13.3z',
  plus: 'M5 12h14M12 5v14', close: 'm6 6 12 12M6 18 18 6',
  trash: 'M3 6h18M9 6V3h6v3M5 6l1 15h12l1-15M10 10v7m4-7v7',
  spark: 'M10 4q1 8 8 9-7 1-8 9-1-8-8-9 7-1 8-9Zm9-2v6m-3-3h6',
  d: 'M2 4h20v13H2zM12 17v4m-4 0h8',
  m: 'M6 2h12v20H6zM11 18h2',
  s: 'M3 3h18v7H3zM3 14h18v7H3zM7 6.5h1m-1 11h1',
};
function icon(name) {
  return `<svg aria-hidden="true" viewBox="0 0 24 24"><path d="${paths[name]}"/></svg>`;
}
document.querySelectorAll('[data-icon]').forEach(el => el.innerHTML = icon(el.dataset.icon));
const esc = (value = '') => String(value).replaceAll('&', '&amp;').replaceAll('<', '&lt;')
  .replaceAll('>', '&gt;').replaceAll('"', '&quot;');

let catalog, version, view, editing, toastTimer;
let dirty = false;
let saving = false;
const items = data => view === 'projects' ? data.projects : data.travel.destinations;
const category = () => view === 'projects' ? '项目' : '目的地';

async function request(options) {
  const response = await fetch('/admin/api', options);
  const result = await response.json();
  if (!response.ok) throw new Error(result.error);
  catalog = result.catalog;
  version = result.version;
  return result;
}

function switchView() {
  const hash = location.hash.slice(1);
  view = Object.hasOwn(names, hash) ? hash : 'projects';
  document.querySelectorAll('nav a').forEach(a => a.setAttribute('aria-current', a.hash === '#' + view ? 'page' : 'false'));
  $('h1').textContent = names[view];
  document.title = names[view] + ' · Journal 管理';
  $('#create').hidden = $('#tools').hidden = view === 'featured';
  $('#filters').hidden = view !== 'projects';
  $('#create').innerHTML = icon('plus') + '新增' + category();
  query.placeholder = view === 'projects' ? '搜索项目名称、描述或框架' : '搜索目的地、国家或路径';
  query.setAttribute('aria-label', query.placeholder);
  query.value = $('#type').value = $('#status').value = '';
  render();
}

function render() {
  const { featured } = catalog.travel;
  if (view === 'featured') {
    $('#count').textContent = '';
    list.innerHTML = `<article>
      <img src="${esc(featured.cover)}" alt="${esc(featured.alt.zh)}">
      <div><small>${esc(featured.place.zh)} · ${esc(featured.place.en)}</small>
      <h2>${esc(featured.title.zh)}</h2><p>${esc(featured.title.en)}</p>
      <a href="/zh/travel/${featured.destination}/${featured.day}/" target="_blank" rel="noopener">查看游记 ${icon('external')}</a>
      <button data-edit="0">${icon('edit')} 编辑推荐</button></div></article>`;
    return;
  }
  const projects = view === 'projects';
  const records = items(catalog);
  const keyword = query.value.toLowerCase().trim();
  const type = $('#type').value;
  const status = $('#status').value;
  const rows = [];
  records.forEach((item, i) => {
    const { name, framework, detail, platform, ai, deprecated, title, slug, country, days } = item;
    const searchable = projects
      ? [name, framework, detail.cn, detail.en, item.github, ...item.language, ...(item.components ?? []).map(c => c.name + ' ' + c.framework)]
      : [title.zh, title.en, country.zh, country.en, slug];
    if (!searchable.join(' ').toLowerCase().includes(keyword)) return;
    if ((type && item.type !== type) || (status && deprecated !== (status === 'deprecated'))) return;
    const photo = item.cover || days?.[0]?.cover;
    const cells = projects ? `
      <td><div class="identity"><img src="${esc(item.icon)}" alt="">
        <div><strong>${esc(name)} ${ai ? '<span class="ai" title="Vibe Coding">' + icon('spark') + ' AI</span>' : ''}</strong>
        <small>${esc(detail.cn)}</small></div></div></td>
      <td>${types[item.type]}</td><td>${esc(framework)}</td>
      <td><div class="platform">${platform.map(p => `<span title="${platforms[p]}" aria-label="${platforms[p]}" role="img">${icon(p)}</span>`).join('') || '—'}</div></td>
      <td><span class="state ${deprecated ? 'off' : ''}"><i></i>${deprecated ? '已弃用' : '维护中'}</span></td>` : `
      <td><div class="identity">${photo ? `<img class="photo" src="${esc(photo)}" alt="">` : ''}
        <div><strong>${esc(title.zh)} · ${esc(title.en)}</strong><small>${slug}</small></div></div></td>
      <td>${esc(country.zh)}</td><td>${days.length} 天</td>
      <td>${featured.destination === slug ? '首页推荐 · ' + featured.day : '—'}</td>`;
    rows.push(`<tr>${cells}<td><button class="edit" data-edit="${i}">${icon('edit')} 编辑</button></td></tr>`);
  });
  $('#count').textContent = (rows.length === records.length ? '' : rows.length + ' / ') + records.length;
  const headings = projects ? ['项目名称', '类型', '框架', '平台', '状态'] : ['目的地', '国家 / 地区', '行程', '推荐'];
  list.innerHTML = rows.length ? `<table><thead><tr>${headings.map(h => '<th>' + h + '</th>').join('')}<th>操作</th></tr></thead>
    <tbody>${rows.join('')}</tbody></table>` : '<p class="empty">没有匹配的' + category() + '</p>';
}

function field(label, name, value, attrs = 'required') {
  return `<label>${label}<input name="${name}" value="${esc(value)}" ${attrs}></label>`;
}
function pair(label, name, value) {
  return `<div class="pair">${field(label + ' · 中文', name + 'Zh', value?.zh)}${field(label + ' · 英文', name + 'En', value?.en)}</div>`;
}
function select(label, name, options, selected) {
  return `<label>${label}<select required name="${name}">${Object.entries(options).map(([key, title]) =>
    `<option value="${key}" ${key === selected ? 'selected' : ''}>${esc(title)}</option>`).join('')}</select></label>`;
}
function check(label, name, checked) {
  return `<label><input type="checkbox" name="${name}" ${checked ? 'checked' : ''}>${label}</label>`;
}
function imageField(label, value, required = false) {
  const app = view === 'projects';
  return `<div class="image-field">${field(label, app ? 'icon' : 'cover', value,
    `list="${app ? 'icons' : 'photos'}" placeholder="输入路径或选择现有图片" ${required ? 'required' : ''}`)}
    <img ${value ? 'src="' + esc(value) + '"' : 'hidden'} alt="预览"></div>`;
}
function nested(item = {}) {
  const controls = view === 'projects'
    ? `<div class="pair">${field('组件名称', 'component', item.name)}${field('框架', 'tech', item.framework)}</div>
       ${field('GitHub', 'repo', item.github, 'type="url" required')}`
    : field('行程路径', 'day', item.slug, 'required placeholder="day1"') + imageField('当日封面（可选）', item.cover);
  return `<section class="nested"><div>${controls}</div><button type="button" data-action="drop" aria-label="移除">${icon('close')}</button></section>`;
}
function projectFields(p) {
  return `${field('项目名称', 'name', p.name)}
    <div class="pair">${select('类型', 'type', types, p.type)}${field('框架', 'framework', p.framework)}</div>
    ${field('GitHub', 'github', p.github, 'type="url" required')}
    ${imageField('项目图标', p.icon ?? '/apps/default.svg', true)}
    ${field('中文描述', 'cn', p.detail?.cn)}${field('英文描述', 'en', p.detail?.en)}
    <div class="checks">平台 ${Object.entries(platforms).map(([k, t]) => check(t, k, p.platform?.includes(k))).join('')}</div>
    <div class="checks">标记 ${check('Vibe Coding', 'ai', p.ai)}${check('已弃用', 'deprecated', p.deprecated)}</div>
    ${field('支持语言（逗号分隔）', 'language', p.language?.join(', '), 'placeholder="zh-cn, en-us"')}
    <div class="pair">${field('App Store（可选）', 'appstore', p.appstore, 'type="url"')}${field('Microsoft Store（可选）', 'msstore', p.msstore, 'type="url"')}</div>`;
}
function travelFields(d) {
  return `<small>路径对应 content/{zh,en}/travel/ 下的目录和文件名。正文与行程顺序由 Markdown 文件管理。</small>
    ${field('目的地路径', 'slug', d.slug, 'required placeholder="tokyo"')}
    ${pair('目的地', 'title', d.title)}${pair('国家 / 地区', 'country', d.country)}
    ${imageField('目的地封面（可选）', d.cover)}`;
}
function daySelect(slug, selected) {
  const destination = catalog.travel.destinations.find(d => d.slug === slug);
  return select('行程', 'day', Object.fromEntries(destination.days.map(d => [d.slug, d.slug])), selected);
}
function featuredFields(f) {
  const options = catalog.travel.destinations.filter(d => d.days.length).map(d => [d.slug, d.title.zh + ' · ' + d.slug]);
  return `<small>请确认所选行程已有中英文游记正文，首页会直接链接到这篇游记。</small>
    <div class="pair">${select('目的地', 'destination', Object.fromEntries(options), f.destination)}
    ${daySelect(f.destination, f.day)}</div>
    ${imageField('首页封面', f.cover, true)}${pair('标题', 'title', f.title)}
    ${pair('地点', 'place', f.place)}${pair('图片说明', 'alt', f.alt)}`;
}

function openEditor(index) {
  editing = index;
  dirty = false;
  const featured = view === 'featured';
  const projects = view === 'projects';
  const records = items(catalog);
  const item = records[index] ?? {};
  $('#editor-title').textContent = featured ? '编辑首页推荐' : (index == null ? '新增' : '编辑') + category();
  $('#remove').hidden = index == null || featured;
  $('#error').textContent = '';
  if (featured) {
    fields.innerHTML = featuredFields(catalog.travel.featured);
  } else {
    const total = records.length + Number(index == null);
    fields.innerHTML = (projects ? projectFields(item) : travelFields(item)) +
      field('排列位置', 'position', index == null ? total : index + 1, `required type="number" min="1" max="${total}"`) +
      `<div id="nested">${(item.components ?? item.days ?? []).map(nested).join('')}</div>
      <button type="button" data-action="add">${icon('plus')} 添加${projects ? '子组件' : '行程'}</button>`;
  }
  dialog.showModal();
  fields.scrollTop = 0;
  fields.querySelector('input,select').focus();
}

function readForm() {
  const data = new FormData(form);
  const get = key => data.get(key).trim();
  const pair = key => ({ zh: get(key + 'Zh'), en: get(key + 'En') });
  const children = [...fields.querySelectorAll('.nested')];
  if (view === 'featured') {
    return { destination: get('destination'), day: get('day'), cover: get('cover'),
      title: pair('title'), place: pair('place'), alt: pair('alt') };
  }
  if (view === 'travel') {
    return { slug: get('slug'), title: pair('title'), country: pair('country'), cover: get('cover') || undefined,
      days: children.map(row => ({ slug: row.querySelector('[name=day]').value.trim(),
        cover: row.querySelector('[name=cover]').value.trim() || undefined })) };
  }
  return {
    name: get('name'), type: get('type'), framework: get('framework'), github: get('github'), icon: get('icon'),
    detail: { cn: get('cn'), en: get('en') }, ai: data.has('ai'), deprecated: data.has('deprecated'),
    platform: Object.keys(platforms).filter(key => data.has(key)),
    language: get('language').split(/[,，\s]+/).filter(Boolean),
    appstore: get('appstore') || undefined, msstore: get('msstore') || undefined,
    components: children.length ? children.map(row => ({
      name: row.querySelector('[name=component]').value.trim(), framework: row.querySelector('[name=tech]').value.trim(),
      github: row.querySelector('[name=repo]').value.trim(),
    })) : undefined,
  };
}

async function save(remove = false) {
  if (saving) return;
  const next = structuredClone(catalog);
  if (view === 'featured') next.travel.featured = readForm();
  else {
    const records = items(next);
    if (editing != null) records.splice(editing, 1);
    if (!remove) records.splice(form.elements.position.valueAsNumber - 1, 0, readForm());
  }
  saving = true;
  form.inert = true;
  try {
    await request({ method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ version, catalog: next }) });
    dirty = false;
    dialog.close();
    render();
    $('#toast').textContent = remove ? '已删除' : '已保存到 SQLite';
    $('#toast').hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => $('#toast').hidden = true, 2300);
  } catch (error) {
    $('#error').textContent = error.message;
  } finally {
    saving = false;
    form.inert = false;
  }
}
function closeEditor() {
  if (!saving && (!dirty || confirm('放弃尚未保存的修改？'))) {
    dirty = false;
    dialog.close();
  }
}
form.onsubmit = event => { event.preventDefault(); save(); };
dialog.oncancel = event => { event.preventDefault(); closeEditor(); };
form.onclick = event => {
  const button = event.target.closest('button');
  switch (button?.dataset.action) {
    case 'cancel': closeEditor(); break;
    case 'delete': {
      const item = items(catalog)[editing];
      if (confirm(`确定删除「${item.name ?? item.title.zh}」的记录？此操作不会删除图片或正文。`)) save(true);
      break;
    }
    case 'add':
      $('#nested').insertAdjacentHTML('beforeend', nested());
      $('#nested').lastElementChild.querySelector('input').focus();
      dirty = true;
      break;
    case 'drop':
      button.closest('.nested').remove();
      dirty = true;
      break;
  }
};
form.oninput = () => { dirty = true; $('#error').textContent = ''; };
form.onchange = ({ target }) => {
  if (target.name === 'destination') form.elements.day.parentElement.outerHTML = daySelect(target.value);
  if (target.hasAttribute('list')) {
    const img = target.closest('.image-field').querySelector('img');
    img.hidden = !target.value;
    if (target.value) img.src = target.value;
  }
};
window.onbeforeunload = event => { if (dirty) event.preventDefault(); };
window.onkeydown = event => {
  if (!dialog.open && !$('#tools').hidden && event.key === '/' && document.activeElement !== query) {
    event.preventDefault();
    query.focus();
  }
};
list.onclick = event => {
  const button = event.target.closest('[data-edit]');
  if (button) openEditor(Number(button.dataset.edit));
};
$('#create').onclick = () => openEditor(null);
$('#tools').oninput = render;

try {
  const { icons, photos } = await request();
  for (const [id, urls] of Object.entries({ icons, photos })) {
    $('#' + id).innerHTML = urls.map(url => `<option value="${esc(url)}"></option>`).join('');
  }
  switchView();
  window.onhashchange = () => {
    if (dialog.open) {
      closeEditor();
      if (dialog.open) return history.replaceState(null, '', '#' + view);
    }
    switchView();
  };
} catch (error) {
  list.textContent = '加载失败 · ' + error.message;
}
