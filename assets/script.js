// Mobile menu toggle
const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');

menuToggle.addEventListener('click', () => {
  navLinks.classList.toggle('open');
  menuToggle.classList.toggle('open');
});

// Close menu when clicking a link (mobile UX)
document.querySelectorAll('.nav-links a').forEach(link => {
  link.addEventListener('click', () => {
    if (window.innerWidth < 700) {
      navLinks.classList.remove('open');
      menuToggle.classList.remove('open');
    }
  });
});

// Product category filtering
document.addEventListener('DOMContentLoaded', function() {
  const tabButtons = document.querySelectorAll('.tab-btn');
  const productItems = document.querySelectorAll('.product-item');
  
  tabButtons.forEach(button => {
    button.addEventListener('click', () => {
      // Remove active class from all buttons
      tabButtons.forEach(btn => btn.classList.remove('active'));
      // Add active class to clicked button
      button.classList.add('active');
      
      const category = button.getAttribute('data-category');
      
      // Filter products
      productItems.forEach(item => {
        if (category === 'all' || item.getAttribute('data-category') === category) {
          item.style.display = 'block';
          setTimeout(() => {
            item.style.opacity = '1';
            item.style.transform = 'translateY(0)';
          }, 50);
        } else {
          item.style.opacity = '0';
          item.style.transform = 'translateY(20px)';
          setTimeout(() => {
            item.style.display = 'none';
          }, 300);
        }
      });
    });
  });
});

// Shopping cart functionality
let cartCount = 0;
const cartCountElement = document.querySelector('.cart-count');
const addToCartButtons = document.querySelectorAll('.add-to-cart-btn');

addToCartButtons.forEach(button => {
  button.addEventListener('click', (e) => {
    e.preventDefault();
    cartCount++;
    cartCountElement.textContent = cartCount;
    
    // Add visual feedback
    button.textContent = 'Added!';
    button.style.background = 'linear-gradient(135deg, #f39c12 0%, #e67e22 100%)';
    
    setTimeout(() => {
      button.textContent = 'Add to Cart';
      button.style.background = 'linear-gradient(135deg, #27ae60 0%, #2ecc71 100%)';
    }, 1500);
  });
});

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      target.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
    }
  });
});

// Contact form submission
const contactForm = document.querySelector('.contact-form');
contactForm.addEventListener('submit', (e) => {
  e.preventDefault();
  
  // Get form data
  const formData = new FormData(contactForm);
  const submitButton = contactForm.querySelector('button[type="submit"]');
  
  // Show loading state
  submitButton.textContent = 'Sending...';
  submitButton.disabled = true;
  
  // Simulate form submission (replace with actual form handling)
  setTimeout(() => {
    submitButton.textContent = 'Message Sent!';
    submitButton.style.background = 'linear-gradient(135deg, #27ae60 0%, #2ecc71 100%)';
    
    // Reset form
    contactForm.reset();
    
    setTimeout(() => {
      submitButton.textContent = 'Send Message';
      submitButton.style.background = 'linear-gradient(135deg, #3498db 0%, #2980b9 100%)';
      submitButton.disabled = false;
    }, 3000);
  }, 2000);
});

// Newsletter form submission
const newsletterForm = document.querySelector('.newsletter-form');
if (newsletterForm) {
  newsletterForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const submitButton = newsletterForm.querySelector('button[type="submit"]');
    const emailInput = newsletterForm.querySelector('input[type="email"]');
    
    submitButton.textContent = 'Subscribed!';
    submitButton.style.background = '#27ae60';
    emailInput.value = '';
    
    setTimeout(() => {
      submitButton.textContent = 'Subscribe';
      submitButton.style.background = '#f39c12';
    }, 3000);
  });
}

// Add some scroll animations
window.addEventListener('scroll', () => {
  const scrolled = window.pageYOffset;
  const parallax = document.querySelector('.hero');
  const speed = scrolled * 0.5;
  
  if (parallax) {
    parallax.style.transform = `translateY(${speed}px)`;
  }
});

// Quick view functionality (placeholder)
document.querySelectorAll('.quick-view-btn').forEach(button => {
  button.addEventListener('click', (e) => {
    e.preventDefault();
    alert('Quick view feature would open a product detail modal here!');
  });
});
