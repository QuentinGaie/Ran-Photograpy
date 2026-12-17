(() => {
  // Menu mobile
  const header = document.querySelector('.site-header');
  const toggle = document.querySelector('.menu-toggle');
  const menu = document.getElementById('menu');

  const setMenu = (open) => {
    toggle.setAttribute('aria-expanded', String(open));
    menu.classList.toggle('open', open);
  };
  toggle.addEventListener('click', () => setMenu(toggle.getAttribute('aria-expanded') !== 'true'));
  menu.addEventListener('click', (e) => { if (e.target.closest('a')) setMenu(false); });

  // En-tête : transparent sur la photo, noir dès qu'on descend
  const onScroll = () => header.classList.toggle('solid', window.scrollY > 40);
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  // Visionneuse : clic sur une photo, flèches du clavier, Échap pour fermer
  const dialog = document.getElementById('lightbox');
  const big = dialog.querySelector('img');
  const photos = [...document.querySelectorAll('.gallery img')];
  let current = 0;

  const show = (n) => {
    current = (n + photos.length) % photos.length;
    big.src = photos[current].src;
    big.alt = photos[current].alt;
  };

  photos.forEach((img, n) => {
    img.closest('button').addEventListener('click', () => {
      show(n);
      dialog.showModal();
    });
  });

  dialog.querySelector('.lb-prev').addEventListener('click', () => show(current - 1));
  dialog.querySelector('.lb-next').addEventListener('click', () => show(current + 1));
  dialog.querySelector('.lb-close').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', (e) => { if (e.target === dialog) dialog.close(); });
  dialog.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') show(current - 1);
    if (e.key === 'ArrowRight') show(current + 1);
  });
})();
