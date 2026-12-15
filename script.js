
/* =================================
   PAGE TRANSITION SETTINGS
================================= */

let isTransitioning = false;

const transitionCurtain = document.getElementById('page-transition');

const transitionColors = {
  home: '#C00000',
  about: '#C00000',
  contents: '#FFFF00',
  artnews: '#00FFFF',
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

  document.querySelectorAll('.screen').forEach(screen => {
    screen.classList.remove('text-visible');
  });

  transitionCurtain.style.backgroundColor =
    transitionColors[pageId] || '#C00000';

  transitionCurtain.classList.remove('exit');
  transitionCurtain.classList.add('cover');

  await wait(650);

  if (currentPage) {
    currentPage.classList.remove('active');
  }

  targetPage.classList.add('active');

  transitionCurtain.classList.remove('cover');
  transitionCurtain.classList.add('exit');

  await wait(650);

  transitionCurtain.classList.add('reset');
  transitionCurtain.classList.remove('exit');

  await wait(20);

  transitionCurtain.classList.remove('reset');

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
   REALLY ART NEWS
================================= */

async function loadArtNews() {

  const list = document.getElementById('artnews-list');
  if (!list) return;

  try {

    const response = await fetch('./artnews.json');

    if (!response.ok) {
      throw new Error('게시물 목록을 불러오지 못했습니다.');
    }

    const articles = await response.json();

    list.innerHTML = '';

    if (!articles.length) {
      list.textContent = '아직 등록된 게시물이 없습니다.';
      return;
    }

    articles.forEach(article => {

      const card = document.createElement('article');
      card.className = 'artnews-card';

      const image = document.createElement('img');
      image.className = 'artnews-card-image';
      image.src = article.image;
      image.alt = article.title;
      image.loading = 'lazy';

      const info = document.createElement('div');
      info.className = 'artnews-card-info';

      const title = document.createElement('h2');
      title.className = 'artnews-card-title';
      title.textContent = article.title;

      const meta = document.createElement('div');
      meta.className = 'artnews-card-meta';
      meta.textContent = [
        article.date,
        article.time,
        article.place
      ].filter(Boolean).join(' · ');

      info.appendChild(title);
      info.appendChild(meta);

      card.appendChild(image);
      card.appendChild(info);

      card.addEventListener('click', () => {
        openArtNews(article);
      });

      list.appendChild(card);

    });

  } catch (error) {

    console.error('ART NEWS:', error);
    list.textContent = '게시물을 불러오지 못했습니다.';

  }
}


/* =================================
   OPEN FULL ARTICLE
================================= */

async function openArtNews(article) {

  const list = document.getElementById('artnews-list');
  const detail = document.getElementById('artnews-detail');
  const content = document.getElementById('artnews-full-content');

  try {

    const response = await fetch(article.contentFile);

    if (!response.ok) {
      throw new Error('전문을 불러오지 못했습니다.');
    }

    const fullText = await response.text();

    content.textContent = fullText;

    list.hidden = true;
    detail.hidden = false;

  } catch (error) {

    console.error('ART NEWS ARTICLE:', error);
    content.textContent = '전문을 불러오지 못했습니다.';

    list.hidden = true;
    detail.hidden = false;

  }

}


/* =================================
   BACK TO ARTICLE LIST
================================= */

document.addEventListener('DOMContentLoaded', () => {

  loadArtNews();

  const backButton = document.getElementById('artnews-back');

  if (backButton) {
    backButton.addEventListener('click', () => {

      document.getElementById('artnews-detail').hidden = true;
      document.getElementById('artnews-list').hidden = false;

    });
  }

});

}

document.addEventListener('DOMContentLoaded', loadartnews);
