
/* =================================
   PAGE TRANSITION SETTINGS
================================= */

let isTransitioning = false;

const transitionCurtain = document.getElementById('page-transition');
// FIX: Keep navigation and transition outside page sections
const appRoot = document.getElementById('app');
const bottomBar = document.querySelector('.bottom-bar');

if (appRoot && bottomBar) {
  appRoot.appendChild(bottomBar);
}

if (appRoot && transitionCurtain) {
  appRoot.appendChild(transitionCurtain);
}

const transitionColors = {
  home: '#C00000',
  about: '#C00000',
  contents: '#FFFF00',
  review: '#00FFFF',
  contact: '#080808'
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
   REALLY REVIEW DATA
================================= */

async function loadReviews() {
  const reviewList = document.getElementById('review-list');

  if (!reviewList) return;

  try {
    const response = await fetch('./reviews.json');

    if (!response.ok) {
      throw new Error('리뷰 데이터를 불러오지 못했습니다.');
    }

    const reviews = await response.json();

    reviewList.innerHTML = '';

    if (!reviews.length) {
      reviewList.innerHTML =
        '<p class="review-empty">아직 등록된 리뷰가 없습니다.</p>';
      return;
    }

    reviews.forEach(review => {
      const card = document.createElement('article');
      card.className = 'review-card';

      const image = document.createElement('img');
      image.className = 'review-card-image';
      image.alt = review.title || 'REALLY Review';

      // 사진 주소가 등록되어 있다면 표시
      const imageUrl = (review.imageInfo || '').match(
        /https?:\/\/[^\s)]+/i
      );

      if (imageUrl) {
        image.src = imageUrl[0];
      }

      const info = document.createElement('div');
      info.className = 'review-card-info';

      const title = document.createElement('h2');
      title.className = 'review-card-title';
      title.textContent = review.title || '';

      const meta = document.createElement('div');
      meta.className = 'review-card-meta';
      meta.textContent = [
        review.date,
        review.time,
        review.place
      ].filter(Boolean).join(' · ');

      info.appendChild(title);
      info.appendChild(meta);

      card.appendChild(image);
      card.appendChild(info);

      reviewList.appendChild(card);
    });

  } catch (error) {
    console.error('REALLY Review:', error);
    reviewList.innerHTML =
      '<p class="review-empty">리뷰를 불러오지 못했습니다.</p>';
  }
}

document.addEventListener('DOMContentLoaded', loadReviews);
