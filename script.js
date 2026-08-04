document.addEventListener('DOMContentLoaded', function () {
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  const toggle = document.querySelector('.nav-toggle');
  const links = document.querySelector('.nav-links');
  if (toggle && links) {
    toggle.addEventListener('click', () => {
      links.classList.toggle('open');
    });
  }

  const form = document.getElementById('contact-form');
  const msg = document.getElementById('form-msg');
  if (form && msg) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      msg.textContent = 'Thanks — your message was received (this is a demo; wire up a backend to actually send).';
      msg.style.color = '#b7f0c1';
      form.reset();
    });
  }

  // If the image fails to load, give a visible border
  const img = document.getElementById('profile-img');
  if (img) {
    img.addEventListener('error', () => {
      img.style.border = '4px dashed #ff6b6b';
    });
  }
});
