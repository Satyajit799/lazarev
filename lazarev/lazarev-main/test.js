const navbar = document.querySelector('.navbar');

window.addEventListener('scroll', () => {
  if (window.scrollY === 0) {
    // At top: reset nav
    navbar.classList.remove('scrolled');
  } else {
    // Scrolled down: show border and move up
    navbar.classList.add('scrolled');
  }
});
