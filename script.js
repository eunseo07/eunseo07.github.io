/* =========================================================
   황은서 개인 홈페이지 — script.js
   1) 현재 시각  2) 메뉴 현재 위치 표시  3) 가치관 카드 펼치기
   4) 프로젝트 필터  5) 이메일 복사
   ========================================================= */

/* 1) 창원(한국) 현재 시각 */
const clockEl = document.getElementById('clock');

function updateClock() {
  const time = new Date().toLocaleTimeString('ko-KR', {
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
    timeZone: 'Asia/Seoul',
  });
  clockEl.textContent = time;
}
updateClock();
setInterval(updateClock, 15000);

/* 2) 스크롤 위치에 따라 상단 메뉴 강조 */
const navLinks = document.querySelectorAll('.nav-links a');
const sectionIds = ['values', 'interests', 'skills', 'projects', 'goals', 'contact'];

function updateActiveNav() {
  let current = '';
  sectionIds.forEach((id) => {
    const el = document.getElementById(id);
    if (el && el.getBoundingClientRect().top <= 140) current = id;
  });
  // 페이지 맨 아래에 닿으면 마지막 섹션으로
  if (window.innerHeight + window.scrollY >= document.body.scrollHeight - 4) current = 'contact';

  navLinks.forEach((link) => {
    const on = link.getAttribute('href') === '#' + current;
    link.classList.toggle('active', on);
    if (on) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  });
}
window.addEventListener('scroll', updateActiveNav, { passive: true });
updateActiveNav();

/* 3) 가치관 카드: 누르면 펼치고, 다른 카드는 접기 */
const valueCards = document.querySelectorAll('.value');

valueCards.forEach((card) => {
  card.addEventListener('click', () => {
    const willOpen = !card.classList.contains('open');
    valueCards.forEach((c) => {
      c.classList.remove('open');
      c.setAttribute('aria-expanded', 'false');
    });
    if (willOpen) {
      card.classList.add('open');
      card.setAttribute('aria-expanded', 'true');
    }
  });
});

/* 4) 프로젝트 필터: 전체 / 팀 / 개인 */
const filterButtons = document.querySelectorAll('.filter');
const featured = document.querySelector('.featured');
const projectCards = document.querySelectorAll('.project');
const SPAN_CLASSES = ['wide', 'span-12', 'span-7', 'span-5'];

function applyFilter(kind) {
  featured.classList.toggle('is-hidden', kind !== 'all' && featured.dataset.kind !== kind);

  const visible = [];
  projectCards.forEach((card) => {
    const show = kind === 'all' || card.dataset.kind === kind;
    card.classList.toggle('is-hidden', !show);
    card.classList.remove(...SPAN_CLASSES);
    if (show) visible.push(card);
  });

  // 보이는 카드 수에 맞춰 너비 다시 나누기
  if (visible.length === 1) visible[0].classList.add('span-12');
  else if (visible.length === 2) { visible[0].classList.add('span-7'); visible[1].classList.add('span-5'); }
  else if (visible.length === 3) visible[0].classList.add('wide');

  filterButtons.forEach((btn) => {
    const on = btn.dataset.filter === kind;
    btn.classList.toggle('on', on);
    btn.setAttribute('aria-pressed', String(on));
  });
}

filterButtons.forEach((btn) => {
  btn.addEventListener('click', () => applyFilter(btn.dataset.filter));
});

/* 5) 이메일 복사 */
const copyBtn = document.getElementById('copyBtn');
const EMAIL = 'locusttear0716@gmail.com';

copyBtn.addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(EMAIL);
    copyBtn.textContent = '복사됨 ✓';
  } catch (e) {
    copyBtn.textContent = EMAIL;  // 복사가 막힌 환경에서는 주소를 보여 줌
  }
  setTimeout(() => { copyBtn.textContent = '이메일 복사'; }, 1600);
});
