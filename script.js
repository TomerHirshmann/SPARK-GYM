/**
 * SPARK GYM - Landing Page JavaScript
 * Handles form submission, smooth scrolling, and interactive elements
 */

// ==========================================================================
// Smooth Scrolling Navigation
// ==========================================================================

function scrollToSection(sectionId) {
    const section = document.getElementById(sectionId);
    if (section) {
        section.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
        });
    }
}

function scrollToForm() {
    const formSection = document.getElementById('contact');
    if (formSection) {
        formSection.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
        });
    }
}

// ==========================================================================
// Navbar Scroll Effect
// ==========================================================================

window.addEventListener('scroll', function() {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.style.background = 'rgba(255, 255, 255, 0.98)';
        navbar.style.boxShadow = '0 4px 16px rgba(0, 217, 255, 0.15)';
    } else {
        navbar.style.background = 'rgba(255, 255, 255, 0.95)';
        navbar.style.boxShadow = '0 2px 8px rgba(0, 217, 255, 0.1)';
    }
});

// ==========================================================================
// Form Handling
// ==========================================================================

document.addEventListener('DOMContentLoaded', function() {
    const contactForm = document.getElementById('contactForm');
    const successMessage = document.getElementById('successMessage');

    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();

            // Get form data
            const formData = {
                fullName: document.getElementById('fullName').value,
                phone: document.getElementById('phone').value,
                goal: document.getElementById('goal').value,
                preferredTimes: []
            };

            // Get selected time preferences
            const timeCheckboxes = document.querySelectorAll('input[name="time"]:checked');
            timeCheckboxes.forEach(checkbox => {
                formData.preferredTimes.push(checkbox.value);
            });

            // Validate that at least one time is selected
            if (formData.preferredTimes.length === 0) {
                alert('נא לבחור לפחות שעה אחת נוחה');
                return;
            }

            // Log form data (in production, this would send to a backend/CRM)
            console.log('Form submitted:', formData);

            // Here you would typically send the data to your backend:
            // sendToBackend(formData);
            // sendToWhatsAppBot(formData);
            // sendToCRM(formData);

            // Simulate API call
            simulateFormSubmission(formData);
        });
    }
});

/**
 * Simulates form submission (replace with actual API call in production)
 */
function simulateFormSubmission(formData) {
    const contactForm = document.getElementById('contactForm');
    const successMessage = document.getElementById('successMessage');

    // Show loading state
    const submitBtn = contactForm.querySelector('.submit-btn');
    const originalText = submitBtn.innerHTML;
    submitBtn.innerHTML = '⏳ שולח...';
    submitBtn.disabled = true;

    // Simulate API delay
    setTimeout(() => {
        // Hide form and show success message
        contactForm.style.display = 'none';
        successMessage.style.display = 'block';

        // Scroll to success message
        successMessage.scrollIntoView({
            behavior: 'smooth',
            block: 'center'
        });

        // In production, here you would:
        // 1. Send data to your backend API
        // 2. Trigger WhatsApp bot message
        // 3. Add to CRM/Google Sheets
        // 4. Send confirmation email

        // Example API call structure:
        /*
        fetch('/api/submit-lead', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(formData)
        })
        .then(response => response.json())
        .then(data => {
            contactForm.style.display = 'none';
            successMessage.style.display = 'block';
        })
        .catch(error => {
            console.error('Error:', error);
            alert('אירעה שגיאה. נא לנסות שוב.');
            submitBtn.innerHTML = originalText;
            submitBtn.disabled = false;
        });
        */

        console.log('Lead submitted successfully:', formData);
    }, 1500);
}

// ==========================================================================
// Intersection Observer for Scroll Animations
// ==========================================================================

const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe elements for animation
document.addEventListener('DOMContentLoaded', function() {
    const animatedElements = document.querySelectorAll(
        '.stat-item, .problem-card, .feature-card, .journey-step, .testimonial-card'
    );

    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
});

// ==========================================================================
// Phone Number Formatting
// ==========================================================================

const phoneInput = document.getElementById('phone');
if (phoneInput) {
    phoneInput.addEventListener('input', function(e) {
        let value = e.target.value.replace(/\D/g, '');

        // Format: 050-1234567
        if (value.length > 3) {
            value = value.slice(0, 3) + '-' + value.slice(3);
        }
        if (value.length > 11) {
            value = value.slice(0, 11);
        }

        e.target.value = value;
    });
}

// ==========================================================================
// Active Navigation Highlight
// ==========================================================================

window.addEventListener('scroll', function() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-menu a');

    let current = '';

    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;

        if (window.scrollY >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === '#' + current) {
            link.classList.add('active');
        }
    });
});

// ==========================================================================
// Prevent Form Resubmission on Page Refresh
// ==========================================================================

if (window.history.replaceState) {
    window.history.replaceState(null, null, window.location.href);
}

// ==========================================================================
// Console Welcome Message
// ==========================================================================

console.log('%c⚡ SPARK GYM ⚡', 'color: #00D9FF; font-size: 24px; font-weight: bold;');
console.log('%cהסטודיו שבו אימונים ואוטומציות עובדים בשבילך', 'color: #0A4D68; font-size: 14px;');
console.log('%cBuilt with automation 🔥', 'color: #00D9FF; font-size: 12px;');

// ==========================================================================
// Helper Functions for Integration
// ==========================================================================

/**
 * Send lead data to WhatsApp bot (implement with your WhatsApp API)
 */
function sendToWhatsAppBot(formData) {
    // Example implementation:
    /*
    const message = `היי 💙 תודה שהתעניינת ב-SPARK GYM!\n\nקיבלנו את הפרטים שלך:\n` +
                   `שם: ${formData.fullName}\n` +
                   `טלפון: ${formData.phone}\n` +
                   `מטרה: ${formData.goal}\n\n` +
                   `נחזור אליך בקרוב!`;

    // Send via WhatsApp API
    fetch('https://api.whatsapp.com/send', {
        method: 'POST',
        body: JSON.stringify({
            phone: formData.phone,
            message: message
        })
    });
    */
}

/**
 * Send lead data to CRM or Google Sheets
 */
function sendToCRM(formData) {
    // Example implementation for Google Sheets:
    /*
    const scriptURL = 'YOUR_GOOGLE_APPS_SCRIPT_URL';

    fetch(scriptURL, {
        method: 'POST',
        body: JSON.stringify(formData)
    })
    .then(response => response.json())
    .then(data => console.log('Success:', data))
    .catch(error => console.error('Error:', error));
    */
}

/**
 * Track lead in analytics
 */
function trackLead(formData) {
    // Google Analytics event tracking
    if (typeof gtag !== 'undefined') {
        gtag('event', 'lead_submission', {
            'event_category': 'Form',
            'event_label': 'Trial Session Request',
            'value': formData.goal
        });
    }

    // Facebook Pixel tracking
    if (typeof fbq !== 'undefined') {
        fbq('track', 'Lead', {
            content_name: 'Trial Session',
            content_category: formData.goal
        });
    }
}

// ==========================================================================
// Export functions for external use
// ==========================================================================

window.SparkGym = {
    scrollToSection,
    scrollToForm,
    sendToWhatsAppBot,
    sendToCRM,
    trackLead
};
