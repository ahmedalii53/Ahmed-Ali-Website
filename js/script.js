/* ==========================================================================
   AHMED ALI HELMY - AI ENGINEER PORTFOLIO JAVASCRIPT
   Modules: Interactive Canvas, Typing Effect, Theme Toggle, Scroll Progress,
   Project Filters, Modals, Contact Form Validation, Toast Notifications
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
    
    /* ----------------------------------------------------------------------
       1. THEME SWITCHER (DARK / LIGHT MODE)
       ---------------------------------------------------------------------- */
    const themeToggleBtn = document.getElementById('theme-toggle');
    const htmlElem = document.documentElement;

    // Load saved theme or default to dark
    const savedTheme = localStorage.getItem('portfolio-theme') || 'dark';
    htmlElem.setAttribute('data-theme', savedTheme);

    themeToggleBtn.addEventListener('click', () => {
        const currentTheme = htmlElem.getAttribute('data-theme');
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        htmlElem.setAttribute('data-theme', newTheme);
        localStorage.setItem('portfolio-theme', newTheme);
        
        showToast(`Switched to ${newTheme.toUpperCase()} mode`, 'info');
    });

    /* ----------------------------------------------------------------------
       2. SCROLL PROGRESS BAR & HEADER STATE & BACK TO TOP
       ---------------------------------------------------------------------- */
    const progressBar = document.getElementById('scroll-progress');
    const header = document.getElementById('header');
    const backToTopBtn = document.getElementById('back-to-top');

    window.addEventListener('scroll', () => {
        const winScroll = document.documentElement.scrollTop || document.body.scrollTop;
        const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        const scrolled = (winScroll / height) * 100;
        
        if (progressBar) {
            progressBar.style.width = scrolled + '%';
        }

        // Header Scrolled state
        if (winScroll > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }

        // Back to top button visibility
        if (winScroll > 400) {
            backToTopBtn.classList.add('show');
        } else {
            backToTopBtn.classList.remove('show');
        }
    });

    if (backToTopBtn) {
        backToTopBtn.addEventListener('click', () => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }

    /* ----------------------------------------------------------------------
       3. MOBILE HAMBURGER MENU
       ---------------------------------------------------------------------- */
    const hamburgerBtn = document.getElementById('hamburger-btn');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    if (hamburgerBtn && navMenu) {
        hamburgerBtn.addEventListener('click', () => {
            hamburgerBtn.classList.toggle('active');
            navMenu.classList.toggle('active');
        });

        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                hamburgerBtn.classList.remove('active');
                navMenu.classList.remove('active');
            });
        });
    }

    /* ----------------------------------------------------------------------
       4. HERO TYPING EFFECT
       ---------------------------------------------------------------------- */
    const typingTextElem = document.getElementById('typing-text');
    const titles = [
        "Machine Learning Engineer",
        "Deep Learning Enthusiast",
        "AI Solutions Developer",
        "RAG & LLM Specialist"
    ];
    let titleIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let typingSpeed = 100;

    function typeEffect() {
        if (!typingTextElem) return;

        const currentTitle = titles[titleIndex];

        if (isDeleting) {
            typingTextElem.textContent = currentTitle.substring(0, charIndex - 1);
            charIndex--;
            typingSpeed = 40;
        } else {
            typingTextElem.textContent = currentTitle.substring(0, charIndex + 1);
            charIndex++;
            typingSpeed = 90;
        }

        if (!isDeleting && charIndex === currentTitle.length) {
            isDeleting = true;
            typingSpeed = 1800; // Pause at full text
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            titleIndex = (titleIndex + 1) % titles.length;
            typingSpeed = 400; // Pause before typing next word
        }

        setTimeout(typeEffect, typingSpeed);
    }

    typeEffect();

    /* ----------------------------------------------------------------------
       5. INTERACTIVE BACKGROUND CANVAS (NEURAL NETWORK MESH)
       ---------------------------------------------------------------------- */
    const canvas = document.getElementById('hero-canvas');
    if (canvas) {
        const ctx = canvas.getContext('2d');
        let width, height;
        let particles = [];
        let mouse = { x: null, y: null, radius: 150 };

        function resizeCanvas() {
            width = canvas.width = window.innerWidth;
            height = canvas.height = window.innerHeight;
            initParticles();
        }

        class Particle {
            constructor() {
                this.x = Math.random() * width;
                this.y = Math.random() * height;
                this.vx = (Math.random() - 0.5) * 1.2;
                this.vy = (Math.random() - 0.5) * 1.2;
                this.size = Math.random() * 2 + 1.5;
            }

            update() {
                this.x += this.vx;
                this.y += this.vy;

                if (this.x < 0 || this.x > width) this.vx *= -1;
                if (this.y < 0 || this.y > height) this.vy *= -1;

                // Mouse interaction
                if (mouse.x !== null && mouse.y !== null) {
                    let dx = mouse.x - this.x;
                    let dy = mouse.y - this.y;
                    let distance = Math.sqrt(dx * dx + dy * dy);
                    if (distance < mouse.radius) {
                        const force = (mouse.radius - distance) / mouse.radius;
                        const directionX = dx / distance;
                        const directionY = dy / distance;
                        this.x -= directionX * force * 3;
                        this.y -= directionY * force * 3;
                    }
                }
            }

            draw() {
                const isLight = htmlElem.getAttribute('data-theme') === 'light';
                ctx.fillStyle = isLight ? 'rgba(5, 150, 105, 0.6)' : 'rgba(16, 185, 129, 0.7)';
                ctx.beginPath();
                ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
                ctx.fill();
            }
        }

        function initParticles() {
            particles = [];
            const particleCount = Math.floor((width * height) / 14000);
            for (let i = 0; i < Math.min(particleCount, 80); i++) {
                particles.push(new Particle());
            }
        }

        function connectParticles() {
            const isLight = htmlElem.getAttribute('data-theme') === 'light';
            const maxDistance = 140;

            for (let a = 0; a < particles.length; a++) {
                for (let b = a + 1; b < particles.length; b++) {
                    let dx = particles[a].x - particles[b].x;
                    let dy = particles[a].y - particles[b].y;
                    let distance = Math.sqrt(dx * dx + dy * dy);

                    if (distance < maxDistance) {
                        let opacity = 1 - (distance / maxDistance);
                        ctx.strokeStyle = isLight 
                            ? `rgba(5, 150, 105, ${opacity * 0.25})`
                            : `rgba(16, 185, 129, ${opacity * 0.3})`;
                        ctx.lineWidth = 1;
                        ctx.beginPath();
                        ctx.moveTo(particles[a].x, particles[a].y);
                        ctx.lineTo(particles[b].x, particles[b].y);
                        ctx.stroke();
                    }
                }
            }
        }

        function animateCanvas() {
            ctx.clearRect(0, 0, width, height);
            particles.forEach(p => {
                p.update();
                p.draw();
            });
            connectParticles();
            requestAnimationFrame(animateCanvas);
        }

        window.addEventListener('resize', resizeCanvas);
        window.addEventListener('mousemove', (e) => {
            mouse.x = e.clientX;
            mouse.y = e.clientY;
        });
        window.addEventListener('mouseleave', () => {
            mouse.x = null;
            mouse.y = null;
        });

        resizeCanvas();
        animateCanvas();
    }

    /* ----------------------------------------------------------------------
       6. INTERSECTION OBSERVER - SECTION REVEAL & COUNTERS
       ---------------------------------------------------------------------- */
    const revealSections = document.querySelectorAll('.reveal-section');
    const statNumbers = document.querySelectorAll('.stat-number');
    let countersTriggered = false;

    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('revealed');
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.15 });

    revealSections.forEach(sec => revealObserver.observe(sec));

    // Stats Counter Observer
    const heroStatsElem = document.querySelector('.hero-stats');
    if (heroStatsElem) {
        const statsObserver = new IntersectionObserver((entries) => {
            if (entries[0].isIntersecting && !countersTriggered) {
                countersTriggered = true;
                statNumbers.forEach(counter => {
                    const target = +counter.getAttribute('data-target');
                    let count = 0;
                    const speed = target / 30;
                    
                    const updateCount = () => {
                        count += speed;
                        if (count < target) {
                            counter.innerText = Math.ceil(count);
                            setTimeout(updateCount, 35);
                        } else {
                            counter.innerText = target;
                        }
                    };
                    updateCount();
                });
            }
        }, { threshold: 0.5 });
        statsObserver.observe(heroStatsElem);
    }

    /* ----------------------------------------------------------------------
       7. PROJECT CATEGORY FILTERING
       ---------------------------------------------------------------------- */
    const filterBtns = document.querySelectorAll('.filter-btn');
    const projectCards = document.querySelectorAll('.project-card');

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const filter = btn.getAttribute('data-filter');

            projectCards.forEach(card => {
                const category = card.getAttribute('data-category');
                if (filter === 'all' || category === filter) {
                    card.classList.remove('hide');
                    card.style.animation = 'fadeIn 0.5s ease forwards';
                } else {
                    card.classList.add('hide');
                }
            });
        });
    });

    /* ----------------------------------------------------------------------
       8. PROJECT DETAILS MODAL OVERVIEW
       ---------------------------------------------------------------------- */
    const projectModal = document.getElementById('project-modal');
    const modalClose = document.getElementById('modal-close');
    const modalBody = document.getElementById('modal-body');
    const modalOverlay = projectModal ? projectModal.querySelector('.modal-overlay') : null;

    const projectData = {
        bank: {
            title: "Bank Marketing Campaign Prediction",
            badge: "90% Accuracy (Random Forest)",
            image: "assets/images/project-bank.jpg",
            desc: "Predicting customer subscription behavior to term deposits using historical telemarketing data. Feature selection, class imbalance handling, model comparison (Logistic Regression, Decision Tree, Random Forest, SVC).",
            details: [
                "Dataset: Direct marketing campaigns of a European banking institution.",
                "Top Model: Random Forest Classifier achieving 90% accuracy & high F1-score.",
                "Key Features: Age, Duration, Campaign Frequency, Poutcome, Economic Indices.",
                "Business Impact: Optimizes bank call center resource allocation by 35%."
            ],
            tech: ["Python", "Scikit-learn", "Random Forest", "Pandas", "Matplotlib", "Seaborn"]
        },
        amazon: {
            title: "Amazon Sales Analysis & Prediction",
            badge: "99% R² Score (Gradient Boosting)",
            image: "assets/images/project-amazon.jpg",
            desc: "In-depth exploratory data analysis (EDA), cleaning, and regression forecasting for Amazon sales performance and pricing trends.",
            details: [
                "Data Preprocessing: Outlier removal, missing value imputation, categorical encoding.",
                "Model: Gradient Boosting Regressor tuned via Grid Search.",
                "Performance: Outstanding R² Score of 0.99 with minimal Mean Absolute Error.",
                "Visualizations: Distribution plots, correlation heatmaps, feature importance rankings."
            ],
            tech: ["Python", "Gradient Boosting", "Pandas", "NumPy", "Seaborn", "Matplotlib"]
        },
        sign: {
            title: "Real-Time Sign Language Recognition",
            badge: "Real-Time Computer Vision",
            image: "assets/images/project-sign.jpg",
            desc: "Computer Vision application recognizing British Sign Language gestures from direct camera feeds using deep Convolutional Neural Networks.",
            details: [
                "Architecture: Multi-layer Convolutional Neural Network (CNN) trained on custom dataset.",
                "Pipeline: OpenCV video stream capture -> Bounding box extraction -> CNN inference.",
                "Latency: Real-time processing at 30+ FPS with visual text bounding boxes.",
                "Accessibility Impact: Facilitates seamless communication for deaf/hard-of-hearing communities."
            ],
            tech: ["TensorFlow", "Keras", "OpenCV", "CNN Architecture", "Python"]
        },
        rag: {
            title: "AI Quiz Generator using RAG",
            badge: "Google Gemini & RAG Platform",
            image: "assets/images/project-rag.jpg",
            desc: "Interactive quiz platform using Retrieval-Augmented Generation (RAG) and Google Gemini to automatically digest multi-format documents and generate targeted custom quizzes.",
            details: [
                "Supported Formats: PDF (PyMuPDF), DOCX (python-docx), PPTX (python-pptx), TXT, and Images (EasyOCR).",
                "Vector Store: ChromaDB vector database with HuggingFace embeddings.",
                "LLM Integration: Google Gemini via LangChain framework.",
                "UI: Clean interactive interface powered by Gradio."
            ],
            tech: ["Google Gemini", "LangChain", "HuggingFace Embeddings", "ChromaDB", "EasyOCR", "Gradio", "PyMuPDF"]
        }
    };

    document.querySelectorAll('.project-demo-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const key = btn.getAttribute('data-project');
            const data = projectData[key];

            if (data && projectModal && modalBody) {
                modalBody.innerHTML = `
                    <div class="project-modal-header">
                        <img src="${data.image}" alt="${data.title}" style="width:100%; height:220px; object-fit:cover; border-radius:var(--radius-sm); margin-bottom:1rem;">
                        <span class="project-category-tag">${data.badge}</span>
                        <h2 style="font-size:1.6rem; font-weight:800; margin:0.5rem 0;">${data.title}</h2>
                    </div>
                    <p style="color:var(--text-secondary); margin-bottom:1.25rem;">${data.desc}</p>
                    <div style="background:var(--bg-secondary); padding:1rem; border-radius:var(--radius-sm); margin-bottom:1.25rem;">
                        <h4 style="color:var(--emerald-primary); margin-bottom:0.5rem;"><i class="fa-solid fa-list-check"></i> Project Highlights</h4>
                        <ul style="padding-left:1.2rem; color:var(--text-secondary); font-size:0.9rem; line-height:1.7;">
                            ${data.details.map(d => `<li>${d}</li>`).join('')}
                        </ul>
                    </div>
                    <div style="margin-bottom:1.5rem;">
                        <h4 style="font-size:0.9rem; color:var(--text-muted); margin-bottom:0.5rem;">Technologies Used:</h4>
                        <div class="project-tech-stack">
                            ${data.tech.map(t => `<span class="tech-chip">${t}</span>`).join('')}
                        </div>
                    </div>
                    <div style="display:flex; gap:1rem;">
                        <a href="https://github.com/ahmedalii53" target="_blank" rel="noopener" class="btn btn-primary btn-block">
                            <i class="fa-brands fa-github"></i> View Repository
                        </a>
                    </div>
                `;
                projectModal.classList.add('active');
            }
        });
    });

    if (modalClose) {
        modalClose.addEventListener('click', () => projectModal.classList.remove('active'));
    }
    if (modalOverlay) {
        modalOverlay.addEventListener('click', () => projectModal.classList.remove('active'));
    }

    /* ----------------------------------------------------------------------
       9. CV DOWNLOAD MODAL
       ---------------------------------------------------------------------- */
    const cvBtn = document.getElementById('cv-download-btn');
    const cvModal = document.getElementById('cv-modal');
    const cvModalClose = document.getElementById('cv-modal-close');
    const cvPreviewBtn = document.getElementById('cv-preview-btn');

    if (cvBtn && cvModal) {
        cvBtn.addEventListener('click', () => cvModal.classList.add('active'));
    }
    if (cvModalClose && cvModal) {
        cvModalClose.addEventListener('click', () => cvModal.classList.remove('active'));
        cvModal.querySelector('.modal-overlay').addEventListener('click', () => cvModal.classList.remove('active'));
    }
    if (cvPreviewBtn) {
        cvPreviewBtn.addEventListener('click', () => {
            cvModal.classList.remove('active');
            const aboutSec = document.getElementById('about');
            if (aboutSec) aboutSec.scrollIntoView({ behavior: 'smooth' });
            showToast('Showing resume overview section', 'info');
        });
    }

    /* ----------------------------------------------------------------------
       10. CONTACT FORM VALIDATION & SUBMISSION
       ---------------------------------------------------------------------- */
    const contactForm = document.getElementById('contact-form');
    const submitBtn = document.getElementById('form-submit-btn');

    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();

            const name = document.getElementById('name').value.trim();
            const email = document.getElementById('email').value.trim();
            const message = document.getElementById('message').value.trim();

            if (!name || !email || !message) {
                showToast('Please fill in all required fields (*)', 'error');
                return;
            }

            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(email)) {
                showToast('Please enter a valid email address', 'error');
                return;
            }

            // Simulate sending progress
            const originalText = submitBtn.innerHTML;
            submitBtn.disabled = true;
            submitBtn.innerHTML = `<span>Sending...</span> <i class="fa-solid fa-spinner fa-spin"></i>`;

            setTimeout(() => {
                submitBtn.disabled = false;
                submitBtn.innerHTML = originalText;
                contactForm.reset();
                showToast('Thank you! Your message has been sent to Ahmed Ali Helmy.', 'success');
            }, 1200);
        });
    }

    /* ----------------------------------------------------------------------
       11. COPY TO CLIPBOARD FUNCTIONALITY
       ---------------------------------------------------------------------- */
    document.querySelectorAll('.copy-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const textToCopy = btn.getAttribute('data-copy');
            if (textToCopy) {
                navigator.clipboard.writeText(textToCopy).then(() => {
                    showToast(`Copied "${textToCopy}" to clipboard!`, 'success');
                }).catch(() => {
                    showToast('Failed to copy', 'error');
                });
            }
        });
    });

    /* ----------------------------------------------------------------------
       12. TOAST NOTIFICATION UTILITY
       ---------------------------------------------------------------------- */
    function showToast(message, type = 'success') {
        const container = document.getElementById('toast-container');
        if (!container) return;

        const toast = document.createElement('div');
        toast.className = `toast ${type}`;

        const iconClass = type === 'success' 
            ? 'fa-circle-check' 
            : type === 'error' ? 'fa-triangle-exclamation' : 'fa-info-circle';

        toast.innerHTML = `
            <i class="fa-solid ${iconClass}"></i>
            <span>${message}</span>
        `;

        container.appendChild(toast);

        setTimeout(() => {
            toast.style.opacity = '0';
            toast.style.transform = 'translateX(-30px)';
            setTimeout(() => toast.remove(), 400);
        }, 3500);
    }
});
