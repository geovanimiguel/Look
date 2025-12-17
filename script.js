/* const menuBtn = document.querySelector(".menu");
const closeBtn = document.querySelector(".close-menu");
const offcanvasMenu = document.querySelector(".offcanvas-menu");
const overlay = document.querySelector(".overlay");

// Abrir menu
menuBtn.addEventListener("click", () => {
offcanvasMenu.classList.add("active");
overlay.classList.add("active");
});

// Fechar menu
closeBtn.addEventListener("click", () => {
offcanvasMenu.classList.remove("active");
overlay.classList.remove("active");
});

// Fechar clicando no overlay
overlay.addEventListener("click", () => {
offcanvasMenu.classList.remove("active");
overlay.classList.remove("active");
});
*/

const btn = document.querySelector('.hamburger');
const menu = document.querySelector('.menu');

btn.addEventListener('click', () => {
menu.classList.toggle('active');
});
