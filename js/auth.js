// Login form handling
document.addEventListener('DOMContentLoaded', function() {
    // Login form
    const loginForm = document.getElementById('loginForm');
    if (loginForm) {
        const togglePasswordBtn = document.getElementById('togglePassword');
        const passwordInput = document.getElementById('loginPassword');

        if (togglePasswordBtn) {
            togglePasswordBtn.addEventListener('click', function() {
                const type = passwordInput.type === 'password' ? 'text' : 'password';
                passwordInput.type = type;
                this.innerHTML = type === 'password' ? '<i class="fas fa-eye"></i>' : '<i class="fas fa-eye-slash"></i>';
            });
        }

        loginForm.addEventListener('submit', function(e) {
            e.preventDefault();

            const email = document.getElementById('loginEmail').value;
            const password = document.getElementById('loginPassword').value;
            const alertDiv = document.getElementById('loginAlert');

            // Validation
            if (!email || !password) {
                alertDiv.textContent = 'Please fill in all fields';
                alertDiv.style.display = 'block';
                return;
            }

            if (!email.includes('@')) {
                alertDiv.textContent = 'Please enter a valid email address';
                alertDiv.style.display = 'block';
                return;
            }

            if (password.length < 6) {
                alertDiv.textContent = 'Password must be at least 6 characters';
                alertDiv.style.display = 'block';
                return;
            }

            // Attempt login
            if (auth.login(email, password)) {
                showToast('Login successful! Redirecting...', 'success');
                setTimeout(() => {
                    window.location.href = 'index.html';
                }, 1500);
            } else {
                alertDiv.textContent = 'Login failed. Please try again.';
                alertDiv.style.display = 'block';
            }
        });
    }

    // Registration form
    const registerForm = document.getElementById('registerForm');
    if (registerForm) {
        const togglePassword1 = document.getElementById('togglePassword1');
        const togglePassword2 = document.getElementById('togglePassword2');
        const passwordInput1 = document.getElementById('registerPassword');
        const passwordInput2 = document.getElementById('registerPasswordConfirm');

        if (togglePassword1) {
            togglePassword1.addEventListener('click', function() {
                const type = passwordInput1.type === 'password' ? 'text' : 'password';
                passwordInput1.type = type;
                this.innerHTML = type === 'password' ? '<i class="fas fa-eye"></i>' : '<i class="fas fa-eye-slash"></i>';
            });
        }

        if (togglePassword2) {
            togglePassword2.addEventListener('click', function() {
                const type = passwordInput2.type === 'password' ? 'text' : 'password';
                passwordInput2.type = type;
                this.innerHTML = type === 'password' ? '<i class="fas fa-eye"></i>' : '<i class="fas fa-eye-slash"></i>';
            });
        }

        registerForm.addEventListener('submit', function(e) {
            e.preventDefault();

            const name = document.getElementById('registerName').value;
            const email = document.getElementById('registerEmail').value;
            const phone = document.getElementById('registerPhone').value;
            const password = document.getElementById('registerPassword').value;
            const confirmPassword = document.getElementById('registerPasswordConfirm').value;
            const agreeTerms = document.getElementById('agreeTerms').checked;
            const alertDiv = document.getElementById('registerAlert');

            // Validation
            if (!name || !email || !phone || !password || !confirmPassword) {
                alertDiv.textContent = 'Please fill in all fields';
                alertDiv.style.display = 'block';
                return;
            }

            if (!email.includes('@')) {
                alertDiv.textContent = 'Please enter a valid email address';
                alertDiv.style.display = 'block';
                return;
            }

            if (password.length < 6) {
                alertDiv.textContent = 'Password must be at least 6 characters';
                alertDiv.style.display = 'block';
                return;
            }

            if (password !== confirmPassword) {
                alertDiv.textContent = 'Passwords do not match';
                alertDiv.style.display = 'block';
                return;
            }

            if (!agreeTerms) {
                alertDiv.textContent = 'You must agree to the Terms and Conditions';
                alertDiv.style.display = 'block';
                return;
            }

            // Attempt registration
            if (auth.register(name, email, password)) {
                showToast('Registration successful! Redirecting...', 'success');
                setTimeout(() => {
                    window.location.href = 'index.html';
                }, 1500);
            } else {
                alertDiv.textContent = 'Registration failed. Please try again.';
                alertDiv.style.display = 'block';
            }
        });
    }
});
