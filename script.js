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
// Animação na section dif
  const elementos = document.querySelectorAll('.dif');
  const olhar = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('show');
        olhar.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.5
  })

  elementos.forEach(el => olhar.observe(el));

  // Scroll suave para links de navegação
const navLinks = document.querySelectorAll('#menu nav ul a.link');
navLinks.forEach(link => {
  link.addEventListener('click', function(e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      const headerHeight = document.querySelector('header').offsetHeight;
      const targetPosition = target.offsetTop - headerHeight - 20;
      window.scrollTo({
        top: targetPosition,
        behavior: 'smooth'
      });
    }
  });
});

// Animação dos Cards
  const cards = document.querySelectorAll('.card')
  const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
      if (entry.isIntersecting) { 
      entry.target.classList.add('show');
      observer.unobserve(entry.target);
      } else {
        entry.target.classList.remove('show')
      }
    });
  }, {
      threshold: 0.8    
  });

  cards.forEach(card => observer.observe(card));

  // header 

  let header = document.getElementById('header');
  let lastScrollTop = 0;
  window.addEventListener('scroll', function() {
    let ScrollTop = window.scrollY;

    if (scrollTop > lastScrollTop) {
      //scroll pra baixo
      header.classList.add('hide');
      header.classList.remove('show');
    } else {
      //scrollando para baixo
      header.classList.add('show')
      header.classList.remove('hide')
    }

    lastScrollTop = scrollTop;
  });