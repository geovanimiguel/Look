  const hamburger = document.querySelector('.hamburger');
  const nav = document.querySelector('.nav');
  const overlay = document.querySelector('.overlay');

  hamburger.addEventListener('click', () => {
    nav.classList.add('active');
    overlay.classList.add('active');
  });

  overlay.addEventListener('click', () => {
    nav.classList.remove('active');
    overlay.classList.remove('active');
  });