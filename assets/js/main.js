/**
 * Main Javascript Controller
 * Owner: Vaishnavi S
 * Handles interactive components, animations, and modals
 */

document.addEventListener('DOMContentLoaded', () => {
    // 1. Mobile Menu Toggler
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');

    if (hamburger && navMenu) {
        hamburger.addEventListener('click', () => {
            hamburger.classList.toggle('open');
            navMenu.classList.toggle('open');
        });

        // Close menu on link click
        const navLinks = document.querySelectorAll('.nav-link');
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                hamburger.classList.remove('open');
                navMenu.classList.remove('open');
            });
        });
    }

    // 2. Header scroll shadow transition
    const header = document.querySelector('header');
    if (header) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 50) {
                header.classList.add('scrolled');
            } else {
                header.classList.remove('scrolled');
            }
        });
    }

    // 3. Scroll to Top Button
    const scrollTopBtn = document.querySelector('.scroll-top-btn');
    if (scrollTopBtn) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 300) {
                scrollTopBtn.classList.add('visible');
            } else {
                scrollTopBtn.classList.remove('visible');
            }
        });

        scrollTopBtn.addEventListener('click', () => {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }

    // 4. Typewriter Typing Effect (Home page)
    const typewriterElement = document.querySelector('.typewriter-text');
    if (typewriterElement) {
        const phrases = ["BCA Student", "Python Programmer", "C# Enthusiast", "Web Developer"];
        let phraseIndex = 0;
        let charIndex = 0;
        let isDeleting = false;
        let typeSpeed = 100;

        function type() {
            const currentPhrase = phrases[phraseIndex];
            
            if (isDeleting) {
                typewriterElement.textContent = currentPhrase.substring(0, charIndex - 1);
                charIndex--;
                typeSpeed = 50; // faster deletion
            } else {
                typewriterElement.textContent = currentPhrase.substring(0, charIndex + 1);
                charIndex++;
                typeSpeed = 150; // typing speed
            }

            if (!isDeleting && charIndex === currentPhrase.length) {
                typeSpeed = 2000; // pause at peak
                isDeleting = true;
            } else if (isDeleting && charIndex === 0) {
                isDeleting = false;
                phraseIndex = (phraseIndex + 1) % phrases.length;
                typeSpeed = 500; // pause before typing next
            }

            setTimeout(type, typeSpeed);
        }

        setTimeout(type, 1000);
    }

    // 5. Scroll Intersection Observer for Timeline Items (Education)
    const timelineItems = document.querySelectorAll('.timeline-item');
    if (timelineItems.length > 0) {
        const observerOptions = {
            threshold: 0.15,
            rootMargin: '0px 0px -50px 0px'
        };

        const timelineObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                    // Once visible, stop tracking this item
                    observer.unobserve(entry.target);
                }
            });
        }, observerOptions);

        timelineItems.forEach(item => {
            timelineObserver.observe(item);
        });
    }

    // 6. Project Cards Filter Mechanism
    const filterButtons = document.querySelectorAll('.filter-btn');
    const projectCards = document.querySelectorAll('.project-card-wrapper');

    if (filterButtons.length > 0 && projectCards.length > 0) {
        filterButtons.forEach(btn => {
            btn.addEventListener('click', () => {
                // Remove active class from all buttons, add to current
                filterButtons.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');

                const filter = btn.getAttribute('data-filter');

                projectCards.forEach(card => {
                    if (filter === 'all') {
                        card.style.display = 'block';
                        // Add fade-in transition
                        card.style.animation = 'fadeIn 0.5s ease forwards';
                    } else if (card.getAttribute('data-category') === filter) {
                        card.style.display = 'block';
                        card.style.animation = 'fadeIn 0.5s ease forwards';
                    } else {
                        card.style.display = 'none';
                    }
                });
            });
        });
    }

    // 7. Dynamic Project Details Modals
    const viewDetailBtns = document.querySelectorAll('.btn-view-details');
    const modalOverlay = document.getElementById('project-modal');
    const modalCloseBtn = document.querySelector('.modal-close-btn');

    if (viewDetailBtns.length > 0 && modalOverlay && modalCloseBtn) {
        const modalTitle = modalOverlay.querySelector('.modal-title');
        const modalTag = modalOverlay.querySelector('.modal-header-tag');
        const modalDesc = modalOverlay.querySelector('.modal-desc');
        const modalFeatures = modalOverlay.querySelector('.modal-features');
        const modalTech = modalOverlay.querySelector('.modal-tech');
        const modalGithub = modalOverlay.querySelector('.modal-btn-github');
        const modalDemo = modalOverlay.querySelector('.modal-btn-demo');

        // Project details data lookup table
        const projectData = {
            'python-auto': {
                tag: 'Python Programming',
                title: 'Data Analyzer & Automation Engine',
                desc: 'A robust desktop command-line tool and automation utility written in Python. It handles bulk file organization, parses text streams, calculates metrics, and automates manual Excel workflows for administrative work.',
                features: '<li>Automated CSV/Excel cell parsing and mathematical computations</li><li>Multi-threaded batch file renaming and organization system</li><li>Custom logger and email alert notifier integration</li>',
                tech: '<span class="tech-badge">Python</span><span class="tech-badge">Pandas</span><span class="tech-badge">OpenPyXL</span><span class="tech-badge">OS module</span>',
                github: '#',
                demo: '#'
            },
            'csharp-db': {
                tag: 'C# / .NET',
                title: 'Desktop Database Admin Console',
                desc: 'An enterprise-grade WinForms GUI admin system connected to a local database. It provides full CRUD operations, generates dynamic printable reports, and features high-fidelity grid layouts.',
                features: '<li>Robust SQL Server Integration with ADO.NET</li><li>Dynamic report extraction (PDF/Excel exports)</li><li>Secure role-based login screen with salted passwords</li>',
                tech: '<span class="tech-badge">C#</span><span class="tech-badge">.NET Framework</span><span class="tech-badge">SQL Server</span><span class="tech-badge">ADO.NET</span>',
                github: '#',
                demo: '#'
            },
            'web-portal': {
                tag: 'Web Development',
                title: 'Interactive Student Analytics Portal',
                desc: 'A gorgeous frontend responsive web application featuring custom CSS grid layouts, smooth CSS glassmorphism, dynamic data tables, and client-side graphing visuals.',
                features: '<li>Responsive layout using flexbox/grid for mobile/tablet optimization</li><li>Interactive dynamic search bars and score filters</li><li>Local storage persistent state tracker</li>',
                tech: '<span class="tech-badge">HTML5</span><span class="tech-badge">Vanilla CSS</span><span class="tech-badge">Vanilla JS</span><span class="tech-badge">SVG graphics</span>',
                github: '#',
                demo: '#'
            },
            'cpp-ds': {
                tag: 'Data Structures',
                title: 'Binary Tree & Array Visualizer',
                desc: 'An educational C/C++ desktop software showing dynamic animations of basic data structures. It assists computer science students in visualizing recursion, list node tracking, and sorting runs.',
                features: '<li>Visual representation of Node insertion and deletion algorithms</li><li>Real-time graphical step-by-step sorting run tracker</li><li>Console-based execution debugger screen</li>',
                tech: '<span class="tech-badge">C Language</span><span class="tech-badge">C++</span><span class="tech-badge">Pointers</span><span class="tech-badge">Graphics.h</span>',
                github: '#',
                demo: '#'
            }
        };

        viewDetailBtns.forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.preventDefault();
                const pId = btn.getAttribute('data-project');
                const data = projectData[pId];

                if (data) {
                    modalTag.textContent = data.tag;
                    modalTitle.textContent = data.title;
                    modalDesc.textContent = data.desc;
                    modalFeatures.innerHTML = data.features;
                    modalTech.innerHTML = data.tech;
                    modalGithub.setAttribute('href', data.github);
                    modalDemo.setAttribute('href', data.demo);

                    modalOverlay.classList.add('active');
                    document.body.style.overflow = 'hidden'; // stop scroll
                }
            });
        });

        // Close modal triggers
        modalCloseBtn.addEventListener('click', closeModal);
        modalOverlay.addEventListener('click', (e) => {
            if (e.target === modalOverlay) closeModal();
        });

        function closeModal() {
            modalOverlay.classList.remove('active');
            document.body.style.overflow = 'auto'; // restore scroll
        }
    }

    // 8. Certificate Viewer Modals
    const viewCertBtns = document.querySelectorAll('.btn-view-certificate');
    const certOverlay = document.getElementById('cert-modal');
    const certCloseBtn = certOverlay ? certOverlay.querySelector('.modal-close-btn') : null;

    if (viewCertBtns.length > 0 && certOverlay && certCloseBtn) {
        const certImage = certOverlay.querySelector('.cert-preview-img');
        const certTitle = certOverlay.querySelector('.modal-title');
        const certIssuer = certOverlay.querySelector('.cert-modal-issuer');

        viewCertBtns.forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.preventDefault();
                const cTitle = btn.getAttribute('data-cert-title');
                const cIssuer = btn.getAttribute('data-cert-issuer');
                const cImgSrc = btn.getAttribute('data-cert-img') || 'https://images.unsplash.com/photo-1589330694653-ded6df03f754?w=800&auto=format&fit=crop&q=60';

                certTitle.textContent = cTitle;
                certIssuer.textContent = cIssuer;
                certImage.setAttribute('src', cImgSrc);

                certOverlay.classList.add('active');
                document.body.style.overflow = 'hidden';
            });
        });

        certCloseBtn.addEventListener('click', closeCertModal);
        certOverlay.addEventListener('click', (e) => {
            if (e.target === certOverlay) closeCertModal();
        });

        function closeCertModal() {
            certOverlay.classList.remove('active');
            document.body.style.overflow = 'auto';
        }
    }

    // 9. Contact Form Simulation & Toast Success Trigger
    const contactForm = document.getElementById('portfolio-contact-form');
    const toast = document.getElementById('toast-success');

    if (contactForm && toast) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault(); // prevent actual page reload

            // Trigger Toast Message
            toast.classList.add('active');

            // Reset Form Fields
            contactForm.reset();

            // Slide Toast Out after 4 seconds
            setTimeout(() => {
                toast.classList.remove('active');
            }, 4000);
        });
    }
});
