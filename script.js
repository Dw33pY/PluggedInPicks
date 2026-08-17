/* ============================================
   FILE: script.js
   PROJECT: Plugged In Picks
   ============================================ */

// ============================================
// 1. CONFIG — Real Product Data
// ============================================
const featuredProducts = [
    { name: 'Galaxy Z Flex', tag: 'FOLDABLE', desc: 'Foldable AMOLED · 5G', price: 'KSh 45,000', img: 'https://images.unsplash.com/photo-1610792516775-01de03eae630?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80' },
    { name: 'Duo Screen Pro', tag: 'LAPTOP', desc: 'Dual 16” OLED · 32GB RAM', price: 'KSh 85,000', img: 'https://images.unsplash.com/photo-1625948515291-69613efd103f?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80' },
    { name: 'HydroBlaster X', tag: 'GAMING', desc: 'Electric Water Gun · 50m range', price: 'KSh 6,000', img: 'https://images.unsplash.com/photo-1593305841991-05c2bf1c4f80?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80' },
    { name: 'Nebula Beam', tag: 'CINEMA', desc: '4K Portable Projector', price: 'KSh 25,000', img: 'https://images.unsplash.com/photo-1626379953822-baec19c3accd?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80' },
    { name: 'Skyhawk Drone', tag: 'OUTDOOR', desc: '8K Camera · 40min flight', price: 'KSh 55,000', img: 'https://images.unsplash.com/photo-1473968512647-3e447244af8f?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80' }
];

const shopProducts = [
    { name: 'Galaxy Z Flex', desc: 'Foldable AMOLED · 5G', price: 45000, category: 'phones', badge: 'NEW', img: 'https://images.unsplash.com/photo-1610792516775-01de03eae630?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80' },
    { name: 'VisionAR Glasses', desc: 'Mixed Reality · 4K', price: 35000, category: 'phones', badge: 'FUTURE', img: 'https://images.unsplash.com/photo-1626387346567-6830f0f7c04b?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80' },
    { name: 'Duo Screen Pro', desc: 'Dual 16” OLED · 32GB RAM', price: 85000, category: 'laptops', badge: 'PREMIUM', img: 'https://images.unsplash.com/photo-1625948515291-69613efd103f?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80' },
    { name: 'Stealth Book Air', desc: '13” Retina · 16GB RAM', price: 65000, category: 'laptops', badge: 'SLIM', img: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80' },
    { name: 'HydroBlaster X', desc: 'Electric Water Gun', price: 6000, category: 'fun', badge: 'GAMING', img: 'https://images.unsplash.com/photo-1593305841991-05c2bf1c4f80?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80' },
    { name: 'Nebula Beam', desc: '4K Portable Projector', price: 25000, category: 'home', badge: 'CINEMA', img: 'https://images.unsplash.com/photo-1626379953822-baec19c3accd?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80' },
    { name: 'Skyhawk Drone', desc: '8K Camera Drone', price: 55000, category: 'fun', badge: 'OUTDOOR', img: 'https://images.unsplash.com/photo-1473968512647-3e447244af8f?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80' },
    { name: 'Aura Smart Hub', desc: 'AI Automation · Matter', price: 12000, category: 'home', badge: 'SMART', img: 'https://images.unsplash.com/photo-1558089687-f282ffcbc0d4?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80' },
    { name: 'Zen Pod Buds', desc: 'Spatial Audio · ANC', price: 8500, category: 'phones', badge: 'AUDIO', img: 'https://images.unsplash.com/photo-1606220588913-b3aacb4d2f46?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80' }
];

const faqData = [
    { q: "Where is Plugged In Picks located?", a: "We are a premium online-only tech store operating out of Nairobi, Kenya. We deliver nationwide directly to your doorstep." },
    { q: "How long does delivery take?", a: "Deliveries within Nairobi take 24-48 hours. Nationwide deliveries typically take 2-4 business days depending on your location." },
    { q: "Are your products genuine?", a: "100% authentic. We source directly from authorized distributors and brand partners. Every device comes with a verifiable warranty." },
    { q: "What payment methods do you accept?", a: "We accept M-Pesa, all major credit/debit cards, and bank transfers. Cash on delivery is also available within Nairobi." },
    { q: "Do you offer tech support?", a: "Yes! Reach out to us via WhatsApp at +254112271833 for instant tech support, setup assistance, or product inquiries." },
    { q: "What is your return policy?", a: "We offer a 7-day return window for unused, unopened items in their original packaging. Customized bundles are final sale unless defective." }
];

// ============================================
// 2. LOADER (Extended Duration)
// ============================================
(function initLoader() {
    const loader = document.getElementById('loader');
    const progress = document.getElementById('loaderProgress');
    const percent = document.getElementById('loaderPercent');
    
    document.documentElement.style.overflow = 'hidden';
    
    let current = 0;
    const interval = setInterval(() => {
        current += Math.random() * 8 + 2; // Slower increment
        if (current >= 100) {
            current = 100;
            clearInterval(interval);
            setTimeout(() => { // Extended delay before fade out
                loader.classList.add('loaded');
                document.documentElement.style.overflow = '';
                triggerPageReveals(document.getElementById('page-home'));
                startCountUp();
            }, 800);
        }
        progress.style.width = current + '%';
        percent.textContent = Math.floor(current) + '%';
    }, 120); // Slower interval
})();

// ============================================
// 3. CUSTOM CURSOR
// ============================================
(function initCursor() {
    if (window.matchMedia('(hover: none)').matches) return;
    
    const dot = document.getElementById('cursorDot');
    const ring = document.getElementById('cursorRing');
    
    let mouseX = 0, mouseY = 0, ringX = 0, ringY = 0;
    
    document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
        dot.style.left = mouseX + 'px';
        dot.style.top = mouseY + 'px';
        document.documentElement.style.setProperty('--mouse-x', (mouseX / window.innerWidth * 100) + '%');
        document.documentElement.style.setProperty('--mouse-y', (mouseY / window.innerHeight * 100) + '%');
    });
    
    function updateRing() {
        ringX += (mouseX - ringX) * 0.15;
        ringY += (mouseY - ringY) * 0.15;
        ring.style.left = ringX + 'px';
        ring.style.top = ringY + 'px';
        requestAnimationFrame(updateRing);
    }
    updateRing();
    
    document.addEventListener('mouseover', (e) => {
        if (e.target.closest('[data-cursor="hover"]')) ring.classList.add('hover');
    });
    document.addEventListener('mouseout', (e) => {
        if (e.target.closest('[data-cursor="hover"]')) ring.classList.remove('hover');
    });
})();

// ============================================
// 4. SPA ROUTER
// ============================================
function triggerPageReveals(pageElement) {
    const reveals = pageElement.querySelectorAll('[data-reveal], .section-eyebrow, .section-title, .section-desc');
    reveals.forEach(el => {
        el.classList.remove('revealed');
        revealObserver.observe(el);
    });
}

(function initRouter() {
    const pages = document.querySelectorAll('.page');
    const navLinks = document.querySelectorAll('[data-page]');
    
    function navigate(pageId) {
        const targetPage = document.getElementById(`page-${pageId}`);
        if (!targetPage || targetPage.classList.contains('active')) return;
        
        const currentPage = document.querySelector('.page.active');
        currentPage.classList.add('fading-out');
        
        setTimeout(() => {
            currentPage.classList.remove('active', 'fading-out');
            targetPage.classList.add('active');
            window.scrollTo(0, 0);
            
            triggerPageReveals(targetPage);
            
            document.getElementById('burger').classList.remove('active');
            document.getElementById('menuOverlay').classList.remove('active');
            document.body.classList.remove('scroll-locked');
        }, 300);
    }
    
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            navigate(link.dataset.page);
        });
    });
})();

// ============================================
// 5. NAVIGATION & MOBILE MENU
// ============================================
(function initNav() {
    const nav = document.getElementById('nav');
    const burger = document.getElementById('burger');
    const menuOverlay = document.getElementById('menuOverlay');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) nav.classList.add('scrolled');
        else nav.classList.remove('scrolled');
    });
    
    burger.addEventListener('click', () => {
        const isActive = burger.classList.toggle('active');
        menuOverlay.classList.toggle('active', isActive);
        burger.setAttribute('aria-expanded', isActive);
        document.body.classList.toggle('scroll-locked', isActive);
    });
    
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && menuOverlay.classList.contains('active')) {
            burger.classList.remove('active');
            menuOverlay.classList.remove('active');
            burger.setAttribute('aria-expanded', 'false');
            document.body.classList.remove('scroll-locked');
        }
    });
})();

// ============================================
// 6. SCROLL EFFECTS & OBSERVERS
// ============================================
window.addEventListener('scroll', () => {
    const progress = document.getElementById('scrollProgress');
    const scrolled = (window.scrollY / (document.body.scrollHeight - window.innerHeight)) * 100;
    progress.style.width = scrolled + '%';
    
    const backToTop = document.getElementById('backToTop');
    if (window.scrollY > 500) backToTop.classList.add('visible');
    else backToTop.classList.remove('visible');
});

const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('revealed');
            revealObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.15, rootMargin: '0px 0px -50px 0px' });

(function initParallax() {
    const parallaxElements = document.querySelectorAll('[data-parallax]');
    
    window.addEventListener('scroll', () => {
        const scrolled = window.scrollY;
        parallaxElements.forEach(el => {
            const speed = parseFloat(el.dataset.parallax);
            const offset = scrolled * speed;
            el.style.transform = `translateY(${offset}px)`;
        });
    });
    
    const heroFloats = document.querySelectorAll('.hero-float');
    document.addEventListener('mousemove', (e) => {
        const x = (e.clientX / window.innerWidth - 0.5) * 2;
        const y = (e.clientY / window.innerHeight - 0.5) * 2;
        
        heroFloats.forEach((float, i) => {
            const depth = (i + 1) * 10;
            float.style.transform = `translate(${x * depth}px, ${y * depth}px)`;
        });
    });
})();

// ============================================
// 7. HERO COUNT-UP
// ============================================
function startCountUp() {
    const counters = document.querySelectorAll('[data-count]');
    counters.forEach(counter => {
        const target = parseInt(counter.dataset.count);
        const suffix = counter.dataset.suffix || '';
        const duration = 2000;
        const startTime = performance.now();
        
        function update(now) {
            const elapsed = now - startTime;
            const ratio = Math.min(elapsed / duration, 1);
            const eased = 1 - Math.pow(1 - ratio, 3);
            const current = Math.round(eased * target);
            
            counter.textContent = current.toLocaleString() + (ratio === 1 ? suffix : '');
            
            if (ratio < 1) requestAnimationFrame(update);
        }
        requestAnimationFrame(update);
    });
}

// ============================================
// 8. FLOATING BACKGROUND
// ============================================
(function generateFloatingBg() {
    const container = document.getElementById('floatingBg');
    const count = 8;
    const shapes = [
        '<path d="M50 8 L 90 50 L 50 116 L 10 50 Z" fill="COLOR"/>',
        '<circle cx="50" cy="60" r="45" fill="COLOR"/>',
        '<rect x="15" y="15" width="70" height="90" rx="10" fill="COLOR"/>'
    ];
    
    for (let i = 0; i < count; i++) {
        const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
        svg.setAttribute('viewBox', '0 0 100 120');
        svg.style.width = (Math.random() * 80 + 40) + 'px';
        svg.style.height = 'auto';
        svg.style.left = Math.random() * 100 + '%';
        svg.style.top = Math.random() * 100 + '%';
        svg.style.animationDelay = Math.random() * 20 + 's';
        svg.style.animationDuration = (Math.random() * 10 + 15) + 's';
        
        const isAccent = Math.random() > 0.5;
        const fill = isAccent ? 'rgba(0,85,255,0.08)' : 'rgba(255,204,0,0.06)';
        const shape = shapes[Math.floor(Math.random() * shapes.length)].replace('COLOR', fill);
        
        svg.innerHTML = shape;
        container.appendChild(svg);
    }
})();

// ============================================
// 9. CAROUSEL
// ============================================
(function initCarousel() {
    const track = document.getElementById('carouselTrack');
    const dotsContainer = document.getElementById('carouselDots');
    const prevBtn = document.getElementById('carouselPrev');
    const nextBtn = document.getElementById('carouselNext');
    
    let currentIndex = 0;
    
    featuredProducts.forEach((product, i) => {
        const slide = document.createElement('div');
        slide.className = 'carousel-slide';
        slide.dataset.index = i;
        slide.setAttribute('data-cursor', 'hover');
        
        slide.innerHTML = `
            <div class="slide-card">
                <div class="slide-visual">
                    <img src="${product.img}" alt="${product.name}" class="slide-img">
                </div>
                <div class="slide-content">
                    <span class="slide-tag">${product.tag}</span>
                    <h3 class="slide-name">${product.name}</h3>
                    <p class="slide-desc">${product.desc}</p>
                    <span class="slide-price">${product.price}</span>
                </div>
            </div>
        `;
        
        slide.addEventListener('click', () => goToSlide(i));
        track.appendChild(slide);
        
        const dot = document.createElement('button');
        dot.className = 'carousel-dot' + (i === 0 ? ' active' : '');
        dot.setAttribute('data-cursor', 'hover');
        dot.setAttribute('aria-label', `Go to slide ${i + 1}`);
        dot.addEventListener('click', () => goToSlide(i));
        dotsContainer.appendChild(dot);
    });
    
    const slides = track.querySelectorAll('.carousel-slide');
    const dots = dotsContainer.querySelectorAll('.carousel-dot');
    
    function updateSlides() {
        slides.forEach((slide, i) => {
            slide.className = 'carousel-slide';
            if (i === currentIndex) slide.classList.add('pos-center');
            else if (i === (currentIndex - 1 + slides.length) % slides.length) slide.classList.add('pos-left');
            else if (i === (currentIndex + 1) % slides.length) slide.classList.add('pos-right');
            else if (i < currentIndex) slide.classList.add('pos-far-left');
            else slide.classList.add('pos-far-right');
        });
        dots.forEach((dot, i) => dot.classList.toggle('active', i === currentIndex));
    }
    
    function goToSlide(index) {
        currentIndex = (index + slides.length) % slides.length;
        updateSlides();
    }
    
    prevBtn.addEventListener('click', () => goToSlide(currentIndex - 1));
    nextBtn.addEventListener('click', () => goToSlide(currentIndex + 1));
    
    let autoAdvance = setInterval(() => goToSlide(currentIndex + 1), 5000);
    track.addEventListener('mouseenter', () => clearInterval(autoAdvance));
    track.addEventListener('mouseleave', () => {
        autoAdvance = setInterval(() => goToSlide(currentIndex + 1), 5000);
    });
    
    let touchStartX = 0;
    track.addEventListener('touchstart', (e) => {
        touchStartX = e.touches[0].clientX;
        clearInterval(autoAdvance);
    });
    track.addEventListener('touchend', (e) => {
        const diff = touchStartX - e.changedTouches[0].clientX;
        if (Math.abs(diff) > 50) {
            if (diff > 0) goToSlide(currentIndex + 1);
            else goToSlide(currentIndex - 1);
        }
        autoAdvance = setInterval(() => goToSlide(currentIndex + 1), 5000);
    });
    
    updateSlides();
})();

// ============================================
// 10. CUSTOMIZER (BUNDLE BUILDER)
// ============================================
(function initCustomizer() {
    const state = {
        material: 'phone',
        materialName: 'Foldable Phone',
        materialPrice: 45000,
        color1: '#0055ff',
        color2: '#0033cc',
        thickness: 256,
        grip: 'Standard',
        engraving: ''
    };
    
    const materialData = {
        phone: { name: 'Foldable Phone', price: 45000, img: 'https://images.unsplash.com/photo-1610792516775-01de03eae630?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80' },
        laptop: { name: 'Dual Screen Laptop', price: 85000, img: 'https://images.unsplash.com/photo-1625948515291-69613efd103f?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80' },
        blaster: { name: 'Hydro Blaster', price: 6000, img: 'https://images.unsplash.com/photo-1593305841991-05c2bf1c4f80?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80' },
        projector: { name: 'Projector Light', price: 25000, img: 'https://images.unsplash.com/photo-1626379953822-baec19c3accd?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80' }
    };
    
    const materialSelect = document.getElementById('materialSelect');
    const materialTrigger = document.getElementById('materialTrigger');
    const materialOptions = document.getElementById('materialOptions');
    const materialValue = materialTrigger.querySelector('.select-value');
    
    materialTrigger.addEventListener('click', (e) => {
        e.stopPropagation();
        materialSelect.classList.toggle('open');
    });
    
    materialOptions.querySelectorAll('.select-option').forEach(option => {
        option.addEventListener('click', () => {
            const value = option.dataset.value;
            const data = materialData[value];
            state.material = value;
            state.materialName = data.name;
            state.materialPrice = data.price;
            materialValue.textContent = data.name;
            materialOptions.querySelectorAll('.select-option').forEach(o => o.classList.remove('selected'));
            option.classList.add('selected');
            materialSelect.classList.remove('open');
            document.getElementById('previewImg').src = data.img;
            updatePreview();
        });
    });
    
    document.addEventListener('click', () => materialSelect.classList.remove('open'));
    
    const swatches = document.querySelectorAll('.swatch');
    swatches.forEach(swatch => {
        swatch.addEventListener('click', () => {
            swatches.forEach(s => s.classList.remove('active'));
            swatch.classList.add('active');
            state.color1 = swatch.dataset.color;
            state.color2 = swatch.dataset.color2;
            updatePreview();
        });
    });
    
    const sliderTrack = document.querySelector('.slider-track');
    const sliderFill = document.getElementById('sliderFill');
    const sliderThumb = document.getElementById('sliderThumb');
    const thicknessValue = document.getElementById('thicknessValue');
    const storageOptions = [128, 256, 512, 1024];
    const storageLabels = ['128GB', '256GB', '512GB', '1TB'];
    
    let isDragging = false;
    
    function setStorage(percent) {
        const index = Math.round((percent / 100) * (storageOptions.length - 1));
        const clampedPercent = (index / (storageOptions.length - 1)) * 100;
        
        state.thickness = storageOptions[index];
        sliderFill.style.width = clampedPercent + '%';
        sliderThumb.style.left = clampedPercent + '%';
        thicknessValue.textContent = storageLabels[index];
        updatePreview();
    }
    
    setStorage(33); // Initial 256GB
    
    function handleSliderMove(clientX) {
        const rect = sliderTrack.getBoundingClientRect();
        let percent = ((clientX - rect.left) / rect.width) * 100;
        percent = Math.max(0, Math.min(100, percent));
        setStorage(percent);
    }
    
    sliderTrack.addEventListener('mousedown', (e) => {
        isDragging = true;
        sliderThumb.classList.add('dragging');
        handleSliderMove(e.clientX);
    });
    document.addEventListener('mousemove', (e) => { if (isDragging) handleSliderMove(e.clientX); });
    document.addEventListener('mouseup', () => {
        isDragging = false;
        sliderThumb.classList.remove('dragging');
    });
    sliderTrack.addEventListener('touchstart', (e) => {
        isDragging = true;
        handleSliderMove(e.touches[0].clientX);
    });
    document.addEventListener('touchmove', (e) => { if (isDragging) handleSliderMove(e.touches[0].clientX); });
    document.addEventListener('touchend', () => { isDragging = false; });
    
    const gripOptions = document.querySelectorAll('.grip-option');
    gripOptions.forEach(option => {
        option.addEventListener('click', () => {
            gripOptions.forEach(o => o.classList.remove('active'));
            option.classList.add('active');
            state.grip = option.dataset.grip;
            updatePreview();
        });
    });
    
    const engravingInput = document.getElementById('engravingInput');
    const engravingCounter = document.getElementById('engravingCounter');
    
    engravingInput.addEventListener('input', (e) => {
        const value = e.target.value.toUpperCase();
        state.engraving = value;
        engravingCounter.textContent = `${value.length}/20`;
    });
    
    function updatePreview() {
        const basePrice = state.materialPrice;
        const storageIndex = storageOptions.indexOf(state.thickness);
        const storagePrice = state.materialPrice + (storageIndex * 5000);
        const gripPrice = state.grip === 'Pro' ? 2000 : (state.grip === 'Ultimate' ? 5000 : 0);
        const totalPrice = storagePrice + gripPrice;
        
        document.getElementById('previewPrice').textContent = `KSh ${totalPrice.toLocaleString()}`;
        document.getElementById('previewSpec').textContent = 
            `${state.materialName} · ${storageLabels[storageIndex]} · ${state.grip} Warranty`;
    }
    
    updatePreview();
    
    document.getElementById('customizeAddBtn').addEventListener('click', () => {
        const basePrice = state.materialPrice;
        const storageIndex = storageOptions.indexOf(state.thickness);
        const storagePrice = state.materialPrice + (storageIndex * 5000);
        const gripPrice = state.grip === 'Pro' ? 2000 : (state.grip === 'Ultimate' ? 5000 : 0);
        const totalPrice = storagePrice + gripPrice;
        
        addToCart({
            name: 'Custom Bundle',
            spec: `${state.materialName} · ${storageLabels[storageIndex]} · ${state.grip}`,
            engraving: state.engraving || 'None',
            price: totalPrice,
            img: materialData[state.material].img
        });
    });
})();

// ============================================
// 11. SHOP GRID
// ============================================
(function initShop() {
    const grid = document.getElementById('shopGrid');
    const filters = document.querySelectorAll('.filter-tab');
    
    function renderProducts(filter = 'all') {
        grid.innerHTML = '';
        
        shopProducts
            .filter(p => filter === 'all' || p.category === filter)
            .forEach((product, i) => {
                const card = document.createElement('article');
                card.className = 'product-card';
                card.style.transitionDelay = (i * 0.05) + 's';
                card.innerHTML = `
                    <div class="product-visual">
                        <img src="${product.img}" alt="${product.name}" class="product-img">
                        <span class="product-badge">${product.badge}</span>
                    </div>
                    <div class="product-info">
                        <h3 class="product-name">${product.name}</h3>
                        <p class="product-desc">${product.desc}</p>
                        <div class="product-footer">
                            <span class="product-price">KSh ${product.price.toLocaleString()}</span>
                            <button class="product-add" data-cursor="hover" aria-label="Add ${product.name} to cart" data-product="${product.name}" data-price="${product.price}" data-desc="${product.desc}" data-img="${product.img}">
                                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 5v14M5 12h14"/></svg>
                            </button>
                        </div>
                    </div>
                `;
                
                const addBtn = card.querySelector('.product-add');
                addBtn.addEventListener('click', (e) => {
                    e.stopPropagation();
                    addToCart({
                        name: addBtn.dataset.product,
                        spec: addBtn.dataset.desc,
                        engraving: 'None',
                        price: parseFloat(addBtn.dataset.price),
                        img: addBtn.dataset.img
                    });
                });
                
                grid.appendChild(card);
                
                setTimeout(() => card.classList.add('revealed'), 50);
            });
    }
    
    renderProducts();
    
    filters.forEach(tab => {
        tab.addEventListener('click', () => {
            filters.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');
            renderProducts(tab.dataset.filter);
        });
    });
})();

// ============================================
// 12. FAQ ACCORDION
// ============================================
(function initFAQ() {
    const list = document.getElementById('faqList');
    
    faqData.forEach((item) => {
        const faqItem = document.createElement('div');
        faqItem.className = 'faq-item';
        faqItem.innerHTML = `
            <button class="faq-question" data-cursor="hover">
                <span>${item.q}</span>
                <span class="faq-icon"></span>
            </button>
            <div class="faq-answer">
                <div class="faq-answer-inner">${item.a}</div>
            </div>
        `;
        
        const question = faqItem.querySelector('.faq-question');
        const answer = faqItem.querySelector('.faq-answer');
        
        question.addEventListener('click', () => {
            const isActive = faqItem.classList.contains('active');
            
            document.querySelectorAll('.faq-item').forEach(item => {
                item.classList.remove('active');
                item.querySelector('.faq-answer').style.maxHeight = '0';
            });
            
            if (!isActive) {
                faqItem.classList.add('active');
                answer.style.maxHeight = answer.scrollHeight + 'px';
            }
        });
        
        list.appendChild(faqItem);
    });
})();

// ============================================
// 13. PROCESS LINE
// ============================================
(function initProcessLine() {
    const processLine = document.getElementById('processLine');
    const processSection = document.querySelector('.process');
    if (!processSection) return;
    
    window.addEventListener('scroll', () => {
        const rect = processSection.getBoundingClientRect();
        const windowHeight = window.innerHeight;
        
        const sectionTop = rect.top;
        const sectionHeight = rect.height;
        const visibleHeight = windowHeight - sectionTop;
        const progress = Math.max(0, Math.min(1, visibleHeight / sectionHeight));
        
        processLine.style.strokeDashoffset = 100 - (progress * 100);
    });
})();

// ============================================
// 14. CONTACT FORM
// ============================================
(function initContactForm() {
    const form = document.getElementById('contactForm');
    if(!form) return;
    const submitBtn = document.getElementById('submitBtn');
    
    form.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        submitBtn.classList.add('loading');
        submitBtn.disabled = true;
        
        await new Promise(resolve => setTimeout(resolve, 1500));
        
        submitBtn.classList.remove('loading');
        submitBtn.classList.add('success');
        
        showToast("Message sent! We'll be in touch.");
        
        form.reset();
        
        setTimeout(() => {
            submitBtn.classList.remove('success');
            submitBtn.disabled = false;
        }, 3000);
    });
})();

// ============================================
// 15. CART SYSTEM & TOAST NOTIFICATION
// ============================================
let cart = [];

function addToCart(item) {
    cart.push(item);
    updateCart();
    showToast(`${item.name} added to cart`);
}

function removeFromCart(index) {
    cart.splice(index, 1);
    updateCart();
}

function updateCart() {
    const count = cart.length;
    const cartCount = document.getElementById('cartCount');
    const cartItems = document.getElementById('cartItems');
    const cartTotal = document.getElementById('cartTotal');
    
    cartCount.textContent = count > 0 ? count : '';
    
    if (count === 0) {
        cartItems.innerHTML = '<p class="cart-empty">Your cart is empty.<br>Time to upgrade.</p>';
        cartTotal.textContent = 'KSh 0';
        return;
    }
    
    let total = 0;
    cartItems.innerHTML = '';
    
    cart.forEach((item, i) => {
        total += item.price;
        
        const el = document.createElement('div');
        el.className = 'cart-item';
        el.innerHTML = `
            <div class="cart-item-visual">
                <img src="${item.img || 'https://images.unsplash.com/photo-1593305841991-05c2bf1c4f80?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80'}" alt="${item.name}">
            </div>
            <div class="cart-item-info">
                <div class="cart-item-name">${item.name}</div>
                <div class="cart-item-spec">${item.spec}</div>
                ${item.engraving && item.engraving !== 'None' ? `<div class="cart-item-spec">Note: ${item.engraving}</div>` : ''}
                <div class="cart-item-bottom">
                    <span class="cart-item-price">KSh ${item.price.toLocaleString()}</span>
                    <button class="cart-item-remove" data-cursor="hover" data-index="${i}">Remove</button>
                </div>
            </div>
        `;
        
        el.querySelector('.cart-item-remove').addEventListener('click', () => removeFromCart(i));
        cartItems.appendChild(el);
    });
    
    cartTotal.textContent = `KSh ${total.toLocaleString()}`;
}

function showToast(message) {
    const toast = document.getElementById('toast');
    const toastDesc = document.getElementById('toastDesc');
    toastDesc.textContent = message;
    
    toast.classList.add('show');
    
    clearTimeout(window.toastTimer);
    window.toastTimer = setTimeout(() => {
        toast.classList.remove('show');
    }, 3000);
}

(function initCartDrawer() {
    const cartBtn = document.getElementById('cartBtn');
    const cartClose = document.getElementById('cartClose');
    const cartOverlay = document.getElementById('cartOverlay');
    const drawer = document.getElementById('cartDrawer');
    
    cartBtn.addEventListener('click', () => {
        drawer.classList.add('active');
        cartOverlay.classList.add('active');
    });
    
    function closeCart() {
        drawer.classList.remove('active');
        cartOverlay.classList.remove('active');
    }
    
    cartClose.addEventListener('click', closeCart);
    cartOverlay.addEventListener('click', closeCart);
    
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && drawer.classList.contains('active')) closeCart();
    });
    
    document.getElementById('checkoutBtn').addEventListener('click', () => {
        if (cart.length === 0) {
            showToast('Your cart is empty. Add a device first!');
            return;
        }
        showToast(`Checkout initiated! Total: KSh ${cart.reduce((s, i) => s + i.price, 0).toLocaleString()}`);
    });
})();

// ============================================
// 16. BACK TO TOP BUTTON
// ============================================
(function initBackToTop() {
    const btn = document.getElementById('backToTop');
    
    btn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
})();

// ============================================
// 17. MAGNETIC BUTTONS
// ============================================
(function initMagnetic() {
    if (window.matchMedia('(hover: none)').matches) return;
    
    const magneticElements = document.querySelectorAll('[data-magnetic]');
    
    magneticElements.forEach(el => {
        el.addEventListener('mousemove', (e) => {
            const rect = el.getBoundingClientRect();
            const x = e.clientX - rect.left - rect.width / 2;
            const y = e.clientY - rect.top - rect.height / 2;
            const strength = 0.3;
            el.style.transform = `translate(${x * strength}px, ${y * strength}px)`;
        });
        
        el.addEventListener('mouseleave', () => {
            el.style.transform = 'translate(0, 0)';
        });
    });
})();

// ============================================
// CONSOLE SIGNATURE
// ============================================
console.log('%cPLUGGED IN PICKS', 'font-size: 24px; font-weight: bold; background: linear-gradient(135deg, #0055ff, #ffcc00); -webkit-background-clip: text; -webkit-text-fill-color: transparent; padding: 8px;');
console.log('%cEngineered for the future — Dw33pY', 'color: #ffcc00; font-size: 12px;');
console.log('%chttps://dw33py.netlify.app', 'color: #6b7a99; font-size: 11px;');