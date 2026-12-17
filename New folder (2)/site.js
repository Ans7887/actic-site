document.documentElement.classList.add('js-enabled');

const menuToggle = document.querySelector('.menu-toggle');
const primaryNav = document.querySelector('.primary-nav');

menuToggle.addEventListener('click', () => {
  const isOpen = menuToggle.getAttribute('aria-expanded') === 'true';
  menuToggle.setAttribute('aria-expanded', String(!isOpen));
  menuToggle.setAttribute('aria-label', isOpen ? 'Open navigation' : 'Close navigation');
  primaryNav.classList.toggle('is-open', !isOpen);
});

primaryNav.addEventListener('click', (event) => {
  if (event.target.closest('a')) {
    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.setAttribute('aria-label', 'Open navigation');
    primaryNav.classList.remove('is-open');
  }
});

document.querySelector('#current-year').textContent = new Date().getFullYear();

const revealTargets = document.querySelectorAll(
  '.intro-copy, .intro-visual, .pillar, .service-card, .industries-copy, .industry-list > div, .network-photo, .network-copy, .vision-grid > div, .contact-copy, .enquiry-form, .page-copy, .principle-grid article, .service-detail, .process-grid article, .network-sector-grid article, .network-steps > div, .page-cta-inner'
);
revealTargets.forEach((target) => target.classList.add('reveal'));
if ('IntersectionObserver' in window) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealTargets.forEach((target) => revealObserver.observe(target));
} else {
  revealTargets.forEach((target) => target.classList.add('is-visible'));
}

const enquiryForm = document.querySelector('#enquiry-form');
if (enquiryForm) {
  enquiryForm.addEventListener('submit', (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.reportValidity()) return;
    const data = new FormData(form);
    const fields = [
      ['Name', data.get('name')],
      ['Company', data.get('company')],
      ['Mobile', data.get('mobile')],
      ['Email', data.get('email')],
      ['Business category', data.get('category')],
      ['Requirement', data.get('requirement')],
      ['Message', data.get('message')]
    ].filter(([, value]) => String(value || '').trim())
      .map(([label, value]) => `${label}: ${String(value).trim()}`);
    const message = `Hello Advik Chemtech, I would like to enquire:\n\n${fields.join('\n')}`;
    const whatsappUrl = `https://wa.me/919265245122?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
    document.querySelector('#form-status').textContent = 'Your enquiry is ready in WhatsApp. Please review and send it there.';
  });
}
