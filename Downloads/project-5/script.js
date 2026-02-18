// ===========================
// SCROLL ANIMATIONS
// ===========================

const observerOptions = {
  threshold: 0.1,
  rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry, index) => {
    if (entry.isIntersecting) {
      setTimeout(() => {
        entry.target.classList.add('visible');
      }, index * 100);
    }
  });
}, observerOptions);

const fadeElements = document.querySelectorAll('.fade-in-element');
fadeElements.forEach((element) => {
  observer.observe(element);
});

// ===========================
// FAQ INTERACTIONS
// ===========================

const faqItems = document.querySelectorAll('.faq-item');

faqItems.forEach((item) => {
  const question = item.querySelector('.faq-question');

  question.addEventListener('click', () => {
    const isOpen = item.classList.contains('faq-item-open');

    // Close all FAQ items
    faqItems.forEach((faq) => {
      faq.classList.remove('faq-item-open');
    });

    // If the clicked item wasn't open, open it
    if (!isOpen) {
      item.classList.add('faq-item-open');
    }
  });

  // Add hover effect for background color
  item.addEventListener('mouseenter', () => {
    if (!item.classList.contains('faq-item-open')) {
      item.style.backgroundColor = 'rgba(246, 245, 249, 0.7)';
    }
  });

  item.addEventListener('mouseleave', () => {
    if (!item.classList.contains('faq-item-open')) {
      item.style.backgroundColor = '#ffffff';
    }
  });
});

// ===========================
// SMOOTH SCROLL FOR BUTTONS
// ===========================

document.querySelectorAll('.cta-button, .cta-button-large').forEach(button => {
  button.addEventListener('click', (e) => {
    e.preventDefault();
    // Add your navigation logic here
    console.log('Get Started clicked');
  });
});
