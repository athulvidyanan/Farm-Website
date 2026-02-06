document.addEventListener('DOMContentLoaded', () => {
  const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
  const navList = document.querySelector('.nav-list');

  mobileMenuBtn.addEventListener('click', () => {
    navList.classList.toggle('active');
  });

  // Close menu when clicking a link
  document.querySelectorAll('.nav-list a').forEach(link => {
    link.addEventListener('click', () => {
      navList.classList.remove('active');
    });
  });

  // Contact Form Handling
  const form = document.getElementById('contact-form');
  const iframe = document.getElementById('hidden_iframe');
  const modal = document.getElementById('success-modal');
  const closeBtn = document.querySelector('.close-btn');
  const okBtn = document.getElementById('modal-ok-btn');
  let submitted = false;

  if (form) {
    form.addEventListener('submit', () => {
      submitted = true;
      // Optional: Add loading state to button
      const btn = form.querySelector('button[type="submit"]');
      if (btn) {
        btn.textContent = 'Sending...';
        btn.disabled = true;
      }
    });
  }

  if (iframe) {
    iframe.addEventListener('load', () => {
      if (submitted) {
        // Reset form
        form.reset();
        submitted = false;

        // Allow form to submit again
        const btn = form.querySelector('button[type="submit"]');
        if (btn) {
          btn.textContent = 'Send Message';
          btn.disabled = false;
        }

        // Show modal
        if (modal) {
          modal.style.display = 'flex';
        }
      }
    });
  }

  // Modal Closing Logic
  function closeModal() {
    if (modal) modal.style.display = 'none';
  }

  if (closeBtn) {
    closeBtn.addEventListener('click', closeModal);
  }

  if (okBtn) {
    okBtn.addEventListener('click', closeModal);
  }

  window.addEventListener('click', (event) => {
    if (event.target == modal) {
      closeModal();
    }
  });
});
