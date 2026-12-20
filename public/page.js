const screenshots = [
  ['explore', 'Explore', '流量分析'],
  ['dashboard', 'Dashboard', '数据概览'],
  ['realtime', 'Realtime', '实时访客'],
  ['metric-trends', 'Trends', '指标趋势'],
  ['connection', 'Connections', '连接设置'],
  ['locations', 'Locations', '地理位置'],
  ['technology', 'Technology', '设备与浏览器'],
];

const language = document.querySelector('#language');
const screenImage = document.querySelector('#screen');
const dots = document.querySelector('#dots');
const translations = Array.from(document.querySelectorAll('[data-zh]'), element =>
  [element, element.textContent]
);
const thumbnails = Array.from(document.querySelectorAll('.thumbnail img'), image =>
  [image, image.alt]
);
let chinese = navigator.language.startsWith('zh');
let index = 0;

function showScreenshot(position) {
  index = (position + screenshots.length) % screenshots.length;
  const [file, en, zh] = screenshots[index];
  screenImage.height = file === 'connection' ? 1566 : 1560;
  screenImage.src = file + '.webp';
  screenImage.alt = (file === 'connection' ? 'iOS' : 'Android') + ' · ' + (chinese ? zh : en);
  document.querySelector('#current').textContent =
    screenImage.alt + ' · ' + (index + 1) + ' / ' + screenshots.length;
  Array.from(dots.children).forEach((dot, i) => dot.classList.toggle('active', i === index));
}

function setLanguage() {
  document.documentElement.lang = chinese ? 'zh-Hans' : 'en';
  document.title = chinese ? '下载 MyRabbit 安卓版 · Rybbit 数据分析' : 'Download MyRabbit for Android · Rybbit analytics';
  for (const [element, en] of translations) {
    element.textContent = chinese ? element.dataset.zh : en;
  }
  for (const [image, en] of thumbnails) {
    image.alt = chinese ? image.dataset.zhAlt : en;
  }
  const label = language.querySelector('span');
  label.lang = chinese ? 'en' : 'zh-Hans';
  label.textContent = chinese ? 'English' : '中文';
  showScreenshot(index);
}

language.onclick = () => {
  chinese = !chinese;
  setLanguage();
};
language.hidden = false;

screenshots.forEach(() => dots.append(document.createElement('i')));
document.querySelector('#previous').onclick = () => showScreenshot(index - 1);
document.querySelector('#next').onclick = () => showScreenshot(index + 1);
document.querySelector('.controls').hidden = false;
setLanguage();

let startX;
screenImage.onpointerdown = event => {
  startX = event.clientX;
  screenImage.setPointerCapture(event.pointerId);
};
screenImage.onpointerup = event => {
  const dx = event.clientX - startX;
  if (Math.abs(dx) > 42) showScreenshot(index + (dx < 0 ? 1 : -1));
};

const scan = document.querySelector('#scan');
const qr = document.querySelector('#qr');
scan.onclick = () => qr.showModal();
scan.hidden = false;

const zoom = document.querySelector('#zoom');
for (const [image] of thumbnails) {
  const link = image.closest('a');
  link.setAttribute('aria-haspopup', 'dialog');
  link.onclick = event => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    const preview = zoom.querySelector('img');
    preview.height = Number(image.getAttribute('height'));
    preview.src = image.src;
    zoom.querySelector('strong').textContent = image.alt;
    zoom.showModal();
  };
}

for (const dialog of [qr, zoom]) {
  dialog.onclick = event => {
    if (event.target === dialog) dialog.close();
  };
}

function openAnswer() {
  const target = document.getElementById(location.hash.slice(1));
  if (target instanceof HTMLDetailsElement) target.open = true;
}
window.addEventListener('hashchange', openAnswer);
document.querySelector('a[href="#size"]').addEventListener('click', () => {
  document.querySelector('#size').open = true;
});
openAnswer();
