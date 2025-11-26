// Mobile Menu Toggle Functionality
document.addEventListener('DOMContentLoaded', function() {
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const mobileMenu = document.getElementById('mobileMenu');

    if (mobileMenuBtn && mobileMenu) {
        mobileMenuBtn.addEventListener('click', function() {
            mobileMenu.classList.toggle('hidden');
        });

        // Close mobile menu when clicking on a link
        const mobileMenuLinks = mobileMenu.querySelectorAll('a');
        mobileMenuLinks.forEach(link => {
            link.addEventListener('click', function() {
                mobileMenu.classList.add('hidden');
            });
        });
    }

    // RSVP Form Validation
    const rsvpForm = document.getElementById('rsvpForm');
    if (rsvpForm) {
        rsvpForm.addEventListener('submit', function(e) {
            e.preventDefault();

            // Get form elements
            const nameInput = document.getElementById('name');
            const emailInput = document.getElementById('email');
            const guestCountInput = document.getElementById('guestCount');
            
            // Get error elements
            const nameError = document.getElementById('nameError');
            const emailError = document.getElementById('emailError');
            const guestCountError = document.getElementById('guestCountError');
            const formSuccess = document.getElementById('formSuccess');

            // Reset previous errors
            let isValid = true;
            nameError.classList.add('hidden');
            emailError.classList.add('hidden');
            guestCountError.classList.add('hidden');
            formSuccess.classList.add('hidden');

            // Remove error styling
            nameInput.classList.remove('border-red-400');
            emailInput.classList.remove('border-red-400');
            guestCountInput.classList.remove('border-red-400');

            // Validate Name
            if (!nameInput.value.trim()) {
                nameError.textContent = 'Name is required';
                nameError.classList.remove('hidden');
                nameInput.classList.add('border-red-400');
                isValid = false;
            } else if (nameInput.value.trim().length < 2) {
                nameError.textContent = 'Name must be at least 2 characters';
                nameError.classList.remove('hidden');
                nameInput.classList.add('border-red-400');
                isValid = false;
            }

            // Validate Email
            const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailInput.value.trim()) {
                emailError.textContent = 'Email is required';
                emailError.classList.remove('hidden');
                emailInput.classList.add('border-red-400');
                isValid = false;
            } else if (!emailPattern.test(emailInput.value.trim())) {
                emailError.textContent = 'Please enter a valid email address';
                emailError.classList.remove('hidden');
                emailInput.classList.add('border-red-400');
                isValid = false;
            }

            // Validate Guest Count
            const guestCount = parseInt(guestCountInput.value);
            if (!guestCountInput.value.trim()) {
                guestCountError.textContent = 'Number of guests is required';
                guestCountError.classList.remove('hidden');
                guestCountInput.classList.add('border-red-400');
                isValid = false;
            } else if (isNaN(guestCount) || guestCount < 1) {
                guestCountError.textContent = 'Please enter a valid number (at least 1)';
                guestCountError.classList.remove('hidden');
                guestCountInput.classList.add('border-red-400');
                isValid = false;
            }

            // If form is valid, show success message
            if (isValid) {
                formSuccess.classList.remove('hidden');
                rsvpForm.reset();
                
                // Scroll to success message
                formSuccess.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
                
                // In a real application, you would send the form data to a server here
                console.log('Form submitted successfully:', {
                    name: nameInput.value.trim(),
                    email: emailInput.value.trim(),
                    guestCount: guestCount,
                    message: document.getElementById('message').value.trim()
                });
            }
        });
    }
});

