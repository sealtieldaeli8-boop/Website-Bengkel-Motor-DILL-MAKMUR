// DILL MAKMUR - Professional Website JavaScript

document.addEventListener('DOMContentLoaded', function() {
    // Initialize AOS (Animate On Scroll)
    if (typeof AOS !== 'undefined') {
        AOS.init({
            duration: 1000,
            once: true,
            offset: 100
        });
    }

    // Initialize EmailJS
    if (typeof emailjs !== 'undefined') {
        emailjs.init('Qb5-ISFvTbalj8Qui');
    }

    // Setup form handler
    setupFormHandler();

    // Setup navbar scroll effect
    setupNavbarScroll();

    // Setup smooth scroll
    setupSmoothScroll();

    // Setup mobile menu
    setupMobileMenu();
});

/**
 * Setup form submission handler
 */
function setupFormHandler() {
    const contactForm = document.getElementById('contactForm');
    
    if (contactForm) {
        contactForm.addEventListener('submit', async function(e) {
            e.preventDefault();
            
            // Get form values
            const nama = document.getElementById('nama').value.trim();
            const email = document.getElementById('email').value.trim();
            const telepon = document.getElementById('telepon').value.trim();
            const pesan = document.getElementById('pesan').value.trim();
            const statusMessage = document.getElementById('statusMessage');
            
            // Validate form
            if (!nama || !email || !telepon || !pesan) {
                showAlert('Mohon isi semua field yang diperlukan!', 'danger', statusMessage);
                return;
            }
            
            // Validate email
            if (!isValidEmail(email)) {
                showAlert('Mohon masukkan email yang valid!', 'danger', statusMessage);
                return;
            }
            
            // Show loading state
            const submitBtn = contactForm.querySelector('button[type="submit"]');
            const originalText = submitBtn.textContent;
            submitBtn.textContent = 'Mengirim...';
            submitBtn.disabled = true;
            
            try {
                // Prepare email data
                const emailData = {
                    to_email: 'ceoemas5@gmail.com',
                    from_name: nama,
                    from_email: email,
                    phone: telepon,
                    message: pesan,
                    reply_to: email
                };
                
                // Send email via EmailJS
                const response = await emailjs.send(
                    'gmail_service',
                    'template_94jt5qj',
                    emailData
                );
                
                if (response.status === 200) {
                    showAlert('✓ Pesan berhasil dikirim! Kami akan menghubungi Anda segera.', 'success', statusMessage);
                    contactForm.reset();
                } else {
                    throw new Error('Gagal mengirim pesan');
                }
            } catch (error) {
                console.error('Error sending email:', error);
                showAlert('Maaf, terjadi kesalahan saat mengirim pesan. Silakan coba lagi.', 'danger', statusMessage);
            } finally {
                submitBtn.textContent = originalText;
                submitBtn.disabled = false;
            }
        });
    }
}

/**
 * Validate email format
 */
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

/**
 * Show alert message
 */
function showAlert(message, type = 'info', container = null) {
    if (container) {
        // Show in container
        const alertDiv = document.createElement('div');
        alertDiv.className = `alert alert-${type} alert-dismissible fade show`;
        alertDiv.innerHTML = `
            ${message}
            <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
        `;
        
        // Remove existing alerts
        container.innerHTML = '';
        container.appendChild(alertDiv);
        
        // Auto remove after 5 seconds
        setTimeout(() => {
            if (alertDiv.parentNode) {
                alertDiv.remove();
            }
        }, 5000);
    }
}

/**
 * Setup navbar scroll effect
 */
function setupNavbarScroll() {
    const navbar = document.querySelector('.navbar');
    
    if (!navbar) return;
    
    window.addEventListener('scroll', function() {
        if (window.scrollY > 100) {
            navbar.classList.add('shadow-lg');
        } else {
            navbar.classList.remove('shadow-lg');
        }
    });
}

/**
 * Setup smooth scrolling
 */
function setupSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const target = document.querySelector(targetId);
            
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

/**
 * Setup mobile menu close
 */
function setupMobileMenu() {
    const navbarToggler = document.querySelector('.navbar-toggler');
    const navbarCollapse = document.querySelector('.navbar-collapse');
    
    if (!navbarCollapse) return;
    
    document.querySelectorAll('.navbar-collapse a').forEach(link => {
        link.addEventListener('click', function() {
            if (navbarCollapse.classList.contains('show')) {
                navbarToggler.click();
            }
        });
    });
}

/**
 * Contact via WhatsApp
 */
function contactViaWhatsApp() {
    const phone = '6287870032231';
    const message = 'Halo DILL MAKMUR, saya ingin bertanya tentang layanan Anda.';
    const url = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank');
}

window.contactViaWhatsApp = contactViaWhatsApp;
