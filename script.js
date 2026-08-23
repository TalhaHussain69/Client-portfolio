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
  
  /**
   * PROJECTS REGISTRY
   */
  const projectData = {
    "01": {
      id: "01",
      number: "01",
      title: "Mini Pharmacy App",
      description: "Designed a clean and modern pharmacy mobile application in Figma.",
      featurePoints: [
        "Wireframes & User Flows",
        "High-Fidelity UI",
        "Interactive Prototype"
      ],
      tags: ["Figma", "UI Design", "Prototyping"],
      image: "assets/clinic.png",
      alt: "Mini Pharmacy App Mobile UI Preview"
    },
    "02": {
      id: "02",
      number: "02",
      title: "Food Delivery App",
      description: "Designed a modern and user-friendly food delivery mobile application focused on easy restaurant discovery, intuitive navigation and a smooth ordering experience.",
      featurePoints: [
        "Restaurant & Food Discovery",
        "Easy Food Ordering",
        "Smooth User Experience"
      ],
      tags: ["UI Design", "Mobile App", "Figma"],
      image: "assets/food.png",
      alt: "Food Delivery App Mobile UI Preview"
    },
    "03": {
      id: "03",
      number: "03",
      title: "Food App (Desidine)",
      description: "Designed a modern and user-friendly food ordering mobile application with a clean interface and a smooth browsing experience.",
      featurePoints: [
        "Modern Food Ordering UI",
        "Intuitive Navigation",
        "User-Friendly Shopping Experience"
      ],
      tags: ["UI Design", "Mobile App", "Figma"],
      image: "assets/food_app.jpg",
      alt: "Food App (Desidine) Mobile UI Preview"
    },
    "04": {
      id: "04",
      number: "04",
      title: "Hospital Management System App",
      description: "Designed a clean and organized hospital management application focused on simplifying healthcare workflows and providing an intuitive experience for patients and staff.",
      featurePoints: [
        "Healthcare Dashboard UI",
        "Appointment Management",
        "Patient & Medical Information"
      ],
      tags: ["UI Design", "Healthcare", "Figma"],
      image: "assets/hospital_app.jpg",
      alt: "Hospital Management System App Mobile UI Preview"
    }
  };

  // DOM Elements for Editorial Stage
  const stagePresentation = document.querySelector('.stage-presentation-wrapper');
  const stageBgNum = document.getElementById('stage-bg-num');
  const stageTitle = document.getElementById('stage-title');
  const stageDesc = document.getElementById('stage-desc');
  const stageDetails = document.getElementById('stage-details');
  const stageTags = document.getElementById('stage-tags');
  const stageActiveImg = document.getElementById('stage-active-img');
  const switcherBtns = document.querySelectorAll('.switcher-btn');

  let activeProjectId = "01";

  function switchProject(targetId) {
    if (targetId === activeProjectId || !projectData[targetId]) return;

    const data = projectData[targetId];
    activeProjectId = targetId;

    // Update active button indicator
    switcherBtns.forEach(btn => {
      if (btn.getAttribute('data-project') === targetId) {
        btn.classList.add('active');
      } else {
        btn.classList.remove('active');
      }
    });

    // Add smooth transition class to fade out current content
    if (stagePresentation) {
      stagePresentation.classList.add('stage-transitioning');
    }

    setTimeout(() => {
      // Update Text Content & Image
      if (stageBgNum) stageBgNum.textContent = data.number;
      if (stageTitle) stageTitle.textContent = data.title;
      if (stageDesc) stageDesc.textContent = data.description;

      // Update Feature Points List
      if (stageDetails) {
        stageDetails.innerHTML = data.featurePoints.map(item => `
          <li>
            <span class="bullet-dot">•</span>
            <span>${item}</span>
          </li>
        `).join('');
      }

      // Update Tags
      if (stageTags) {
        stageTags.innerHTML = data.tags.map(tag => `
          <span class="tag-pill">${tag}</span>
        `).join('');
      }

      // Update Central Smartphone Image
      if (stageActiveImg) {
        stageActiveImg.src = data.image;
        stageActiveImg.alt = data.alt;
      }

      // Remove transition class to fade in
      if (stagePresentation) {
        stagePresentation.classList.remove('stage-transitioning');
      }
    }, 200);
  }

  // Attach Switcher Event Listeners
  switcherBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const targetId = btn.getAttribute('data-project');
      switchProject(targetId);
    });
  });

  // Interactive Subtle Mouse Parallax Tilt for 3D Smartphone Mockup
  const parallaxWrap = document.getElementById('stage-parallax-wrap');
  const smartphoneMockup = document.getElementById('smartphone-mockup');

  if (parallaxWrap && smartphoneMockup) {
    const softAura = parallaxWrap.querySelector('.stage-soft-aura');

    parallaxWrap.addEventListener('mousemove', (e) => {
      if (window.innerWidth <= 768) return; // Desktop only

      const rect = parallaxWrap.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;

      // Subtle rotation displacement (-8 to +8 deg)
      const rotateY = ((x - centerX) / centerX) * 8;
      const rotateX = ((y - centerY) / centerY) * -8;
      const moveX = ((x - centerX) / centerX) * 6;
      const moveY = ((y - centerY) / centerY) * 6;

      smartphoneMockup.style.transform = `perspective(1000px) rotateY(${rotateY}deg) rotateX(${rotateX}deg) translate3d(${moveX}px, ${moveY}px, 0)`;

      if (softAura) {
        softAura.style.transform = `translate3d(${moveX * 0.5}px, ${moveY * 0.5}px, 0)`;
      }
    });

    parallaxWrap.addEventListener('mouseleave', () => {
      if (window.innerWidth <= 768) return;
      smartphoneMockup.style.transform = 'perspective(1000px) rotateY(-6deg) rotateX(3deg) translate3d(0, 0, 0)';
      if (softAura) softAura.style.transform = 'translate3d(0, 0, 0)';
    });
  }



  /* ==========================================================================
     9. FULL-SCREEN CASE STUDY OVERLAY & SCROLL PROGRESS ENGINE
     ========================================================================== */
  
  const caseStudyData = {
    "01": {
      numberTag: "01 / CASE STUDY",
      title: "Mini Pharmacy App",
      category: "Mobile App Design",
      heroImg: "assets/clinic.png",
      overview: "Designed a clean and modern pharmacy mobile application in Figma. Created wireframes, high-fidelity screens, and interactive prototypes. Used Auto Layout, reusable components, and consistent design patterns.",
      role: "UI/UX Designer",
      tools: "Figma",
      type: "Mobile App Design",
      focus: "User-friendly interface and seamless experience",
      story1Title: "01 — Wireframes",
      story1Desc: "Initial wireframing and user experience layout mapping for rapid iteration.",
      story1Img: "https://images.unsplash.com/photo-1581291518633-83b4ebd1d83e?auto=format&fit=crop&w=1000&q=80",
      story2Title: "02 — High-Fidelity UI",
      story2Desc: "Crafting pixel-perfect visual components, color palettes, and typography tokens.",
      story2Img: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=1000&q=80",
      story3Title: "03 — Interactive Prototype",
      story3Desc: "Connecting interactive flows, micro-interactions, and smart animation transitions.",
      story3Img: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=1000&q=80"
    },
    "02": {
      numberTag: "02 / CASE STUDY",
      title: "Food Delivery App",
      category: "Mobile App Design",
      heroImg: "assets/food.png",
      overview: "Designed a modern and user-friendly food delivery mobile application focused on easy restaurant discovery, intuitive navigation and a smooth ordering experience.",
      role: "UI/UX Designer",
      tools: "Figma",
      type: "Mobile App Design",
      focus: "Restaurant discovery, food ordering & intuitive navigation",
      story1Title: "01 — Restaurant & Food Discovery",
      story1Desc: "Mapping user journeys for fast food discovery, category browsing, and local restaurant search.",
      story1Img: "https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?auto=format&fit=crop&w=1000&q=80",
      story2Title: "02 — Mobile UI & Ordering Flow",
      story2Desc: "Designing intuitive menu layouts, custom dish selections, and streamlined order checkout screens.",
      story2Img: "https://images.unsplash.com/photo-1583258292688-d0213dc5a3a8?auto=format&fit=crop&w=1000&q=80",
      story3Title: "03 — Interactive Prototype",
      story3Desc: "Prototyping fluid cart additions, real-time delivery tracking screens, and smooth transitions.",
      story3Img: "https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?auto=format&fit=crop&w=1000&q=80"
    },
    "03": {
      numberTag: "03 / CASE STUDY",
      title: "Food App (Desidine)",
      category: "Mobile App Design",
      heroImg: "assets/food_app.jpg",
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
      story2Img: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=1000&q=80",
      story3Title: "03 — Interactive Prototype",
      story3Desc: "Building fluid micro-interactions for item additions, cart previews, and real-time order tracking.",
      story3Img: "https://images.unsplash.com/photo-1526367790999-0150786686a2?auto=format&fit=crop&w=1000&q=80"
    },
    "04": {
      numberTag: "04 / CASE STUDY",
      title: "Hospital Management System App",
      category: "Healthcare App Design",
      heroImg: "assets/hospital_app.jpg",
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
  };

  // Overlay Elements
  const caseStudyOverlay = document.getElementById('case-study-overlay');
  const csBackdrop = document.getElementById('cs-backdrop');
  const csCloseBtn = document.getElementById('cs-close-btn');
  const csBottomCloseBtn = document.getElementById('cs-bottom-close-btn');
  const csBody = document.getElementById('cs-body');
  const csProgressLine = document.getElementById('cs-progress-line');
  const stageExploreBtn = document.getElementById('stage-explore-btn');

  // Content Elements inside Overlay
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

  let savedScrollY = 0;

  function openCaseStudy(projectId) {
    const data = caseStudyData[projectId] || caseStudyData["01"];

    // Populate Overlay Fields
    if (csNumberTag) csNumberTag.textContent = data.numberTag;
    if (csTitle) csTitle.textContent = data.title;
    if (csCategory) csCategory.textContent = data.category;
    if (csHeroImg) {
      csHeroImg.src = data.heroImg;
      csHeroImg.alt = `${data.title} Mockup`;
    }
    if (csOverviewText) csOverviewText.textContent = data.overview;
    if (csMetaRole) csMetaRole.textContent = data.role;
    if (csMetaTools) csMetaTools.textContent = data.tools;
    if (csMetaType) csMetaType.textContent = data.type;
    if (csMetaFocus) csMetaFocus.textContent = data.focus;

    if (csStory1Title) csStory1Title.textContent = data.story1Title;
    if (csStory1Desc) csStory1Desc.textContent = data.story1Desc;
    if (csStory1Img) csStory1Img.src = data.story1Img;

    if (csStory2Title) csStory2Title.textContent = data.story2Title;
    if (csStory2Desc) csStory2Desc.textContent = data.story2Desc;
    if (csStory2Img) csStory2Img.src = data.story2Img;

    if (csStory3Title) csStory3Title.textContent = data.story3Title;
    if (csStory3Desc) csStory3Desc.textContent = data.story3Desc;
    if (csStory3Img) csStory3Img.src = data.story3Img;

    // Save scroll position
    savedScrollY = window.pageYOffset;

    // Show Overlay
    if (caseStudyOverlay) {
      caseStudyOverlay.classList.add('active');
      caseStudyOverlay.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
    }

    // Reset overlay internal scroll
    if (csBody) csBody.scrollTop = 0;
    if (csProgressLine) csProgressLine.style.height = '0%';

    // Push client-side history state cleanly
    if (window.history && window.history.pushState) {
      history.pushState({ caseStudyOpen: true, projectId: projectId }, '', `#case-study-${projectId}`);
    }
  }

  function closeCaseStudy() {
    if (caseStudyOverlay && caseStudyOverlay.classList.contains('active')) {
      caseStudyOverlay.classList.remove('active');
      caseStudyOverlay.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';

      // Restore scroll position
      window.scrollTo(0, savedScrollY);

      // Clean hash if present
      if (window.location.hash.includes('case-study')) {
        history.pushState(null, '', window.location.pathname + window.location.search);
      }
    }
  }

  // Explore Case Study Link Trigger
  if (stageExploreBtn) {
    stageExploreBtn.addEventListener('click', (e) => {
      e.preventDefault();
      openCaseStudy(activeProjectId);
    });
  }

  // Close Event Handlers
  if (csCloseBtn) csCloseBtn.addEventListener('click', closeCaseStudy);
  if (csBottomCloseBtn) csBottomCloseBtn.addEventListener('click', closeCaseStudy);
  if (csBackdrop) csBackdrop.addEventListener('click', closeCaseStudy);

  // Keyboard Escape key handler
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeCaseStudy();
  });

  // Browser History Back Button handler
  window.addEventListener('popstate', () => {
    if (!window.location.hash.includes('case-study')) {
      closeCaseStudy();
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
   RESPONSIVE TRANSFORM RESET
   ========================================================================== */

window.addEventListener('resize', () => {

    if (window.innerWidth <= 900) {

        if (aboutImgWrap) {
            aboutImgWrap.style.transform =
                'translate3d(0, 0, 0)';
        }

        if (heroCharacterImg) {
            heroCharacterImg.style.transform =
                'none';
        }

        if (characterWrap) {
            characterWrap.classList.remove('is-hovered');
        }

        if (smartphoneMockup) {
            smartphoneMockup.style.transform =
                'none';
        }

    }

});


});









