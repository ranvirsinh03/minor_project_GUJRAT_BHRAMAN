/* =========================================
   GUJARAT DARSHAN - MAIN JAVASCRIPT
   File: js/script.js
   ========================================= */

document.addEventListener('DOMContentLoaded', () => {
  
  // =========================================
  // 1. MOBILE MENU TOGGLE
  // =========================================
  const hamburger = document.getElementById('hamburger');
  const navLinks = document.getElementById('navLinks');
  const navLinksItems = document.querySelectorAll('.nav-links a');

  if (hamburger && navLinks) {
    hamburger.addEventListener('click', () => {
      navLinks.classList.toggle('active');
      
      // Icon change (Bars <-> Times)
      const icon = hamburger.querySelector('i');
      if (navLinks.classList.contains('active')) {
        icon.classList.remove('fa-bars');
        icon.classList.add('fa-times');
      } else {
        icon.classList.remove('fa-times');
        icon.classList.add('fa-bars');
      }
    });

    // Close menu when any link is clicked
    navLinksItems.forEach(link => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('active');
        const icon = hamburger.querySelector('i');
        icon.classList.remove('fa-times');
        icon.classList.add('fa-bars');
      });
    });
  }

  // =========================================
  // 2. SMOOTH SCROLL FOR ANCHOR LINKS
  // =========================================
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      const href = this.getAttribute('href');
      
      // Skip if it's just "#" or links to another page
      if (href === '#' || href.includes('.html')) return;

      e.preventDefault();
      const target = document.querySelector(href);

      if (target) {
        target.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        });
      }
    });
  });

  // =========================================
  // 3. CONTACT FORM VALIDATION
  // =========================================
  const contactForm = document.getElementById('contactForm');

  if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
      e.preventDefault(); // Page reload roko

      // Values get karo
      const name = document.getElementById('name').value.trim();
      const email = document.getElementById('email').value.trim();
      const subject = document.getElementById('subject').value;
      const message = document.getElementById('message').value.trim();

      // Validation Checks
      if (name === '') {
        alert('⚠️ Please enter your name.');
        document.getElementById('name').focus();
        return;
      }

      if (email === '' || !email.includes('@')) {
        alert('⚠️ Please enter a valid email address.');
        document.getElementById('email').focus();
        return;
      }

      if (subject === '') {
        alert('⚠️ Please select a subject.');
        document.getElementById('subject').focus();
        return;
      }

      if (message === '' || message.length < 10) {
        alert('⚠️ Message must be at least 10 characters long.');
        document.getElementById('message').focus();
        return;
      }

      // Success Message (Demo)
      alert(`✅ Thank you, ${name}!\n\nYour message has been sent successfully.\nWe will contact you soon at ${email}.`);
      
      // Form Reset
      contactForm.reset();
    });
  }

  // =========================================
  // 4. BLOG SEARCH & FILTER (Blog Page Only)
  // =========================================
  const searchInput = document.getElementById('searchInput');
  const filterButtons = document.querySelectorAll('.filter-btn');
  const blogPosts = document.querySelectorAll('.blog-post');

  // Search Functionality
  if (searchInput && blogPosts.length > 0) {
    searchInput.addEventListener('input', function(e) {
      const searchText = e.target.value.toLowerCase();

      blogPosts.forEach(post => {
        const title = post.querySelector('h2').innerText.toLowerCase();
        const content = post.querySelector('.blog-content').innerText.toLowerCase();

        if (title.includes(searchText) || content.includes(searchText)) {
          post.style.display = 'block';
        } else {
          post.style.display = 'none';
        }
      });
    });
  }

  // Filter Functionality (All, Spiritual, Nature, etc.)
  if (filterButtons.length > 0 && blogPosts.length > 0) {
    filterButtons.forEach(button => {
      button.addEventListener('click', function() {
        // Remove active class from all buttons
        filterButtons.forEach(btn => btn.classList.remove('active'));
        // Add active to clicked button
        this.classList.add('active');

        const filterValue = this.getAttribute('data-filter');

        blogPosts.forEach(post => {
          if (filterValue === 'all') {
            post.style.display = 'block';
          } else {
            const postCategory = post.getAttribute('data-category');
            if (postCategory === filterValue) {
              post.style.display = 'block';
            } else {
              post.style.display = 'none';
            }
          }
        });
      });
    });
  }

  // =========================================
  // 5. SCROLL ANIMATIONS (Fade In)
  // =========================================
  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target); // Only animate once
      }
    });
  }, observerOptions);

  // Select elements to animate
  const animateElements = document.querySelectorAll(
    '.place-card, .blog-post, .testimonial-card, .team-card, .feature-card, .mv-card'
  );

  animateElements.forEach(el => {
    el.classList.add('fade-in'); // Add base class
    observer.observe(el); // Start observing
  });

  // =========================================
  // 6. NAVBAR HIDE/SHOW ON SCROLL (Optional)
  // =========================================
  let lastScroll = 0;
  const navbar = document.querySelector('.navbar');

  window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;

    if (currentScroll <= 0) {
      navbar.style.transform = 'translateY(0)';
      return;
    }

    if (currentScroll > lastScroll && currentScroll > 100) {
      // Scrolling Down -> Hide
      navbar.style.transform = 'translateY(-100%)';
    } else {
      // Scrolling Up -> Show
      navbar.style.transform = 'translateY(0)';
    }
    lastScroll = currentScroll;
  });

});

// JS mein change:
wrapper.style.transform = `translateY(-${currentSlide * 100}%)`;