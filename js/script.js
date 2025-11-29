// Mobile Menu Toggle
const menuButton = document.getElementById('menu-button');
const navLinks = document.querySelector('.nav-links');
const clickSound = document.getElementById('click-sound');

function toggleMenu() {
  // Toggle the CSS class (controls visibility via CSS)
  navLinks.classList.toggle('open');

  // Update the button text/icon for accessibility
  const isExpanded = navLinks.classList.contains('open');
  menuButton.setAttribute('aria-expanded', isExpanded);
  menuButton.innerHTML = isExpanded ? '✕' : '☰';

  // Play click sound
  clickSound.play();
}

// Add the event handler
menuButton.addEventListener('click', toggleMenu);

// Close the menu when a link inside is clicked (for mobile UX)
navLinks.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    if (navLinks.classList.contains('open')) {
      toggleMenu(); // Closes the menu
    }
  });
});

// Form Submission Handling
const contactForm = document.getElementById('contact-form');
const messageDiv = document.getElementById('form-message');

if (contactForm && messageDiv) {
  contactForm.addEventListener('submit', function (event) {
    // Stop the browser from submitting the form and refreshing the page
    event.preventDefault();

    const nameInput = document.getElementById('name').value;
    const emailInput = document.getElementById('email').value;
    const messageInput = document.getElementById('message').value;

    if (nameInput === '' || emailInput === '' || messageInput === '') {
      messageDiv.textContent = 'Please fill out all required fields.';
      messageDiv.style.color = 'red';
    } else {
      // Successful mock submission
      messageDiv.textContent =
        'Thank you for your message! I will be in touch shortly.';
      messageDiv.style.color = 'green';
      contactForm.reset(); // Clear the form fields

      // Play success sound
      clickSound.play();
    }
  });
}

// Scroll Progress Bar
window.addEventListener('scroll', function () {
  const winHeight = window.innerHeight;
  const docHeight = document.documentElement.scrollHeight;
  const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
  const scrollPercent = (scrollTop / (docHeight - winHeight)) * 100;
  const progressBar = document.getElementById('progress-bar');

  progressBar.style.width = scrollPercent + '%';
});

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      target.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
      });
    }
  });
});
