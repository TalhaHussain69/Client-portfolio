/**
 * Nosheen Yousaf — Premium 3D Animated UI/UX Designer Portfolio Script
 * Features: Dynamic Typing Animation, Interactive Particles Engine with Mouse Repulsion,
 * Subtle Mouse Parallax Engine, ScrollSpy Navigation, and Mobile Drawer.
 */

document.addEventListener('DOMContentLoaded', () => {

    /* ==========================================================================
     DARK / LIGHT THEME TOGGLE
     ========================================================================== */

  const themeToggle = document.getElementById('theme-toggle');
  const themeIcon = themeToggle
    ? themeToggle.querySelector('.theme-icon')
    : null;

  // Load saved theme
  const savedTheme = localStorage.getItem('nosheen-theme');

  if (savedTheme === 'dark') {
    document.documentElement.classList.add('dark-mode');

    if (themeToggle) {
      themeToggle.setAttribute('aria-pressed', 'true');
      themeToggle.setAttribute('aria-label', 'Switch to light mode');
    }

    if (themeIcon) {
      themeIcon.classList.remove('fa-moon');
      themeIcon.classList.add('fa-sun');
    }
  }


  // Theme toggle click
  if (themeToggle) {

    themeToggle.addEventListener('click', () => {

      const isDark =
        document.documentElement.classList.toggle('dark-mode');

      // Save user preference
      localStorage.setItem(
        'nosheen-theme',
        isDark ? 'dark' : 'light'
      );

      // Update accessibility state
      themeToggle.setAttribute(
        'aria-pressed',
        isDark ? 'true' : 'false'
      );

      themeToggle.setAttribute(
        'aria-label',
        isDark
          ? 'Switch to light mode'
          : 'Switch to dark mode'
      );

      // Animate icon
      if (themeIcon) {

        themeIcon.style.transform = 'rotate(180deg)';

        setTimeout(() => {

          themeIcon.classList.toggle(
            'fa-moon',
            !isDark
          );

          themeIcon.classList.toggle(
            'fa-sun',
            isDark
          );

          themeIcon.style.transform = 'rotate(0deg)';

        }, 180);

      }

    });

  }

  /* ==========================================================================
     1. TYPING TEXT ANIMATION ENGINE
     ========================================================================== */
  const phrases = [
    "design intuitive experiences",
    "create clean interfaces",
    "craft meaningful experiences",
    "design modern mobile apps"
  ];

  const typingTextEl = document.getElementById('typing-text');
  let phraseIndex = 0;
  let charIndex = 0;
  let isDeleting = false;
  let typingSpeed = 80;

  function typeLoop() {
    const currentPhrase = phrases[phraseIndex];
    
    if (isDeleting) {
      charIndex--;
      typingSpeed = 40;
    } else {
      charIndex++;
      typingSpeed = 80;
    }

    if (typingTextEl) {
      typingTextEl.textContent = currentPhrase.substring(0, charIndex);
    }

    // Pause when phrase fully typed
    if (!isDeleting && charIndex === currentPhrase.length) {
      typingSpeed = 2000; // Pause 2 seconds
      isDeleting = true;
    } 
    // Switch to next phrase when deleted
    else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      phraseIndex = (phraseIndex + 1) % phrases.length;
      typingSpeed = 400; // Brief pause before typing next
    }

    setTimeout(typeLoop, typingSpeed);
  }

  // Start typing animation
  if (typingTextEl) {
    setTimeout(typeLoop, 800);
  }


  /* ==========================================================================
     2. INTERACTIVE PARTICLES CANVAS WITH MOUSE REPULSION
     ========================================================================== */
  const canvas = document.getElementById('particles-canvas');
  if (canvas) {
    const ctx = canvas.getContext('2d');
    let width = canvas.width = window.innerWidth;
    let height = canvas.height = window.innerHeight;

    let particles = [];
    const particleCount = Math.min(Math.floor(width / 25), 45);

    const mouse = {
      x: null,
      y: null,
      radius: 120
    };

    window.addEventListener('mousemove', (e) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    });

    window.addEventListener('mouseleave', () => {
      mouse.x = null;
      mouse.y = null;
    });

    window.addEventListener('resize', () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
      initParticles();
    });

    class Particle {
      constructor() {
        this.x = Math.random() * width;
        this.y = Math.random() * height;
        this.size = Math.random() * 3 + 1;
        this.vx = (Math.random() - 0.5) * 0.5;
        this.vy = (Math.random() - 0.5) * 0.5;
        this.opacity = Math.random() * 0.4 + 0.15;
      }

      draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(15, 157, 168, ${this.opacity})`;
        ctx.fill();
      }

      update() {
        this.x += this.vx;
        this.y += this.vy;

        if (this.x < 0) this.x = width;
        if (this.x > width) this.x = 0;
        if (this.y < 0) this.y = height;
        if (this.y > height) this.y = 0;

        // Mouse Repulsion Effect
        if (mouse.x !== null && mouse.y !== null) {
          let dx = mouse.x - this.x;
          let dy = mouse.y - this.y;
          let distance = Math.sqrt(dx * dx + dy * dy);

          if (distance < mouse.radius) {
            let forceDirectionX = dx / distance;
            let forceDirectionY = dy / distance;
            let maxDistance = mouse.radius;
            let force = (maxDistance - distance) / maxDistance;
            let directionX = forceDirectionX * force * 3.5;
            let directionY = forceDirectionY * force * 3.5;

            this.x -= directionX;
            this.y -= directionY;
          }
        }
      }
    }

    function initParticles() {
      particles = [];
      for (let i = 0; i < particleCount; i++) {
        particles.push(new Particle());
      }
    }

    function animateParticles() {
      ctx.clearRect(0, 0, width, height);
      particles.forEach(p => {
        p.update();
        p.draw();
      });
      requestAnimationFrame(animateParticles);
    }

    initParticles();
    animateParticles();
  }


  /* ==========================================================================
     3. FLOATING TEAL ORBS 3D ATMOSPHERE & PARALLAX ENGINE (BACKGROUND ONLY)
     ========================================================================== */
  const characterWrap = document.getElementById('parallax-character');
  const aboutImgWrap = document.getElementById('parallax-about-img');
  const heroOrbsContainer = document.getElementById('hero-orbs-layer');
  const heroVisualArea = document.querySelector('.hero-visual');


  /* ==========================================================================
   ABOUT PROFILE — INTERACTIVE IMAGE REVEAL
   ========================================================================== */

const profileReveal =
    document.querySelector('.profile-hover-reveal');

const profileGlow =
    document.querySelector('.profile-reveal-glow');


if (aboutImgWrap && profileReveal) {

    /* --------------------------------------------------------------
       Mouse enters profile image
       -------------------------------------------------------------- */

    aboutImgWrap.addEventListener('mouseenter', () => {

        /* Disable effect on mobile / touch devices */

        if (
            window.innerWidth <= 768 ||
            window.matchMedia('(hover: none)').matches
        ) {
            return;
        }


        /* Activate reveal */

        aboutImgWrap.classList.add(
            'is-revealing'
        );


        /* Reveal size */

        profileReveal.style.setProperty(
            '--reveal-size',
            '115px'
        );


        /* Glow size */

        if (profileGlow) {

            profileGlow.style.width =
                '230px';

            profileGlow.style.height =
                '230px';

        }

    });


    /* --------------------------------------------------------------
       Mouse moves over profile image
       -------------------------------------------------------------- */

    aboutImgWrap.addEventListener('mousemove', (event) => {

        /* Disable effect on mobile / touch devices */

        if (
            window.innerWidth <= 768 ||
            window.matchMedia('(hover: none)').matches
        ) {
            return;
        }


        /* Get image position and size */

        const rect =
            aboutImgWrap.getBoundingClientRect();


        /* Mouse position inside image */

        const x =
            event.clientX - rect.left;

        const y =
            event.clientY - rect.top;


        /* Convert mouse position to percentage */

        const xPercent =
            Math.max(
                0,
                Math.min(
                    100,
                    (x / rect.width) * 100
                )
            );


        const yPercent =
            Math.max(
                0,
                Math.min(
                    100,
                    (y / rect.height) * 100
                )
            );


        /* Move reveal mask */

        profileReveal.style.setProperty(
            '--mx',
            `${xPercent}%`
        );

        profileReveal.style.setProperty(
            '--my',
            `${yPercent}%`
        );


        /* Move soft glow with cursor */

        if (profileGlow) {

            profileGlow.style.left =
                `${x}px`;

            profileGlow.style.top =
                `${y}px`;

        }

    });


    /* --------------------------------------------------------------
       Mouse leaves profile image
       -------------------------------------------------------------- */

    aboutImgWrap.addEventListener('mouseleave', () => {

        /* Remove active state */

        aboutImgWrap.classList.remove(
            'is-revealing'
        );


        /* Hide reveal */

        profileReveal.style.setProperty(
            '--reveal-size',
            '0px'
        );


        /* Hide glow */

        if (profileGlow) {

            profileGlow.style.width =
                '0px';

            profileGlow.style.height =
                '0px';

        }

    });

}



  let heroOrbs = [];
  const heroOrbCount = window.innerWidth <= 768 ? 8 : 12;

  if (heroOrbsContainer) {
    heroOrbsContainer.innerHTML = '';
    const containerSize = 480;

    for (let i = 0; i < heroOrbCount; i++) {
      const orb = document.createElement('div');
      orb.className = 'hero-orb-dot';

      // 3 Visual Depth Layers (0 = Background, 1 = Middle, 2 = Foreground)
      const layer = i % 3;
      let size, opacity, color, glow;

      if (layer === 0) {
        // BACKGROUND: Tiny dim teal dots moving slowly
        size = Math.random() * 2 + 3; // 3 - 5px
        opacity = Math.random() * 0.15 + 0.2;
        color = '#0F9DA8';
        glow = '0 0 6px rgba(15, 157, 168, 0.25)';
      } else if (layer === 1) {
        // MIDDLE: Medium teal glowing orbs
        size = Math.random() * 3 + 6; // 6 - 9px
        opacity = Math.random() * 0.25 + 0.45;
        color = '#14B8A6';
        glow = '0 0 14px rgba(20, 184, 166, 0.45)';
      } else {
        // FOREGROUND: 2-3 slightly brighter particles
        size = Math.random() * 3 + 9; // 9 - 12px
        opacity = Math.random() * 0.2 + 0.65;
        color = '#2DD4BF';
        glow = '0 0 20px rgba(45, 212, 191, 0.65)';
      }

      // Organic Spatial Distribution Around Character
      const angle = (i / heroOrbCount) * Math.PI * 2 + (Math.random() - 0.5) * 0.8;
      const radius = Math.random() * 90 + 120; // 120px to 210px from center
      const centerX = containerSize / 2;
      const centerY = containerSize / 2;
      const baseX = centerX + Math.cos(angle) * radius;
      const baseY = centerY + Math.sin(angle) * radius;

      orb.style.width = `${size.toFixed(1)}px`;
      orb.style.height = `${size.toFixed(1)}px`;
      orb.style.background = color;
      orb.style.opacity = opacity.toFixed(2);
      orb.style.boxShadow = glow;
      orb.style.left = `${baseX.toFixed(1)}px`;
      orb.style.top = `${baseY.toFixed(1)}px`;

      heroOrbsContainer.appendChild(orb);

      heroOrbs.push({
        element: orb,
        baseX: baseX,
        baseY: baseY,
        layer: layer,
        parallaxFactor: (layer + 1) * 6, // Background=6px, Mid=12px, Foreground=18px
        speed: (3 - layer) * 0.0012,
        phase: Math.random() * Math.PI * 2,
        driftRadiusX: Math.random() * 14 + 8,
        driftRadiusY: Math.random() * 14 + 8
      });
    }
  }

  let mouseX = 0;
  let mouseY = 0;
  let targetX = 0;
  let targetY = 0;

  window.addEventListener('mousemove', (e) => {
    if (window.innerWidth <= 768 || window.matchMedia('(hover: none)').matches) return;
    targetX = (e.clientX - window.innerWidth / 2) / (window.innerWidth / 2);
    targetY = (e.clientY - window.innerHeight / 2) / (window.innerHeight / 2);
  });

  function updateParallax() {
    mouseX += (targetX - mouseX) * 0.06;
    mouseY += (targetY - mouseY) * 0.06;

    /* About image parallax — desktop/tablet only */
    if (window.innerWidth > 768) {

        if (aboutImgWrap) {
            const aboutX = mouseX * 7;
            const aboutY = mouseY * 7;

            aboutImgWrap.style.transform =
                `translate3d(${aboutX}px, ${aboutY}px, 0)`;
        }

    } else {

        /* Reset transform on mobile */
        if (aboutImgWrap) {
            aboutImgWrap.style.transform =
                'translate3d(0, 0, 0)';
        }
    }

    /* Animate floating hero orbs */
    const time = Date.now() * 0.001;

    heroOrbs.forEach(orb => {

        orb.phase += orb.speed;

        const floatX =
            Math.cos(orb.phase + time) *
            orb.driftRadiusX;

        const floatY =
            Math.sin(orb.phase * 0.85 + time) *
            orb.driftRadiusY;

        const scale =
            1 +
            Math.sin(orb.phase + time * 1.5) *
            0.12;

        /* Mouse parallax */
        const mouseParaX =
            mouseX * orb.parallaxFactor;

        const mouseParaY =
            mouseY * orb.parallaxFactor;

        const totalX =
            floatX + mouseParaX;

        const totalY =
            floatY + mouseParaY;

        orb.element.style.transform =
            `translate3d(
                ${totalX.toFixed(1)}px,
                ${totalY.toFixed(1)}px,
                0
            ) scale(${scale.toFixed(2)})`;
    });

    requestAnimationFrame(updateParallax);
}

  // Target Hover Interaction ONLY for Hero Character Image
  const heroCharacterImg = document.getElementById('hero-character-img');

  if (characterWrap && heroCharacterImg) {
    characterWrap.addEventListener('mouseenter', () => {
      if (window.innerWidth <= 768 || window.matchMedia('(hover: none)').matches) return;
      characterWrap.classList.add('is-hovered');
    });

    characterWrap.addEventListener('mousemove', (e) => {
      if (window.innerWidth <= 768 || window.matchMedia('(hover: none)').matches) return;
      const rect = characterWrap.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;

      // Extremely subtle 3D tilt (max rotation ~3.5deg) and gentle lift (-7px) + scale (1.02)
      const rotateY = ((x / (rect.width / 2)) * 3.5).toFixed(2);
      const rotateX = (-(y / (rect.height / 2)) * 3.5).toFixed(2);

      heroCharacterImg.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-7px) scale(1.02)`;
    });

    characterWrap.addEventListener('mouseleave', () => {
      characterWrap.classList.remove('is-hovered');
      heroCharacterImg.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0px) scale(1)';
    });
  }

  updateParallax();


  /* ==========================================================================
     4. NAVBAR SCROLLSPY & ACTIVE HIGHLIGHT
     ========================================================================== */
  const navbarHeader = document.getElementById('navbar');
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link');
  const mobileNavLinks = document.querySelectorAll('.mobile-nav-link');

  window.addEventListener('scroll', () => {
    const scrollY = window.pageYOffset;

    if (scrollY > 40) {
      navbarHeader.classList.add('scrolled');
    } else {
      navbarHeader.classList.remove('scrolled');
    }

    sections.forEach(current => {
      const sectionHeight = current.offsetHeight;
      const sectionTop = current.offsetTop - 120;
      const sectionId = current.getAttribute('id');

      if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
        navLinks.forEach(link => {
          link.classList.remove('active');
          if (link.getAttribute('href') === `#${sectionId}`) {
            link.classList.add('active');
          }
        });

        mobileNavLinks.forEach(link => {
          link.classList.remove('active');
          if (link.getAttribute('href') === `#${sectionId}`) {
            link.classList.add('active');
          }
        });
      }
    });
  });


  /* ==========================================================================
     5. MOBILE NAVIGATION DRAWER
     ========================================================================== */
  const mobileToggle = document.getElementById('mobile-toggle');
  const mobileDrawer = document.getElementById('mobile-drawer');

  if (mobileToggle && mobileDrawer) {
    mobileToggle.addEventListener('click', () => {
      mobileDrawer.classList.toggle('active');
      const icon = mobileToggle.querySelector('i');
      if (icon) {
        if (mobileDrawer.classList.contains('active')) {
          icon.className = 'fa-solid fa-xmark';
        } else {
          icon.className = 'fa-solid fa-bars';
        }
      }
    });

    const allMobileLinks = document.querySelectorAll('.mobile-nav-link, .mobile-cta-btn');
    allMobileLinks.forEach(link => {
      link.addEventListener('click', () => {
        mobileDrawer.classList.remove('active');
        const icon = mobileToggle.querySelector('i');
        if (icon) icon.className = 'fa-solid fa-bars';
      });
    });
  }


  /* ==========================================================================
     6. SCROLL REVEAL ANIMATION ENGINE (INTERSECTION OBSERVER)
     ========================================================================== */
  const revealElements = document.querySelectorAll('.reveal-fade-up, .reveal-card');

  if ('IntersectionObserver' in window && revealElements.length > 0) {
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed');
          observer.unobserve(entry.target);
        }
      });
    }, {
      root: null,
      threshold: 0.1,
      rootMargin: "0px 0px -30px 0px"
    });

    revealElements.forEach(el => revealObserver.observe(el));
  } else {
    revealElements.forEach(el => el.classList.add('revealed'));
  }


  /* ==========================================================================
     7. MY EXPERTISE SECTION — SKILL CARDS STAGGER ANIMATION ENGINE
     ========================================================================== */
  const expertiseCards = document.querySelectorAll('.expertise-skill-card');

  if (expertiseCards.length > 0) {
    expertiseCards.forEach((card, idx) => {
      card.style.setProperty('--delay', `${(idx * 0.08 + 0.1).toFixed(2)}s`);
    });
  }


  /* ==========================================================================
     8. PROJECTS SECTION — EDITORIAL 3D SMARTPHONE & SWITCHER ENGINE
     ========================================================================== */
  
  /* ==========================================================================
     8. PROJECTS REGISTRY & DYNAMIC RENDERING (SINGLE SOURCE OF TRUTH)
     ========================================================================== */

  const projectsData = [
    {
      id: "01",
      number: "01",
      featured: true,
      title: "Care Clinic",
      category: "Healthcare Website Design",
      shortDescription: "A healthcare website design built around trust, clarity and easy appointment booking.",
      image: "assets/careclinic_cover.jpg",
      heroImage: "assets/careclinic_full.jpg",
      fit: true,
      alt: "Care Clinic website UI preview",
      tags: ["UI Design", "Healthcare", "Website"],
      numberTag: "01 / CASE STUDY",
      overview: "Care Clinic is a healthcare website designed around trust, clarity and easy booking. It presents medical services, specialist doctors and the reasons patients trust the clinic, with a Book Appointment action up front.",
      role: "UI/UX Designer",
      tools: "Figma",
      type: "Website Design",
      focus: "Trust, clarity & easy booking",
      story1Title: "01 — Home & Trust Statistics",
      story1Desc: "A clear hero with Book Appointment and Our Services actions, followed by experience, support, doctors and patient statistics.",
      story1Img: "assets/careclinic_1.jpg",
      story2Title: "02 — Meet Our Specialists",
      story2Desc: "Doctor cards showing each specialist's name, department and a View Profile action.",
      story2Img: "assets/careclinic_2.jpg",
      story3Title: "03 — Medical Services",
      story3Desc: "Service cards for Laboratory, Cardiology, General Medicine and Pediatrics.",
      story3Img: "assets/careclinic_3.jpg"
    },
    {
      id: "02",
      number: "02",
      featured: true,
      title: "Hey Foodie",
      category: "Mobile App Design",
      shortDescription: "A concept food delivery app for customers and restaurants, covering search, ordering and restaurant management.",
      image: "assets/heyfoodie_cover.jpg",
      heroImage: "assets/heyfoodie_full.jpg",
      fit: true,
      alt: "Hey Foodie app screens",
      tags: ["UI/UX", "Mobile App", "Figma"],
      numberTag: "02 / CASE STUDY",
      overview: "Hey Foodie is a concept food delivery app for customers and restaurants. Customers can search dishes, explore categories and open restaurants, manage their cart and place orders, while restaurants can follow order requests and reviews.",
      role: "UI/UX Designer",
      tools: "Figma",
      type: "Concept Mobile App",
      focus: "Food ordering for customers & restaurants",
      story1Title: "01 — Search & Restaurant Details",
      story1Desc: "Recent keywords, suggested restaurants and a detail page with menu categories, rating and delivery time.",
      story1Img: "assets/heyfoodie_1.jpg",
      story2Title: "02 — Customer Home",
      story2Desc: "Dish search, food categories with starting prices and open restaurants in one view.",
      story2Img: "assets/heyfoodie_2.jpg",
      story3Title: "03 — Checkout & Restaurant Side",
      story3Desc: "Quantity controls, delivery address and Place Order, plus order requests and reviews for restaurants.",
      story3Img: "assets/heyfoodie_3.jpg"
    },
    {
      id: "03",
      number: "03",
      featured: true,
      title: "TasteHaven",
      category: "Restaurant Website Design",
      shortDescription: "A dark, premium restaurant website that helps diners explore the menu, discover events and book a table.",
      image: "assets/tastehaven_cover.jpg",
      heroImage: "assets/tastehaven_full.jpg",
      fit: true,
      alt: "TasteHaven restaurant website preview",
      tags: ["UI/UX", "Website", "Figma"],
      numberTag: "03 / CASE STUDY",
      overview: "TasteHaven is a dark, premium and appetite-driven website experience that helps diners explore the menu, discover events and book a table in a few taps. Pages: Home, Menu, About, Events and Reservation.",
      role: "UI/UX Designer",
      tools: "Figma",
      type: "Responsive Website",
      focus: "Menu discovery, events & table reservation",
      story1Title: "01 — Navigation & Welcome",
      story1Desc: "A simple navigation bar and a bold serif headline that introduces the restaurant.",
      story1Img: "assets/tastehaven_1.jpg",
      story2Title: "02 — Appetite-Driven Hero",
      story2Desc: "Rich food imagery on a dark background with warm gold accents.",
      story2Img: "assets/tastehaven_2.jpg",
      story3Title: "03 — Reservation & Highlights",
      story3Desc: "A clear Reservation button and a highlights strip: fresh ingredients, expert chefs, fast delivery and more.",
      story3Img: "assets/tastehaven_3.jpg"
    },
    {
      id: "04",
      number: "04",
      featured: true,
      title: "Ali Baba",
      category: "Android App Design",
      shortDescription: "A concept Android app for quick delivery of fresh fruits and vegetables.",
      image: "assets/alibaba_cover.jpg",
      heroImage: "assets/alibaba_full.jpg",
      fit: true,
      alt: "Ali Baba fruit and vegetable app screens",
      tags: ["UI/UX", "Android App", "Grocery"],
      numberTag: "04 / CASE STUDY",
      overview: "Ali Baba is a concept Android app for a quick-delivery shop selling fresh fruits and vegetables. Users can browse offers and categories, view product details and prices per kg, and add items to the cart.",
      role: "UI/UX Designer",
      tools: "Figma",
      type: "Concept Android App",
      focus: "Quick delivery of fresh produce",
      story1Title: "01 — Welcome Screen",
      story1Desc: "Brand introduction with fresh produce and a short promise of fast, trusted delivery.",
      story1Img: "assets/alibaba_1.jpg",
      story2Title: "02 — Home & Categories",
      story2Desc: "Search, an exclusive offer banner, category filters and product cards with quick add.",
      story2Img: "assets/alibaba_2.jpg",
      story3Title: "03 — Product Details",
      story3Desc: "Quantity in kg, ratings, price and description with Add to Cart and Buy Now.",
      story3Img: "assets/alibaba_3.jpg"
    },
    {
      id: "05",
      number: "05",
      featured: false,
      title: "Food App (Desidine)",
      category: "Mobile App Design",
      shortDescription: "A modern and user-friendly food ordering mobile application with a clean interface and a smooth browsing experience.",
      image: "assets/food_app.jpg",
      alt: "Food App (Desidine) UI Preview",
      tags: ["UI Design", "Mobile App", "Figma"],
      numberTag: "05 / CASE STUDY",
      overview: "Designed a modern and user-friendly food ordering mobile application with a clean interface and a smooth browsing experience. Created seamless restaurant search, intuitive meal selection, and streamlined ordering flows in Figma.",
      role: "UI/UX Designer",
      tools: "Figma",
      type: "Mobile App Design",
      focus: "Modern Food Ordering UI & Intuitive Navigation",
      story1Title: "01 — User Research & Flows",
      story1Desc: "Analyzing food delivery user patterns, mapping restaurant discovery, and optimizing ordering funnels.",
      story1Img: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=1000&q=80",
      story2Title: "02 — High-Fidelity UI",
      story2Desc: "Designing appetizing food display cards, category filters, and an accessible dark-themed interface.",
      story2Img: "assets/Desidine2.jpeg",
      story3Title: "03 — Interactive Prototype",
      story3Desc: "Building fluid micro-interactions for item additions, cart previews, and real-time order tracking.",
      story3Img: "https://images.unsplash.com/photo-1526367790999-0150786686a2?auto=format&fit=crop&w=1000&q=80"
    },
    {
      id: "06",
      number: "06",
      featured: false,
      title: "Hospital Management System App",
      category: "Healthcare App Design",
      shortDescription: "Designed a clean and organized hospital management application focused on simplifying healthcare workflows, appointment scheduling, and patient records.",
      image: "assets/hospital_app.jpg",
      alt: "Hospital Management System App UI Preview",
      tags: ["UI Design", "Healthcare", "Figma"],
      numberTag: "06 / CASE STUDY",
      overview: "Designed a clean and organized hospital management application focused on simplifying healthcare workflows and providing an intuitive experience for patients and staff. Included appointment scheduling, patient records, and real-time medical dashboards.",
      role: "UI/UX Designer",
      tools: "Figma",
      type: "Healthcare App Design",
      focus: "Healthcare Dashboard UI & Appointment Workflows",
      story1Title: "01 — Clinical Workflow Mapping",
      story1Desc: "Structuring patient registration, medical history access, and appointment scheduling for healthcare personnel.",
      story1Img: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=1000&q=80",
      story2Title: "02 — Dashboard UI & Systems",
      story2Desc: "Creating clear data visualizations, status indicators, and clean medical record interfaces.",
      story2Img: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=1000&q=80",
      story3Title: "03 — Interactive Patient Portal",
      story3Desc: "Prototyping seamless doctor booking flows, telemedicine consultations, and prescription management.",
      story3Img: "https://images.unsplash.com/photo-1584515979956-d9f6e5d09982?auto=format&fit=crop&w=1000&q=80"
    }
  ];

  /**
   * Render Featured Projects (Two Laptop Showcase: Left + Right)
   */
  function renderFeaturedProjects() {
    const container = document.getElementById('featured-projects-container');
    if (!container) return;

    let featuredList = projectsData.filter(p => p.featured);
    if (featuredList.length === 0) featuredList = projectsData.slice(0, 2);

    container.innerHTML = featuredList.map((project, idx) => {
      const numStr = String(idx + 1).padStart(2, '0');

      return `
        <article class="laptop-project-card" data-project="${project.id}">
          <!-- Laptop Mockup Display -->
          <div class="laptop-mockup" data-project="${project.id}" tabindex="0" role="button" aria-label="Explore ${project.title} Case Study">
            <div class="laptop-screen-frame">
              <div class="laptop-camera-dot"></div>
              <div class="laptop-screen-display">
                <img 
                  src="${project.image}" 
                  alt="${project.alt || project.title}" 
                  class="laptop-screen-img"
                  loading="lazy"
                >
                <div class="laptop-screen-overlay">
                  <span class="laptop-overlay-badge">
                    <span>Explore Case Study</span>
                    <i class="fa-solid fa-arrow-up-right-from-square"></i>
                  </span>
                </div>
              </div>
            </div>
            <div class="laptop-base">
              <div class="laptop-base-notch"></div>
            </div>
          </div>

          <!-- Project Meta & Information Below Laptop -->
          <div class="laptop-project-info">
            <div class="laptop-meta-row">
              <span class="laptop-proj-num">${numStr}</span>
              <span class="laptop-meta-divider">/</span>
              <span class="laptop-proj-category">${project.category || 'MOBILE APP DESIGN'}</span>
            </div>

            <h3 class="laptop-proj-title">${project.title}</h3>

            <p class="laptop-proj-desc">
              ${project.shortDescription || project.overview || ''}
            </p>

            <div class="laptop-proj-action">
              <button type="button" class="btn-explore-project" data-project="${project.id}" aria-label="Explore ${project.title}">
                <span>EXPLORE PROJECT</span>
                <span class="btn-proj-arrow">↗</span>
              </button>
            </div>
          </div>
        </article>
      `;
    }).join('');

    attachProjectTriggers();
  }

  /**
   * Render All Projects Grid (Archive Workspace)
   */
  function renderAllProjectsGrid() {
    const grid = document.getElementById('all-projects-grid');
    if (!grid) return;

    grid.innerHTML = projectsData.map((project, idx) => {
      const numStr = String(idx + 1).padStart(2, '0');
      const tagsHtml = (project.tags || []).map(tag => `<span class="archive-tag">${tag}</span>`).join('');

      return `
        <article class="archive-project-card" data-project="${project.id}">
          <div class="archive-card-meta">
            <span class="archive-card-num">${numStr}</span>
            <span class="archive-card-category">${project.category || 'UI/UX'}</span>
          </div>

          <div class="archive-image-wrapper" data-project="${project.id}" tabindex="0" role="button" aria-label="Explore ${project.title}">
            <img 
              src="${project.image}" 
              alt="${project.alt || project.title}" 
              class="archive-project-img"
              loading="lazy"
            >
            <div class="archive-image-overlay">
              <span class="archive-overlay-badge">
                <span>Case Study</span>
                <i class="fa-solid fa-arrow-up-right-from-square"></i>
              </span>
            </div>
          </div>

          <div class="archive-card-content">
            <h3 class="archive-card-title">${project.title}</h3>
            <p class="archive-card-desc">${project.shortDescription || project.overview || ''}</p>
            
            <div class="archive-card-tags">
              ${tagsHtml}
            </div>

            <div class="archive-card-footer">
              <button type="button" class="btn-archive-explore" data-project="${project.id}" aria-label="Explore ${project.title}">
                <span>EXPLORE PROJECT</span>
                <span class="btn-arch-arrow">↗</span>
              </button>
            </div>
          </div>
        </article>
      `;
    }).join('');

    attachProjectTriggers();
  }

  /**
   * Attach Click/Keyboard Triggers to All "Explore Project" Buttons & Laptop Mockups
   */
  function attachProjectTriggers() {
    const exploreButtons = document.querySelectorAll('.btn-explore-project, .btn-archive-explore');
    const laptopMockups = document.querySelectorAll('.laptop-mockup');
    const archiveImageWrappers = document.querySelectorAll('.archive-image-wrapper');

    exploreButtons.forEach(btn => {
      if (btn.dataset.listenerAttached) return;
      btn.dataset.listenerAttached = "true";

      btn.addEventListener('click', (e) => {
        e.preventDefault();
        const projId = btn.getAttribute('data-project') || "01";
        openCaseStudy(projId);
      });
    });

    laptopMockups.forEach(mockup => {
      if (mockup.dataset.listenerAttached) return;
      mockup.dataset.listenerAttached = "true";

      mockup.addEventListener('click', (e) => {
        e.preventDefault();
        const projId = mockup.getAttribute('data-project') || "01";
        openCaseStudy(projId);
      });

      mockup.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          const projId = mockup.getAttribute('data-project') || "01";
          openCaseStudy(projId);
        }
      });
    });

    archiveImageWrappers.forEach(wrap => {
      if (wrap.dataset.listenerAttached) return;
      wrap.dataset.listenerAttached = "true";

      wrap.addEventListener('click', (e) => {
        e.preventDefault();
        const projId = wrap.getAttribute('data-project') || "01";
        openCaseStudy(projId);
      });

      wrap.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          const projId = wrap.getAttribute('data-project') || "01";
          openCaseStudy(projId);
        }
      });
    });
  }

  // Initial Render
  renderFeaturedProjects();
  renderAllProjectsGrid();


  /* ==========================================================================
     9. DEDICATED ALL PROJECTS OVERLAY STATE ENGINE
     ========================================================================== */

  const allProjectsOverlay = document.getElementById('all-projects-overlay');
  const allProjectsBackdrop = document.getElementById('all-projects-backdrop');
  const allProjectsCloseBtn = document.getElementById('all-projects-close-btn');
  const allProjectsBottomCloseBtn = document.getElementById('all-projects-bottom-close-btn');
  const allProjectsBody = document.getElementById('all-projects-body');
  const btnExploreAll = document.getElementById('btn-explore-all-projects');

  let savedPortfolioScrollY = 0;

  function openAllProjects() {
    if (!allProjectsOverlay) return;

    // Save main portfolio scroll position
    savedPortfolioScrollY = window.pageYOffset || document.documentElement.scrollTop;

    allProjectsOverlay.classList.add('active');
    allProjectsOverlay.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';

    if (allProjectsBody) allProjectsBody.scrollTop = 0;

    if (window.history && window.history.pushState) {
      history.pushState({ allProjectsOpen: true }, '', '#all-projects');
    }
  }

  function closeAllProjects() {
    if (!allProjectsOverlay || !allProjectsOverlay.classList.contains('active')) return;

    allProjectsOverlay.classList.remove('active');
    allProjectsOverlay.setAttribute('aria-hidden', 'true');

    // Only restore body scrolling if case study overlay is not active
    const csOverlay = document.getElementById('case-study-overlay');
    if (!csOverlay || !csOverlay.classList.contains('active')) {
      document.body.style.overflow = '';
      window.scrollTo(0, savedPortfolioScrollY);

      if (window.location.hash.includes('all-projects')) {
        history.pushState(null, '', window.location.pathname + window.location.search);
      }
    }
  }

  if (btnExploreAll) btnExploreAll.addEventListener('click', openAllProjects);
  if (allProjectsCloseBtn) allProjectsCloseBtn.addEventListener('click', closeAllProjects);
  if (allProjectsBottomCloseBtn) allProjectsBottomCloseBtn.addEventListener('click', closeAllProjects);
  if (allProjectsBackdrop) allProjectsBackdrop.addEventListener('click', closeAllProjects);


  /* ==========================================================================
     10. FULL-SCREEN CASE STUDY OVERLAY & SCROLL PROGRESS ENGINE
     ========================================================================== */

  const caseStudyOverlay = document.getElementById('case-study-overlay');
  const csBackdrop = document.getElementById('cs-backdrop');
  const csCloseBtn = document.getElementById('cs-close-btn');
  const csBottomCloseBtn = document.getElementById('cs-bottom-close-btn');
  const csBody = document.getElementById('cs-body');
  const csProgressLine = document.getElementById('cs-progress-line');

  // Content Elements inside Case Study Overlay
  const csNumberTag = document.getElementById('cs-number-tag');
  const csTitle = document.getElementById('cs-title');
  const csCategory = document.getElementById('cs-category');
  const csHeroImg = document.getElementById('cs-hero-img');
  const csOverviewText = document.getElementById('cs-overview-text');
  const csMetaRole = document.getElementById('cs-meta-role');
  const csMetaTools = document.getElementById('cs-meta-tools');
  const csMetaType = document.getElementById('cs-meta-type');
  const csMetaFocus = document.getElementById('cs-meta-focus');

  const csStory1Title = document.getElementById('cs-story-1-title');
  const csStory1Desc = document.getElementById('cs-story-1-desc');
  const csStory1Img = document.getElementById('cs-story-1-img');

  const csStory2Title = document.getElementById('cs-story-2-title');
  const csStory2Desc = document.getElementById('cs-story-2-desc');
  const csStory2Img = document.getElementById('cs-story-2-img');

  const csStory3Title = document.getElementById('cs-story-3-title');
  const csStory3Desc = document.getElementById('cs-story-3-desc');
  const csStory3Img = document.getElementById('cs-story-3-img');

  let savedCaseStudyScrollY = 0;

  function openCaseStudy(projectId) {
    const data = projectsData.find(p => p.id === projectId) || projectsData[0];

    // Populate Overlay Fields
    if (csNumberTag) csNumberTag.textContent = data.numberTag || `${data.number} / CASE STUDY`;
    if (csTitle) csTitle.textContent = data.title;
    if (csCategory) csCategory.textContent = data.category;
    if (csHeroImg) {
      csHeroImg.src = data.heroImage || data.image;
      csHeroImg.alt = `${data.title} Mockup`;
    }
    if (csOverviewText) csOverviewText.textContent = data.overview || data.shortDescription;
    if (csMetaRole) csMetaRole.textContent = data.role || "UI/UX Designer";
    if (csMetaTools) csMetaTools.textContent = data.tools || (data.tags ? data.tags.join(', ') : "Figma");
    if (csMetaType) csMetaType.textContent = data.type || data.category;
    if (csMetaFocus) csMetaFocus.textContent = data.focus || "User-friendly interface and intuitive experience";

    if (csStory1Title) csStory1Title.textContent = (data.story1Title || "01 — Research & Wireframes").replace(/^\d+\s*—\s*/, '');
    if (csStory1Desc) csStory1Desc.textContent = data.story1Desc || "";
    if (csStory1Img) csStory1Img.src = data.story1Img || data.image;

    if (csStory2Title) csStory2Title.textContent = (data.story2Title || "02 — High-Fidelity UI").replace(/^\d+\s*—\s*/, '');
    if (csStory2Desc) csStory2Desc.textContent = data.story2Desc || "";
    if (csStory2Img) csStory2Img.src = data.story2Img || data.image;

    if (csStory3Title) csStory3Title.textContent = (data.story3Title || "03 — Interactive Prototype").replace(/^\d+\s*—\s*/, '');
    if (csStory3Desc) csStory3Desc.textContent = data.story3Desc || "";
    if (csStory3Img) csStory3Img.src = data.story3Img || data.image;

    // Show full screenshots (no cropping) where the project asks for it
    [csStory1Img, csStory2Img, csStory3Img].forEach(img => {
      if (img) img.style.objectFit = data.fit ? 'contain' : '';
    });

    // Save scroll position
    savedCaseStudyScrollY = window.pageYOffset || document.documentElement.scrollTop;

    // Show Overlay
    if (caseStudyOverlay) {
      caseStudyOverlay.classList.add('active');
      caseStudyOverlay.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
    }

    if (csBody) csBody.scrollTop = 0;
    if (csProgressLine) csProgressLine.style.height = '0%';

    if (window.history && window.history.pushState) {
      history.pushState({ caseStudyOpen: true, projectId: projectId }, '', `#case-study-${projectId}`);
    }
  }

  function closeCaseStudy() {
    if (!caseStudyOverlay || !caseStudyOverlay.classList.contains('active')) return;

    caseStudyOverlay.classList.remove('active');
    caseStudyOverlay.setAttribute('aria-hidden', 'true');

    // If all projects overlay is active, keep body scroll locked and stay inside all projects overlay
    if (allProjectsOverlay && allProjectsOverlay.classList.contains('active')) {
      document.body.style.overflow = 'hidden';
      if (window.location.hash.includes('case-study')) {
        history.pushState({ allProjectsOpen: true }, '', '#all-projects');
      }
    } else {
      document.body.style.overflow = '';
      window.scrollTo(0, savedCaseStudyScrollY);
      if (window.location.hash.includes('case-study')) {
        history.pushState(null, '', window.location.pathname + window.location.search);
      }
    }
  }

  // Case Study Close Event Handlers
  if (csCloseBtn) csCloseBtn.addEventListener('click', closeCaseStudy);
  if (csBottomCloseBtn) csBottomCloseBtn.addEventListener('click', closeCaseStudy);
  if (csBackdrop) csBackdrop.addEventListener('click', closeCaseStudy);

  // Keyboard Escape Handler for Both Overlays
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (caseStudyOverlay && caseStudyOverlay.classList.contains('active')) {
        closeCaseStudy();
      } else if (allProjectsOverlay && allProjectsOverlay.classList.contains('active')) {
        closeAllProjects();
      }
    }
  });

  // Browser History Back Button handler
  window.addEventListener('popstate', () => {
    if (!window.location.hash.includes('case-study') && caseStudyOverlay && caseStudyOverlay.classList.contains('active')) {
      closeCaseStudy();
    } else if (!window.location.hash.includes('all-projects') && allProjectsOverlay && allProjectsOverlay.classList.contains('active')) {
      closeAllProjects();
    }
  });

  // Vertical Scroll Progress Line Calculation inside Overlay Body
  if (csBody && csProgressLine) {
    csBody.addEventListener('scroll', () => {
      const scrollTop = csBody.scrollTop;
      const scrollHeight = csBody.scrollHeight - csBody.clientHeight;
      if (scrollHeight > 0) {
        const progressPercent = Math.min(Math.max((scrollTop / scrollHeight) * 100, 0), 100);
        csProgressLine.style.height = `${progressPercent}%`;
      }
    });
  }


  /* ==========================================================================
     10. LET'S CONNECT — UI/UX DESIGN CREATIVE SPACE 3D PARALLAX ENGINE
     ========================================================================== */

  const deskVisual = document.getElementById('desk-visual');

  if (deskVisual) {
    const device = deskVisual.querySelector('.ui-device-mockup');
    const floatBadge = deskVisual.querySelector('.float-badge');
    const floatPanel = deskVisual.querySelector('.float-panel');
    const floatCursor = deskVisual.querySelector('.float-cursor');
    const floatSphere = deskVisual.querySelector('.float-sphere');
    const aura = deskVisual.querySelector('.space-aura-glow');

    deskVisual.addEventListener('mousemove', (e) => {
      if (window.innerWidth <= 960) return; // Desktop only

      const rect = deskVisual.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;

      // Controlled subtle displacement (3 - 6px max)
      const moveX = ((x - centerX) / centerX) * 5;
      const moveY = ((y - centerY) / centerY) * 5;

      if (device) {
        device.style.transform = `perspective(1000px) rotateX(${moveY * -0.4}deg) rotateY(${moveX * 0.4}deg) translate3d(${moveX * 0.6}px, ${moveY * 0.6}px, 0)`;
        device.style.boxShadow = `0 25px 50px rgba(16, 42, 53, 0.16), 0 0 35px rgba(15, 157, 168, 0.3)`;
      }

      if (floatBadge) {
        floatBadge.style.transform = `translate3d(${moveX * 0.8}px, ${moveY * 0.8}px, 0)`;
      }

      if (floatPanel) {
        floatPanel.style.transform = `translate3d(${-moveX * 0.7}px, ${-moveY * 0.7}px, 0)`;
      }

      if (floatCursor) {
        floatCursor.style.transform = `translate3d(${moveX * 0.9}px, ${moveY * 0.9}px, 0)`;
      }

      if (floatSphere) {
        floatSphere.style.transform = `translate3d(${-moveX * 0.5}px, ${-moveY * 0.5}px, 0)`;
      }

      if (aura) {
        aura.style.opacity = '1';
        aura.style.transform = `translate(-50%, -50%) scale(1.08) translate3d(${moveX * 0.3}px, ${moveY * 0.3}px, 0)`;
      }
    });

    deskVisual.addEventListener('mouseleave', () => {
      if (window.innerWidth <= 960) return;
      if (device) {
        device.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) translate3d(0, 0, 0)';
        device.style.boxShadow = '0 20px 45px rgba(16, 42, 53, 0.12), 0 0 25px rgba(15, 157, 168, 0.18)';
      }
      if (floatBadge) floatBadge.style.transform = 'translate3d(0, 0, 0)';
      if (floatPanel) floatPanel.style.transform = 'translate3d(0, 0, 0)';
      if (floatCursor) floatCursor.style.transform = 'translate3d(0, 0, 0)';
      if (floatSphere) floatSphere.style.transform = 'translate3d(0, 0, 0)';
      if (aura) {
        aura.style.opacity = '0.85';
        aura.style.transform = 'translate(-50%, -50%) scale(1) translate3d(0, 0, 0)';
      }
    });
  }


  /* ==========================================================================
     11. FINAL DARK FOOTER — "NOSHEEN" SIGNATURE & CANVAS PARTICLES
     ========================================================================== */

  const darkFooterSection = document.getElementById('footer');
  const footerSigText = document.getElementById('footer-sig-text');
  const backToTopBtn = document.getElementById('back-to-top');

  // Floating Back to Top: drops in from the top after the hero starts scrolling away
  if (backToTopBtn) {
    const toggleBackToTop = () => {
      const y = window.scrollY;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      // While an overlay locks the page, keep the current state
      backToTopBtn.classList.toggle('show', y > 300);
      backToTopBtn.style.setProperty('--progress', max > 0 ? Math.min(y / max, 1) : 0);
    };
    window.addEventListener('scroll', toggleBackToTop, { passive: true });
    toggleBackToTop();
  }

  // Back to Top Button Click Handler
  if (backToTopBtn) {
    backToTopBtn.addEventListener('click', () => {
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    });
  }

  // Intersection Observer for Huge NOSHEEN Signature Entrance
  if (darkFooterSection) {
    const footerObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          darkFooterSection.classList.add('in-view');
        }
      });
    }, { threshold: 0.15 });

    footerObserver.observe(darkFooterSection);

    // Subtle Mouse Parallax on NOSHEEN Signature Text
    darkFooterSection.addEventListener('mousemove', (e) => {
      if (window.innerWidth <= 960 || !footerSigText) return;
      const rect = darkFooterSection.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const moveX = ((x - rect.width / 2) / (rect.width / 2)) * 12;
      footerSigText.style.transform = `translateX(${moveX}px)`;
    });

    darkFooterSection.addEventListener('mouseleave', () => {
      if (footerSigText) footerSigText.style.transform = 'translateX(0)';
    });
  }

  // Dark Footer Particle Canvas
  const darkCanvas = document.getElementById('dark-footer-canvas');
  if (darkCanvas && darkFooterSection) {
    const dCtx = darkCanvas.getContext('2d');
    let dWidth = darkCanvas.width = darkFooterSection.offsetWidth;
    let dHeight = darkCanvas.height = darkFooterSection.offsetHeight;

    window.addEventListener('resize', () => {
      if (!darkFooterSection) return;
      dWidth = darkCanvas.width = darkFooterSection.offsetWidth;
      dHeight = darkCanvas.height = darkFooterSection.offsetHeight;
    });

    const particles = Array.from({ length: 30 }, () => ({
      x: Math.random() * dWidth,
      y: Math.random() * dHeight,
      radius: Math.random() * 1.5 + 0.8,
      alpha: Math.random() * 0.5 + 0.2,
      vx: (Math.random() - 0.5) * 0.3,
      vy: (Math.random() - 0.5) * 0.3
    }));

    function animateDarkCanvas() {
      dCtx.clearRect(0, 0, dWidth, dHeight);
      
      particles.forEach(p => {
        p.x += p.vx;
        p.y += p.vy;

        if (p.x < 0) p.x = dWidth;
        if (p.x > dWidth) p.x = 0;
        if (p.y < 0) p.y = dHeight;
        if (p.y > dHeight) p.y = 0;

        dCtx.beginPath();
        dCtx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        dCtx.fillStyle = `rgba(45, 212, 191, ${p.alpha})`;
        dCtx.fill();
      });

      requestAnimationFrame(animateDarkCanvas);
    }

    animateDarkCanvas();
  }

  
  /* ==========================================================================
     12. RESPONSIVE TRANSFORM RESET
     ========================================================================== */

  window.addEventListener('resize', () => {
    if (window.innerWidth <= 900) {
      const aboutImg = document.querySelector('.about-visual-canvas-card');
      if (aboutImg) {
        aboutImg.style.transform = 'translate3d(0, 0, 0)';
      }

      const heroCharImg = document.getElementById('hero-character-img');
      if (heroCharImg) {
        heroCharImg.style.transform = 'none';
      }

      const charWrap = document.querySelector('.hero-character-wrap');
      if (charWrap) {
        charWrap.classList.remove('is-hovered');
      }
    }
  });

});









