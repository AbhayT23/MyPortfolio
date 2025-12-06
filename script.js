// Mobile menu toggle
function toggleMobileMenu() {
  const menu = document.getElementById('mobile-menu');
  const icon = document.getElementById('hamburger-icon');
  const toggleButton = document.getElementById('menu-toggle');

  if (!menu || !icon || !toggleButton) return;

  menu.classList.toggle('open');
  toggleButton.setAttribute('aria-expanded', menu.classList.contains('open'));

  if (icon.classList.contains('fa-bars')) {
    icon.classList.remove('fa-bars');
    icon.classList.add('fa-times');
  } else {
    icon.classList.remove('fa-times');
    icon.classList.add('fa-bars');
  }
}

document.addEventListener('DOMContentLoaded', () => {
  // Attach menu toggle
  const toggleButton = document.getElementById('menu-toggle');
  if (toggleButton) {
    toggleButton.addEventListener('click', toggleMobileMenu);
  }

  // Close mobile menu when clicking on a link
  document.querySelectorAll('#mobile-menu a').forEach(link => {
    link.addEventListener('click', toggleMobileMenu);
  });

  // Form submission
  const contactForm = document.getElementById('contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', function (e) {
      e.preventDefault();
      alert('Thank you for your message! I will get back to you soon.');
      this.reset();
    });
  }

  // Initialize AOS
  if (window.AOS) {
    AOS.init({
      duration: 800,
      easing: 'ease-in-out',
      once: true,
      offset: 100
    });
  }

  // Smooth scrolling for anchor links
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const targetId = this.getAttribute('href');
      if (!targetId || targetId === '#') return;

      const targetElement = document.querySelector(targetId);
      if (!targetElement) return;

      e.preventDefault();
      const offset = 80;

      window.scrollTo({
        top: targetElement.offsetTop - offset,
        behavior: 'smooth'
      });
    });
  });

  // Typing effect
  const textArray = ["Data Analyst", "Business Analyst", "BI Developer", "Research Analyst"];
  const typingText = document.getElementById("typingText");
  let index = 0;
  let charIndex = 0;
  let currentText = "";
  let isDeleting = false;

  function type() {
    if (!typingText) return;

    if (!isDeleting && charIndex <= textArray[index].length) {
      currentText = textArray[index].substring(0, charIndex);
      charIndex++;
    } else if (isDeleting && charIndex >= 0) {
      currentText = textArray[index].substring(0, charIndex);
      charIndex--;
    }

    typingText.textContent = currentText;

    if (!isDeleting && charIndex === textArray[index].length) {
      setTimeout(() => (isDeleting = true), 1000);
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      index = (index + 1) % textArray.length;
    }

    setTimeout(type, isDeleting ? 50 : 100);
  }

  type();

  // Counters
  const counters = document.querySelectorAll(".counter");
  const speed = 200;

  counters.forEach(counter => {
    const updateCount = () => {
      const target = +counter.getAttribute("data-target");
      const count = +counter.innerText.replace("+", "");
      const increment = target / speed;

      if (count < target) {
        counter.innerText = Math.ceil(count + increment) + "+";
        setTimeout(updateCount, 10);
      } else {
        counter.innerText = target + "+";
      }
    };

    updateCount();
  });
});

// Download resume as PDF
function downloadResume() {
  const element = document.getElementById('resume');
  if (!element || !window.html2pdf) return;

  const opt = {
    margin: 10,
    // filename: 'Abhay_Tripathi_Data_Analyst.pdf',
    image: { type: 'jpeg', quality: 0.98 },
    html2canvas: { scale: 2 },
    jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait' }
  };
  html2pdf().set(opt).from(element).save();
}
