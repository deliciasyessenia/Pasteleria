document.addEventListener('DOMContentLoaded', () => {
    
    // ==========================================
    // 1. Sticky Header & Active Link Highlighting
    // ==========================================
    const header = document.getElementById('header');
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-link');

    const handleScroll = () => {
        // Sticky class
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }

        // Active link tracking
        let currentSectionId = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 120; // offset for sticky header
            const sectionHeight = section.offsetHeight;
            if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
                currentSectionId = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${currentSectionId}`) {
                link.classList.add('active');
            }
        });
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Trigger initially

    // ==========================================
    // 2. Mobile Menu (Hamburger Toggle)
    // ==========================================
    const menuToggle = document.getElementById('menu-toggle');
    const navLinksContainer = document.getElementById('nav-links');

    if (menuToggle && navLinksContainer) {
        menuToggle.addEventListener('click', () => {
            const isOpen = menuToggle.classList.contains('active');
            
            // Toggle classes
            menuToggle.classList.toggle('active');
            navLinksContainer.classList.toggle('active');
            
            // Accessability
            menuToggle.setAttribute('aria-expanded', !isOpen);
        });

        // Close menu when clicking a link
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                menuToggle.classList.remove('active');
                navLinksContainer.classList.remove('active');
                menuToggle.setAttribute('aria-expanded', 'false');
            });
        });
    }

    // ==========================================
    // 3. Product Catalog Filter System
    // ==========================================
    const filterButtons = document.querySelectorAll('.filter-btn');
    const productCards = document.querySelectorAll('.product-card');

    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Remove active from other buttons
            filterButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');

            const filterValue = button.getAttribute('data-filter');

            productCards.forEach(card => {
                // Apply a smooth fade animation
                card.style.transform = 'scale(0.95)';
                card.style.opacity = '0';
                
                setTimeout(() => {
                    const cardCategory = card.getAttribute('data-category');
                    if (filterValue === 'all' || cardCategory === filterValue) {
                        card.style.display = 'flex';
                        // Trigger reflow to restart transition
                        card.offsetHeight; 
                        card.style.transform = 'scale(1)';
                        card.style.opacity = '1';
                    } else {
                        card.style.display = 'none';
                    }
                }, 300);
            });
        });
    });

    // ==========================================
    // 4. Smooth Reveal Animations on Scroll
    // ==========================================
    const revealElements = document.querySelectorAll('.reveal, .reveal-left, .reveal-right');

    if ('IntersectionObserver' in window) {
        const observerOptions = {
            root: null,
            threshold: 0.12, // triggers when 12% of the element is visible
            rootMargin: '0px 0px -50px 0px'
        };

        const observer = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('active');
                    // Stop observing once revealed to maintain clean interaction
                    observer.unobserve(entry.target);
                }
            });
        }, observerOptions);

        revealElements.forEach(el => observer.observe(el));
    } else {
        // Fallback for older browsers
        revealElements.forEach(el => el.classList.add('active'));
    }

    // ==========================================
    // 5. Contact Form Validation and Simulation
    // ==========================================
    const contactForm = document.getElementById('contact-form');
    const formFeedback = document.getElementById('form-feedback');

    if (contactForm && formFeedback) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();

            const nameInput = document.getElementById('form-name');
            const emailInput = document.getElementById('form-email');
            const messageInput = document.getElementById('form-message');

            // Simple validation check
            if (!nameInput.value.trim() || !emailInput.value.trim() || !messageInput.value.trim()) {
                showFeedback('Por favor, rellene todos los campos obligatorios.', 'error');
                return;
            }

            if (!validateEmail(emailInput.value)) {
                showFeedback('Por favor, introduzca una dirección de correo electrónico válida.', 'error');
                return;
            }

            // Simulate server request
            const submitBtn = contactForm.querySelector('button[type="submit"]');
            const originalBtnText = submitBtn.textContent;
            submitBtn.textContent = 'Enviando...';
            submitBtn.disabled = true;

            setTimeout(() => {
                // Success feedback
                showFeedback('¡Mensaje enviado con éxito! Nos pondremos en contacto contigo muy pronto.', 'success');
                contactForm.reset();
                submitBtn.textContent = originalBtnText;
                submitBtn.disabled = false;
            }, 1500);
        });
    }

    const validateEmail = (email) => {
        const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return re.test(String(email).toLowerCase());
    };

    const showFeedback = (message, type) => {
        formFeedback.textContent = message;
        formFeedback.className = 'form-alert'; // reset classes
        
        if (type === 'success') {
            formFeedback.classList.add('success');
        } else {
            formFeedback.style.backgroundColor = '#FCE8E6';
            formFeedback.style.color = '#C53929';
            formFeedback.style.border = '1px solid #F7C8C5';
            formFeedback.style.display = 'block';
        }

        // Auto hide error after 5s, success stays longer
        setTimeout(() => {
            formFeedback.style.display = 'none';
            formFeedback.className = 'form-alert';
        }, type === 'success' ? 7000 : 4000);
    };

    // ==========================================
    // 6. Sweet newsletter feedback
    // ==========================================
    const newsletterForm = document.getElementById('newsletter-form');
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const emailInput = newsletterForm.querySelector('.newsletter-input');
            if (emailInput.value.trim()) {
                alert(`¡Gracias por suscribirte con: ${emailInput.value}! Pronto recibirás ofertas dulces e irresistibles.`);
                newsletterForm.reset();
            }
        });
    }
});

// ==========================================
// 7. WhatsApp Order Function (Global Access)
// ==========================================
function orderProduct(productName) {
    const phoneNumber = '50583729615'; // Nicaragua country code 505 + number 83729615
    const message = `Hola Delicias Yessenia! Estuve viendo su página web y me encantaría realizar un pedido de: *${productName}*. ¿Me podrían dar más información sobre disponibilidad y formas de entrega? ¡Muchas gracias!`;
    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodedMessage}`;
    
    // Open in a new tab
    window.open(whatsappUrl, '_blank');
}


function ordenar(producto, sabor, precio) {

    const pedido = {
        producto: producto,
        sabor: sabor,
        precio: precio
    };

    fetch("https://script.google.com/macros/s/AKfycbwo07UK9i3Zye_leFDi6GDgMJUiWfZXBXSDHmwdAsM-0pB0uZzDSKS7z1PEipOquGgA/exec", {
        method: "POST",
        body: JSON.stringify(pedido)
    });

    const mensaje =
`Hola, quiero ordenar:

Producto: ${producto}
Sabor: ${sabor}
Precio: ${precio}`;

    window.open(
        `https://wa.me/505TU_NUMERO?text=${encodeURIComponent(mensaje)}`,
        "_blank"
    );
}

