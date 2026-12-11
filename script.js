
/* =================================
   PAGE TRANSITION
================================= */

function showPage(pageId) {

  const screens = document.querySelectorAll('.screen');

  screens.forEach(screen => {
    screen.classList.remove('active');
  });

  const targetPage = document.getElementById(pageId);

  if (targetPage) {
    targetPage.classList.add('active');
  }

}


/* =================================
   RETURN TO HOME
================================= */

function goHome() {
  showPage('home');
}

