
/* =================================
   PAGE TRANSITION SETTINGS
================================= */

let isTransitioning = false;

const transitionCurtain = document.getElementById('page-transition');

const transitionColors = {
  home: '#C00000',
  about: '#C00000',
  contents: '#FFFF00',
  archive: '#00FFFF',
  contact: '#FFFFFF'
};

function wait(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}


/* =================================
   PAGE TRANSITION
================================= */

async function showPage(pageId) {

  if (isTransitioning) return;

  const targetPage = document.getElementById(pageId);

  if (!targetPage) return;

  const currentPage = document.querySelector('.screen.active');

  if (currentPage === targetPage) return;

  isTransitioning = true;

  // 이전 페이지의 글자 애니메이션 초기화
  document.querySelectorAll('.screen').forEach(screen => {
    screen.classList.remove('text-visible');
  });

  // 목적지에 따라 커튼 색상 변경
  transitionCurtain.style.backgroundColor =
    transitionColors[pageId] || '#C00000';

  // 1. 오른쪽에서 컬러가 들어옴
  transitionCurtain.classList.remove('exit');
  transitionCurtain.classList.add('cover');

  await wait(650);

  // 2. 화면 전체가 컬러로 덮인 순간 페이지 교체
  if (currentPage) {
    currentPage.classList.remove('active');
  }

  targetPage.classList.add('active');

  // 3. 컬러가 왼쪽으로 빠져나감
transitionCurtain.classList.remove('cover');
transitionCurtain.classList.add('exit');

await wait(650);

// 화면 밖 오른쪽으로 즉시 초기화 (애니메이션 없음)
transitionCurtain.classList.add('reset');
transitionCurtain.classList.remove('exit');

await wait(20);
transitionCurtain.classList.remove('reset');

  // 4. 글자 순서대로 페이드인
  const fadeItems = targetPage.querySelectorAll('.fade-item');

  fadeItems.forEach((item, index) => {
    item.style.animationDelay = `${index * 0.12}s`;
  });

  targetPage.classList.add('text-visible');

  await wait(1000);

  isTransitioning = false;
}


/* =================================
   RETURN TO HOME
================================= */

function goHome() {
  showPage('home');
}

/* =================================
   RETURN TO HOME
================================= */

function goHome() {
  showPage('home');
}

/* =================================
   RETURN TO HOME
================================= */

function goHome() {
  showPage('home');
}

