/* =========================================
   LOGIN & SIGNUP FUNCTIONALITY
   ========================================= */

document.addEventListener('DOMContentLoaded', () => {
  
  // Toggle Password Visibility
  const togglePasswordButtons = document.querySelectorAll('.toggle-password');
  
  togglePasswordButtons.forEach(button => {
    button.addEventListener('click', function() {
      const input = this.previousElementSibling;
      const type = input.getAttribute('type') === 'password' ? 'text' : 'password';
      input.setAttribute('type', type);
      this.classList.toggle('fa-eye');
      this.classList.toggle('fa-eye-slash');
    });
  });

  // Login Form Validation
  const loginForm = document.getElementById('loginForm');
  
  if (loginForm) {
    loginForm.addEventListener('submit', function(e) {
      e.preventDefault();
      
      const email = document.getElementById('email').value;
      const password = document.getElementById('password').value;
      
      if (!email || !password) {
        alert('⚠️ Please fill all fields');
        return;
      }
      
      // Demo success message (no backend)
      alert('✅ Login Successful!\n\nWelcome to Gujarat Bhraman.\n\n(This is a demo - no backend connected)');
      
      // Redirect to home page (demo)
      window.location.href = 'index.html';
    });
  }

  // Signup Form Validation
  const signupForm = document.getElementById('signupForm');
  
  if (signupForm) {
    signupForm.addEventListener('submit', function(e) {
      e.preventDefault();
      
      const firstName = document.getElementById('firstName').value;
      const lastName = document.getElementById('lastName').value;
      const email = document.getElementById('email').value;
      const phone = document.getElementById('phone').value;
      const password = document.getElementById('password').value;
      const confirmPassword = document.getElementById('confirmPassword').value;
      const terms = document.getElementById('terms').checked;
      
      // Validation
      if (!firstName || !lastName || !email || !phone || !password) {
        alert('⚠️ Please fill all required fields');
        return;
      }
      
      if (password.length < 8) {
        alert('⚠️ Password must be at least 8 characters');
        return;
      }
      
      if (password !== confirmPassword) {
        alert('⚠️ Passwords do not match');
        return;
      }
      
      if (!terms) {
        alert('⚠️ You must agree to Terms & Conditions');
        return;
      }
      
      // Demo success message (no backend)
      alert('✅ Account Created Successfully!\n\nWelcome to Gujarat Bhraman, ' + firstName + '!\n\n(This is a demo - no backend connected)');
      
      // Redirect to login page (demo)
      window.location.href = 'login.html';
    });
  }

});