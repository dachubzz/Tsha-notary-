document.addEventListener('DOMContentLoaded', () => {
  const year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();

  const toggle = document.querySelector('.nav-toggle');
  const nav = document.querySelector('.nav');
  if (toggle && nav) {
    toggle.addEventListener('click', () => {
      const open = nav.classList.toggle('open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
  }

  // Basic client-side check for mailto action
  const form = document.getElementById('booking-form');
  if (form && form.action.startsWith('mailto:')) {
    form.addEventListener('submit', (e) => {
      alert('Your email client will open to send this request. For a seamless experience later, connect this form to a service like Formspree, Getform, or Netlify Forms.');
    });
  }
});
