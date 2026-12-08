const form = document.querySelector('#maker');
const status = document.querySelector('#status');
const roster = document.querySelector('#roster');
const photos = document.querySelector('#photos');
const buttons = [document.querySelector('#orbit'), document.querySelector('#gallery')];
const maxPhotos = 15;
let people = [];
let revision = 0;

function enableExports(enabled) {
  buttons.forEach(button => { button.disabled = !enabled; });
}

function readData(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = () => reject(new Error('无法读取 ' + file.name));
    reader.readAsDataURL(file);
  });
}

async function encodeImage(file, maxSide) {
  const image = new Image();
  const url = URL.createObjectURL(file);
  try {
    image.src = url;
    await image.decode();
    const scale = Math.min(1, maxSide / Math.max(image.naturalWidth, image.naturalHeight));
    const canvas = document.createElement('canvas');
    canvas.width = Math.max(1, Math.round(image.naturalWidth * scale));
    canvas.height = Math.max(1, Math.round(image.naturalHeight * scale));
    canvas.getContext('2d').drawImage(image, 0, 0, canvas.width, canvas.height);
    return canvas.toDataURL('image/webp', .9);
  } finally {
    URL.revokeObjectURL(url);
  }
}

function renderRoster() {
  roster.replaceChildren();
  document.querySelector('#people').hidden = !people.length;
  people.forEach((person, index) => {
    const row = document.createElement('div');
    row.className = 'person';
    const photo = new Image();
    photo.src = person.photo;
    photo.alt = '';
    const name = document.createElement('input');
    name.type = 'text';
    name.setAttribute('aria-label', '第 ' + (index + 1) + ' 位名字');
    name.maxLength = 30;
    name.required = true;
    name.value = person.name;
    name.oninput = () => { person.name = name.value; };
    const up = document.createElement('button');
    up.type = 'button';
    up.textContent = '上移 ↑';
    up.disabled = index === 0;
    up.setAttribute('aria-label', '上移第 ' + (index + 1) + ' 位');
    up.onclick = () => {
      [people[index - 1], people[index]] = [people[index], people[index - 1]];
      renderRoster();
      roster.children[index - 1].querySelector('input').focus();
    };
    row.append(photo, name, up);
    roster.append(row);
  });
}

photos.onchange = async () => {
  const selection = ++revision;
  const files = [...photos.files];
  enableExports(false);
  people = [];
  renderRoster();
  if (!files.length || files.length > maxPhotos) {
    status.textContent = '请选择 1–15 张照片。';
    return;
  }
  status.textContent = '正在准备照片…';
  try {
    const result = await Promise.all(files.map(async file => ({
      name: file.name.replace(/\.[^.]+$/, '').slice(0, 30),
      photo: await encodeImage(file, 850),
    })));
    if (selection !== revision) return;
    people = result;
    renderRoster();
    status.textContent = '已载入 ' + people.length + ' 张照片。';
    enableExports(true);
  } catch {
    if (selection === revision) status.textContent = '有照片打不开，请换用 JPG、PNG、WebP 或 AVIF。';
  }
};

form.onsubmit = async event => {
  event.preventDefault();
  const variant = event.submitter?.name || 'orbit';
  const team = document.querySelector('#team').value.trim();
  const selection = people.map(person => ({name:person.name.trim(),photo:person.photo}));
  if (!team || !selection.length || selection.some(person => !person.name)) {
    status.textContent = '请填上队伍名和每个人的名字。';
    return;
  }
  if (new Set(selection.map(person => person.name)).size !== selection.length) {
    status.textContent = '请为同名人物加上区分标记。';
    return;
  }
  const posterFile = document.querySelector('#poster').files[0];
  const audio = document.querySelector('#song').files[0];
  if (audio && audio.size > 15 * 1024 * 1024) {
    status.textContent = '音乐文件超过 15 MB，请换一段短音频。';
    return;
  }
  const generation = revision;
  enableExports(false);
  status.textContent = '正在生成离线 HTML…';
  try {
    const poster = variant === 'gallery' && posterFile ? await encodeImage(posterFile, 1800) : '';
    const music = audio ? await readData(audio) : '';
    if (generation !== revision) return;
    const config = JSON.stringify({team, people:selection, poster, music:Boolean(music)})
      .replaceAll('<','\\u003c').replaceAll('>','\\u003e').replaceAll('&','\\u0026');
    const safeMusic = /^data:audio\/[a-z0-9.+-]+;base64,[A-Za-z0-9+/=]*$/i.test(music) ? music : '';
    if (music && !safeMusic) throw new Error('不支持的音频格式，请选择 MP3、WAV 或 OGG。');
    const html = teamTemplates[variant].replace(/__TEAM_(CONFIG|MUSIC)__/g,
      (_, key) => key === 'CONFIG' ? config : safeMusic);
    const url = URL.createObjectURL(new Blob([html], {type:'text/html;charset=utf-8'}));
    const link = document.createElement('a');
    link.href = url;
    link.download = variant === 'orbit' ? 'christmas-tree-orbit.html' : 'christmas-tree-photos.html';
    link.click();
    setTimeout(() => URL.revokeObjectURL(url), 30000);
    status.textContent = '已生成 ' + link.download + '。';
  } catch (error) {
    status.textContent = error.message || '生成失败，请检查素材后重试。';
  } finally {
    if (generation === revision) enableExports(true);
  }
};
