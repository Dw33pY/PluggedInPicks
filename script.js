/* ============================================
   FILE: script.js
   PROJECT: Plugged In Picks
   ============================================ */

// ============================================
// 1. CONFIG — Edit product data here
// ============================================
const featuredProducts = [
    { name: 'The Classic', tag: 'STANDARD', desc: 'Cellulose · 0.88mm · Warm vintage tone', price: '$8', img: 'https://picsum.photos/seed/pick1/600/600' },
    { name: 'The Edge', tag: 'BEVELED', desc: 'Ultex · 1.14mm · Fast attack, bright highs', price: '$12', img: 'https://picsum.photos/seed/pick2/600/600' },
    { name: 'The Vault', tag: 'METAL CORE', desc: 'Carbon Steel · 2.0mm · Maximum punch', price: '$18', img: 'https://picsum.photos/seed/pick3/600/600' },
    { name: 'The Glide', tag: 'COATED', desc: 'Teflon-coated Delrin · 1.0mm · Effortless', price: '$14', img: 'https://picsum.photos/seed/pick4/600/600' },
    { name: 'The Signature', tag: 'CUSTOM', desc: 'Tortoiseshell Acetate · 1.2mm · Hand-cast', price: '$22', img: 'https://picsum.photos/seed/pick5/600/600' }
];

const shopProducts = [
    { name: 'The Classic', desc: 'Cellulose · 0.88mm', price: 8, category: 'standard', badge: 'STANDARD', img: 'https://picsum.photos/seed/pick1/600/600' },
    { name: 'The Edge', desc: 'Ultex · 1.14mm', price: 12, category: 'standard', badge: 'BEVELED', img: 'https://picsum.photos/seed/pick2/600/600' },
    { name: 'The Vault', desc: 'Carbon Steel · 2.0mm', price: 18, category: 'standard', badge: 'METAL', img: 'https://picsum.photos/seed/pick3/600/600' },
    { name: 'The Glide', desc: 'Teflon Delrin · 1.0mm', price: 14, category: 'standard', badge: 'COATED', img: 'https://picsum.photos/seed/pick4/600/600' },
    { name: 'The Signature', desc: 'Tortoiseshell · 1.2mm', price: 22, category: 'custom', badge: 'CUSTOM', img: 'https://picsum.photos/seed/pick5/600/600' },
    { name: 'Voltage Yellow', desc: 'Ultex · 0.73mm', price: 12, category: 'custom', badge: 'LIMITED', img: 'https://picsum.photos/seed/pick6/600/600' },
    { name: 'Frost Edition', desc: 'Acrylic · 1.5mm', price: 16, category: 'custom', badge: 'FROST', img: 'https://picsum.photos/seed/pick7/600/600' },
    { name: 'Magenta Drop', desc: 'Cellulose · 0.88mm', price: 10, category: 'artist', badge: 'ARTIST', img: 'https://picsum.photos/seed/pick8/600/600' },
    { name: 'Voltage Pro', desc: 'Carbon Fiber · 1.2mm', price: 20, category: 'artist', badge: 'ARTIST', img: 'https://picsum.photos/seed/pick9/600/600' }
];

const faqData = [
    { q: "What makes Plugged In Picks different from standard picks?", a: "We focus on the intersection of premium materials, precision beveling, and ergonomic design. Our picks are built to last and engineered for perfect tone." },
    { q: "How long does shipping take?", a: "Standard shipping takes 3-5 business days globally. Express shipping (48hr) is available at checkout for an additional fee." },
    { q: "Can I customize my own pick design?", a: "Absolutely. Use our customizer tool to select material, thickness, color, and even add custom engraving to make the pick truly yours." },
    { q: "What is your return policy?", a: "We offer a 30-day no-questions-asked return policy on standard picks. Custom engraved picks are final sale unless there is a manufacturing defect." },
    { q: "Are your materials sustainably sourced?", a: "Yes. We use ethically sourced buffalo horn and reclaimed exotic woods where possible. Our synthetics are produced in low-waste facilities." },
    { q: "Do you offer artist endorsements?", a: "We do! If you are a touring or session musician, reach out via the Contact page with your portfolio for our artist program." }
];

// ============================================
// 2. LOADER
// ============================================
(function initLoader() {
    const loader = document.getElementById('loader');
    const progress = document.getElementById('loaderProgress');
    const percent = document.getElementById('loaderPercent');
    
    document.documentElement.style.overflow = 'hidden';
    
    let current = 0;
    const interval = setInterval(() => {
        current += Math.random() * 10 + 5;
        if (current >= 100) {
            current = 100;
            clearInterval(interval);
            setTimeout(() => {
                loader.classList.add('loaded');
                document.documentElement.style.overflow = '';
                triggerPageReveals(document.getElementById('page-home'));
                startCountUp();
            }, 400);
        }
        progress.style.width = current + '%';
        percent.textContent = Math.floor(current) + '%';
    }, 100);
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
// 4. SPA ROUTER — Prevents overlapping transitions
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
        
        // Fade out current
        currentPage.classList.add('fading-out');
        
        // Wait for fade out to complete
        setTimeout(() => {
            currentPage.classList.remove('active', 'fading-out');
            targetPage.classList.add('active');
            window.scrollTo(0, 0);
            
            triggerPageReveals(targetPage);
            
            // Close mobile menu if open
            document.getElementById('burger').classList.remove('active');
            document.getElementById('menuOverlay').classList.remove('active');
            document.body.classList.remove('scroll-locked');
        }, 300); // Match half the transition time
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
    
    // Back to top button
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
        '<path d="M60 5 L 20 70 L 45 70 L 35 115 L 80 50 L 55 50 Z" fill="COLOR"/>',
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
        const fill = isAccent ? 'rgba(0,217,255,0.08)' : 'rgba(255,140,66,0.06)';
        const shape = shapes[Math.floor(Math.random() * shapes.length)].replace('COLOR', fill);
        
        svg.innerHTML = shape;
        container.appendChild(svg);
    }
})();

// ============================================
// 9. CAROUSEL — Using Real Images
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
// 10. CUSTOMIZER
// ============================================
(function initCustomizer() {
    const state = {
        material: 'ultex',
        materialName: 'Ultex',
        materialPrice: 12,
        color1: '#00d9ff',
        color2: '#003355',
        thickness: 1.0,
        grip: 'Standard',
        engraving: ''
    };
    
    const materialData = {
        ultex: { name: 'Ultex', price: 12 },
        cellulose: { name: 'Cellulose', price: 8 },
        horn: { name: 'Buffalo Horn', price: 18 },
        carbon: { name: 'Carbon Fiber', price: 15 },
        tortoise: { name: 'Tortoiseshell', price: 22 }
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
    
    let isDragging = false;
    
    function setThickness(percent) {
        const min = 0.5;
        const max = 3.0;
        const value = min + (percent / 100) * (max - min);
        
        state.thickness = Math.round(value * 100) / 100;
        
        sliderFill.style.width = percent + '%';
        sliderThumb.style.left = percent + '%';
        thicknessValue.textContent = state.thickness.toFixed(1) + 'mm';
        
        updatePreview();
    }
    
    setThickness(20); // Initial 1.0mm
    
    function handleSliderMove(clientX) {
        const rect = sliderTrack.getBoundingClientRect();
        let percent = ((clientX - rect.left) / rect.width) * 100;
        percent = Math.max(0, Math.min(100, percent));
        setThickness(percent);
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
    const previewText = document.getElementById('previewText');
    
    engravingInput.addEventListener('input', (e) => {
        const value = e.target.value.toUpperCase();
        state.engraving = value;
        engravingCounter.textContent = `${value.length}/12`;
        previewText.textContent = value || 'YOUR TEXT';
    });
    
    function updatePreview() {
        const gradient = document.getElementById('customPickGrad');
        gradient.children[0].setAttribute('stop-color', state.color1);
        gradient.children[1].setAttribute('stop-color', state.color2);
        
        const basePrice = state.materialPrice;
        const thicknessMultiplier = 1 + (state.thickness - 0.5) * 0.1;
        const totalPrice = (basePrice * thicknessMultiplier).toFixed(2);
        document.getElementById('previewPrice').textContent = `$${totalPrice}`;
        
        document.getElementById('previewSpec').textContent = 
            `${state.materialName} · ${state.thickness.toFixed(1)}mm · ${state.grip}`;
    }
    
    updatePreview();
    
    document.getElementById('customizeAddBtn').addEventListener('click', () => {
        const basePrice = state.materialPrice;
        const totalPrice = (basePrice * (1 + (state.thickness - 0.5) * 0.1)).toFixed(2);
        
        addToCart({
            name: 'Custom Pick',
            spec: `${state.materialName} · ${state.thickness.toFixed(1)}mm · ${state.grip}`,
            engraving: state.engraving || 'None',
            price: parseFloat(totalPrice),
            color1: state.color1,
            color2: state.color2
        });
    });
})();

// ============================================
// 11. SHOP GRID — Using Real Images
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
                            <span class="product-price">$${product.price}</span>
                            <button class="product-add" data-cursor="hover" aria-label="Add ${product.name} to cart" data-product="${product.name}" data-price="${product.price}" data-desc="${product.desc}">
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
                        color1: '#00d9ff',
                        color2: '#003355'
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
// 14. NEWSLETTER FORM
// ============================================
(function initNewsletter() {
    const form = document.getElementById('newsletterForm');
    const emailInput = document.getElementById('emailInput');
    const submitBtn = document.getElementById('submitBtn');
    const formMessage = document.getElementById('formMessage');
    
    form.addEventListener('submit', async (e) => {
        e.preventDefault();
        const email = emailInput.value.trim();
        
        if (!email || !email.includes('@')) {
            formMessage.textContent = 'Please enter a valid email address.';
            formMessage.style.color = 'var(--accent-warm)';
            formMessage.classList.add('show');
            return;
        }
        
        submitBtn.classList.add('loading');
        submitBtn.disabled = true;
        formMessage.classList.remove('show');
        
        await new Promise(resolve => setTimeout(resolve, 1500));
        
        submitBtn.classList.remove('loading');
        submitBtn.classList.add('success');
        
        formMessage.textContent = 'You\'re plugged in. Check your inbox.';
        formMessage.style.color = 'var(--accent)';
        formMessage.classList.add('show');
        emailInput.value = '';
        
        setTimeout(() => {
            submitBtn.classList.remove('success');
            submitBtn.disabled = false;
            formMessage.classList.remove('show');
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
        cartItems.innerHTML = '<p class="cart-empty">Your cart is empty.<br>Time to find your frequency.</p>';
        cartTotal.textContent = '$0.00';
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
                <svg viewBox="0 0 100 120" fill="none">
                    <defs>
                        <linearGradient id="cartGrad${i}" x1="0" y1="0" x2="1" y2="1">
                            <stop offset="0%" stop-color="${item.color1}" stop-opacity="0.9"/>
                            <stop offset="100%" stop-color="${item.color2}" stop-opacity="0.9"/>
                        </linearGradient>
                    </defs>
                    <path d="M50 8 Q 85 8, 90 50 Q 88 95, 50 116 Q 12 95, 10 50 Q 15 8, 50 8 Z" fill="url(#cartGrad${i})"/>
                </svg>
            </div>
            <div class="cart-item-info">
                <div class="cart-item-name">${item.name}</div>
                <div class="cart-item-spec">${item.spec}</div>
                ${item.engraving && item.engraving !== 'None' ? `<div class="cart-item-spec">Engraving: ${item.engraving}</div>` : ''}
                <div class="cart-item-bottom">
                    <span class="cart-item-price">$${item.price.toFixed(2)}</span>
                    <button class="cart-item-remove" data-cursor="hover" data-index="${i}">Remove</button>
                </div>
            </div>
        `;
        
        el.querySelector('.cart-item-remove').addEventListener('click', () => removeFromCart(i));
        cartItems.appendChild(el);
    });
    
    cartTotal.textContent = `$${total.toFixed(2)}`;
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
            showToast('Your cart is empty. Add a pick first!');
            return;
        }
        showToast(`Checkout flow initiated: $${cart.reduce((s, i) => s + i.price, 0).toFixed(2)}`);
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
console.log('%cPLUGGED IN PICKS', 'font-size: 24px; font-weight: bold; background: linear-gradient(135deg, #00d9ff, #0099ff); -webkit-background-clip: text; -webkit-text-fill-color: transparent; padding: 8px;');
console.log('%cEngineered beyond the ordinary — Dw33pY', 'color: #00d9ff; font-size: 12px;');
console.log('%chttps://dw33py.netlify.app', 'color: #6b7a99; font-size: 11px;');