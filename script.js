

/* =================================
   PAGE TRANSITION
================================= */

let isTransitioning = false;

const transitionCurtain = document.getElementById('page-transition');

function wait(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

async function showPage(pageId) {

  if (isTransitioning) return;

  const targetPage = document.getElementById(pageId);

  if (!targetPage || targetPage.classList.contains('active')) return;

  isTransitioning = true;

  const currentPage = document.querySelector('.screen.active');

  // 기존 페이지의 글자 애니메이션 초기화
  document.querySelectorAll('.screen').forEach(screen => {
    screen.classList.remove('text-visible');
  });

  // 1. 빨간 커튼이 오른쪽에서 왼쪽으로 등장
  transitionCurtain.classList.remove('reveal');
  transitionCurtain.classList.add('cover');

  await wait(550);

  // 2. 커튼 뒤에서 새 페이지로 교체
  if (currentPage) {
    currentPage.classList.remove('active');
  }

  targetPage.classList.add('active');

  // 3. 빨간 커튼이 왼쪽으로 사라짐
  transitionCurtain.classList.remove('cover');
  transitionCurtain.classList.add('reveal');

  await wait(550);

  transitionCurtain.classList.remove('reveal');

  // 4. 글자가 순서대로 페이드인
  targetPage.classList.add('text-visible');

  await wait(900);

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

