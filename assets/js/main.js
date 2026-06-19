document.addEventListener('DOMContentLoaded', function () {
  const nav = document.getElementById('siteNav');
  window.addEventListener('scroll', function () {
    nav.classList.toggle('scrolled', window.scrollY > 20);
  });

  document.querySelectorAll('a[href^="#"]').forEach(function (a) {
    a.addEventListener('click', function (e) {
      const t = document.querySelector(this.getAttribute('href'));
      if (!t) return;
      e.preventDefault();
      const off = nav.offsetHeight;
      window.scrollTo({ top: t.offsetTop - off, behavior: 'smooth' });
      document.getElementById('mobileMenu').classList.remove('open');
    });
  });

  document.getElementById('burger').addEventListener('click', function () {
    document.getElementById('mobileMenu').classList.toggle('open');
  });
});
