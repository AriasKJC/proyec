document.addEventListener('DOMContentLoaded', () => {
    
    // --- 1. Header Scroll Effect & Color Application (Simplified) ---
    const header = document.querySelector('.cc-header');
    const heroBg = document.getElementById('hero-bg');
    
    // Get colors from CSS variables for use in JS/Tailwind components that need them
    const primaryColor = getComputedStyle(document.documentElement).getPropertyValue('--primary-color').trim();
    const highlightColor = getComputedStyle(document.documentElement).getPropertyValue('--highlight-color').trim();
    
    // Example: Apply primary color to buttons/logo circle that use the dynamic variable
    document.getElementById('logo-circle').style.backgroundColor = primaryColor;
    document.getElementById('order-now-btn').style.backgroundColor = primaryColor;
    document.getElementById('order-now-btn-mobile').style.backgroundColor = primaryColor;
    document.getElementById('btn-view-menu').style.backgroundColor = highlightColor;
    document.getElementById('contact-submit-btn').style.backgroundColor = primaryColor;


    window.addEventListener('scroll', () => {
        const isScrolled = window.scrollY > 50;
        header.classList.toggle('cc-header-scrolled', isScrolled);
        
        // Simple parallax simulation on hero
        if (heroBg) {
            heroBg.style.transform = isScrolled ? 'scale(1.02) translateY(-2%)' : 'scale(1.08) translateY(0)';
        }
    });

    // --- 2. Mobile Menu Toggle ---
    const mobileMenuToggle = document.getElementById('mobile-menu-toggle');
    const mobileMenu = document.getElementById('mobile-menu');
    const iconOpen = document.getElementById('mobile-menu-icon-open');
    const iconClose = document.getElementById('mobile-menu-icon-close');

    if (mobileMenuToggle && mobileMenu) {
        mobileMenuToggle.addEventListener('click', () => {
            const isExpanded = mobileMenuToggle.getAttribute('aria-expanded') === 'true' || false;
            mobileMenuToggle.setAttribute('aria-expanded', !isExpanded);
            mobileMenu.classList.toggle('hidden', isExpanded);
            iconOpen.classList.toggle('hidden', !isExpanded);
            iconClose.classList.toggle('hidden', isExpanded);
        });
        
        // Close menu on link click
        mobileMenu.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                mobileMenuToggle.click(); // Uses the toggle logic
            });
        });
    }

    // --- 3. Menu Tabs Functionality (Requires product data) ---
    const menuTabs = document.querySelectorAll('.cc-tab');
    const menuGrid = document.getElementById('menu-grid');
    
    // Dummy product data for demonstration (replace with real data loading if needed)
    const dummyMenuData = [
        { name: "Espresso", category: "cafe", price: "2.5€", desc: "El corazón de nuestro café, intenso y aromático." },
        { name: "Capuchino", category: "cafe", price: "3.5€", desc: "Clásico con espuma de leche sedosa." },
        { name: "Muffin de Arándanos", category: "dulces", price: "3.0€", desc: "Recién horneado, perfecto para el desayuno." },
        { name: "Té Verde Matcha", category: "tes", price: "4.0€", desc: "Energía suave y sabor vegetal." },
        { name: "Sandwich de Pavo", category: "salado", price: "6.0€", desc: "Pan rústico, pavo, queso y rúcula." },
        { name: "Tarta de Zanahoria", category: "dulces", price: "4.5€", desc: "Esponjosa con crema de queso y nueces." },
    ];
    
    function renderMenu(category) {
        menuGrid.innerHTML = ''; // Clear current menu
        const filteredItems = category === 'todos' ? dummyMenuData : dummyMenuData.filter(item => item.category === category);
        
        if (filteredItems.length === 0) {
             menuGrid.innerHTML = '<p class="col-span-full text-center py-8 text-sm text-[color:var(--text-dark)]/70">Pronto tendremos más delicias en esta categoría.</p>';
        }

        filteredItems.forEach(item => {
            const card = document.createElement('div');
            card.className = 'cc-card bg-white/90 rounded-xl p-4 shadow-lg border border-[color:var(--accent-color)]/30';
            card.innerHTML = `
                <div class="flex items-center gap-3">
                    <div class="cc-circle-art bg-[color:var(--primary-color)]/20 flex-shrink-0"></div>
                    <div>
                        <h3 class="text-base font-semibold text-[color:var(--text-dark)]">${item.name} <span class="text-[color:var(--highlight-color)] ml-2">${item.price}</span></h3>
                        <p class="text-xs text-[color:var(--text-dark)]/75">${item.desc}</p>
                    </div>
                </div>
            `;
            menuGrid.appendChild(card);
        });
    }

    if (menuTabs.length > 0) {
        menuTabs.forEach(tab => {
            // Apply initial styles and add category data to a "Todos" button if desired
            tab.style.backgroundColor = 'transparent';
            tab.style.borderColor = 'var(--accent-color)';
            tab.style.color = 'var(--text-dark)';
            
            tab.addEventListener('click', () => {
                // Remove active class from all tabs
                menuTabs.forEach(t => {
                    t.classList.remove('cc-tab-active');
                    t.style.backgroundColor = 'transparent';
                    t.style.borderColor = 'var(--accent-color)';
                    t.style.color = 'var(--text-dark)';
                    t.setAttribute('aria-selected', 'false');
                });

                // Add active class and style to clicked tab
                tab.classList.add('cc-tab-active');
                tab.style.backgroundColor = primaryColor;
                tab.style.borderColor = primaryColor;
                tab.style.color = 'var(--text-light)';
                tab.setAttribute('aria-selected', 'true');
                
                // Render menu for the selected category
                renderMenu(tab.dataset.category);
            });
        });
        
        // Initialize menu: Select the first tab (Cafe)
        const initialTab = document.querySelector('.cc-tab[data-category="cafe"]');
        if (initialTab) {
            initialTab.click();
        }
    }
    
    // --- 4. Footer Year ---
    const footerYear = document.getElementById('footer-year');
    if (footerYear) {
        footerYear.textContent = new Date().getFullYear();
    }
    
    // --- 5. Contact Form Submission (Placeholder) ---
    const contactForm = document.getElementById('contact-form');
    const contactStatus = document.getElementById('contact-status');
    const contactSubmitBtn = document.getElementById('contact-submit-btn');

    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            contactStatus.textContent = 'Enviando...';
            contactSubmitBtn.disabled = true;

            setTimeout(() => {
                contactStatus.textContent = '¡Mensaje enviado con éxito! Te responderemos pronto.';
                contactStatus.style.color = highlightColor; 
                contactForm.reset();
                contactSubmitBtn.disabled = false;
            }, 1500); 
        });
    }
});