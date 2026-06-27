// Marquee items
const mItems = ['UI/UX Design','React & Next.js','Full-stack Development','Shopify','Docker','Figma'];

    (function buildMarquee() {
      const track = document.getElementById('marqueeTrack');
      const arr = [...mItems, ...mItems, ...mItems, ...mItems];
      arr.forEach(t => {
        const el = document.createElement('span');
        el.className = 'marquee-item';
        el.innerHTML = `<span class="marquee-dot"></span>${t}`;
        track.appendChild(el);
      });
    })();

    /* ── Cursor ── */
    const cur = document.getElementById('cursor');
    const ring = document.getElementById('cursor-ring');
    let mx = 0, my = 0, rx = 0, ry = 0;
    document.addEventListener('mousemove', e => { mx = e.clientX; my = e.clientY; });
    (function animCursor() {
      rx += (mx - rx) * 0.14;
      ry += (my - ry) * 0.14;
      cur.style.left = mx + 'px';
      cur.style.top  = my + 'px';
      ring.style.left = rx + 'px';
      ring.style.top  = ry + 'px';
      requestAnimationFrame(animCursor);
    })();
    document.querySelectorAll('a,button,.work-card,.service-item').forEach(el => {
      el.addEventListener('mouseenter', () => { cur.style.width = '20px'; cur.style.height = '20px'; });
      el.addEventListener('mouseleave', () => { cur.style.width = '10px'; cur.style.height = '10px'; });
    });

    /* ── Hamburger ── */
    const ham = document.getElementById('hamburger');
    const navLinks = document.getElementById('navLinks');
    let menuOpen = false;
    ham.addEventListener('click', () => {
      menuOpen = !menuOpen;
      navLinks.classList.toggle('open', menuOpen);
      document.getElementById('h1').style.transform = menuOpen ? 'rotate(45deg) translate(4px,4px)' : '';
      document.getElementById('h2').style.opacity = menuOpen ? '0' : '1';
      document.getElementById('h3').style.transform = menuOpen ? 'rotate(-45deg) translate(4px,-4px)' : '';
    });
    navLinks.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
      menuOpen = false; navLinks.classList.remove('open');
      document.getElementById('h1').style.transform = '';
      document.getElementById('h2').style.opacity = '1';
      document.getElementById('h3').style.transform = '';
    }));

    /* ── Navbar scroll ── */
    window.addEventListener('scroll', () => {
      document.getElementById('navbar').classList.toggle('scrolled', window.scrollY > 40);
    });

    /* ── GSAP ── */
    gsap.registerPlugin(ScrollTrigger);

    /* Loader */
    const tl = gsap.timeline({
      onComplete: () => {
        document.getElementById('loader').style.display = 'none';
        heroEntrance();
      }
    });
    const loaderBar = document.getElementById('loader-bar');
    const loaderNum = document.getElementById('loader-num');
    tl.to(loaderBar, { width: '100%', duration: 1.6, ease: 'power2.inOut',
      onUpdate: function() { loaderNum.textContent = Math.round(this.progress()*100); }
    })
    .to('#loader', { yPercent: -100, duration: .7, ease: 'power3.inOut' }, '+=.1');

    function heroEntrance() {
      gsap.fromTo('#navbar', { y: -20, opacity: 0 }, { y: 0, opacity: 1, duration: .8, ease: 'power3.out' });
      gsap.fromTo('#heroPhoto', { y: 60, opacity: 0 }, { y: 0, opacity: 1, duration: 1.2, ease: 'power3.out', delay: .2 });
      gsap.fromTo('#heroBgText', { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 1, delay: .4, ease: 'power3.out' });
      gsap.fromTo('#heroRow1', { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: .8, delay: .5, ease: 'power3.out' });
      gsap.fromTo('#heroRow2', { y: 50, opacity: 0 }, { y: 0, opacity: 1, duration: .9, delay: .65, ease: 'power3.out' });
      gsap.fromTo('#heroDesc', { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: .7, delay: .9, ease: 'power3.out' });
      gsap.fromTo('#ctaBtn', { y: 20, opacity: 0, scale: .95 }, { y: 0, opacity: 1, scale: 1, duration: .7, delay: 1, ease: 'back.out(1.4)' });

      /* Subtle parallax on background text */
      gsap.to('#heroBgText', {
        yPercent: -12,
        ease: 'none',
        scrollTrigger: { trigger: '#hero', scrub: 1.5 }
      });
      gsap.to('#heroPhoto', {
        yPercent: 10,
        ease: 'none',
        scrollTrigger: { trigger: '#hero', scrub: 1.5 }
      });

      /* Marquee */
      const track = document.getElementById('marqueeTrack');
      const w = track.scrollWidth / 2;
      gsap.to(track, { x: -w, duration: 28, ease: 'none', repeat: -1 });
    }

    /* Scroll reveals */
    document.querySelectorAll('.reveal-el').forEach(el => {
      gsap.fromTo(el,
        { y: 36, opacity: 0 },
        {
          y: 0, opacity: 1, duration: .9, ease: 'power3.out',
          scrollTrigger: { trigger: el, start: 'top 88%', toggleActions: 'play none none none' }
        }
      );
    });

    /* Stat counters */
    const targets = [
      { el: '#cnt1', end: 12, suffix: '+' },
      { el: '#cnt2', end: 8,  suffix: '+' },
      { el: '#cnt3', end: 2,   suffix: '+' },
      { el: '#cnt4', end: 99,  suffix: '%' },
    ];
    targets.forEach(t => {
      ScrollTrigger.create({
        trigger: t.el,
        start: 'top 85%',
        once: true,
        onEnter: () => {
          gsap.to({ n: 0 }, {
            n: t.end, duration: 1.6, ease: 'power2.out',
            onUpdate: function() {
              document.querySelector(t.el).textContent = Math.round(this.targets()[0].n) + t.suffix;
            }
          });
        }
      });
    });

    /* About section parallax heading */
    gsap.to('.about-headline', {
      y: -20,
      ease: 'none',
      scrollTrigger: { trigger: '#about', scrub: 2 }
    });

    /* Stagger work cards */
    gsap.fromTo('.work-card',
      { y: 40, opacity: 0 },
      {
        y: 0, opacity: 1, stagger: .18, duration: 1, ease: 'power3.out',
        scrollTrigger: { trigger: '.works-grid', start: 'top 80%', toggleActions: 'play none none none' }
      }
    );

    /* About responsive fix */
    function aboutGridResponsive() {
      const grid = document.querySelector('.about-grid');
      if (window.innerWidth < 768) {
        grid.style.gridTemplateColumns = '1fr';
        grid.style.gap = '2rem';
      } else {
        grid.style.gridTemplateColumns = '1fr 1fr';
        grid.style.gap = '4rem';
      }
    }
    aboutGridResponsive();
    window.addEventListener('resize', aboutGridResponsive);