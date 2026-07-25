document.addEventListener('DOMContentLoaded', () => {
  // Initialize Lucide Icons
  if (typeof lucide !== 'undefined') {
    lucide.createIcons();
  }

  // Register GSAP plugins
  if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined') {
    gsap.registerPlugin(ScrollTrigger);
    initAnimations();
  }
});

/* GSAP Animations & ScrollTriggers */
function initAnimations() {
  // Hero animations
  gsap.from('.hero-subtitle', { opacity: 0, y: 30, duration: 1, ease: 'power4.out', delay: 0.2 });
  gsap.from('.hero-title', { opacity: 0, y: 40, duration: 1.2, ease: 'power4.out', delay: 0.4 });
  gsap.from('.hero-description', { opacity: 0, y: 30, duration: 1.2, ease: 'power4.out', delay: 0.6 });
  gsap.from('.hero-quote', { opacity: 0, x: -30, duration: 1, ease: 'power3.out', delay: 0.8 });
  gsap.from('.btn-group', { opacity: 0, y: 20, duration: 1, ease: 'power3.out', delay: 0.9 });

  // Scroll Reveal sections
  const fadeUpElements = document.querySelectorAll('.reinvention-card, .problem-card, .feature-premium-card, .checkmark-card, .team-card, .mentor-card, .supporter-card');
  fadeUpElements.forEach((el) => {
    gsap.from(el, {
      scrollTrigger: {
        trigger: el,
        start: 'top 85%',
        toggleActions: 'play none none none'
      },
      opacity: 0,
      y: 40,
      duration: 0.8,
      ease: 'power3.out'
    });
  });

  // Section 2: Why Safety Needs Reinvention timeline
  const steps = document.querySelectorAll('.timeline-step');
  const tlReinvention = gsap.timeline({
    scrollTrigger: {
      trigger: '#reinventionTimeline',
      start: 'top 75%',
      end: 'bottom 50%',
      scrub: true
    }
  });

  steps.forEach((step, index) => {
    if (index > 0) {
      tlReinvention.to(step, {
        onStart: () => step.classList.add('active'),
        onReverseComplete: () => step.classList.remove('active'),
        duration: 0.5
      });
    }
  });

  // Section 6: Engineering Exploded Component View (Scroll Pin and Split)
  const explodedView = document.getElementById('explodedViewContainer');
  const layers = document.querySelectorAll('.exploded-layer');
  const details = document.querySelectorAll('.engineering-feature');

  if (explodedView) {
    // ScrollTrigger to separate/explode components on scroll
    gsap.timeline({
      scrollTrigger: {
        trigger: '#engineering',
        start: 'top 30%',
        end: 'bottom 80%',
        scrub: 1,
        pin: false
      }
    })
    .to(layers, {
      y: (i, target) => {
        const offset = parseFloat(target.getAttribute('data-offset'));
        return offset;
      },
      rotateX: 45,
      rotateZ: (i) => i * 4,
      ease: 'power1.inOut'
    });

    // Handle highlit component description sync
    layers.forEach((layer) => {
      layer.addEventListener('mouseenter', () => {
        const layerClass = Array.from(layer.classList).find(c => c.startsWith('layer-')).replace('layer-', '');
        details.forEach(d => {
          if (d.getAttribute('data-layer') === layerClass) {
            d.classList.add('active');
            d.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
          } else {
            d.classList.remove('active');
          }
        });
        
        // Highlight layer
        gsap.to(layer, { scale: 1.1, filter: 'drop-shadow(0 0 15px rgba(126,58,242,0.6))', duration: 0.3 });
      });

      layer.addEventListener('mouseleave', () => {
        gsap.to(layer, { scale: 1, filter: 'none', duration: 0.3 });
      });
    });
  }

  // Section 7: How It Works active step highlights
  const howSteps = document.querySelectorAll('.how-step');
  howSteps.forEach((step) => {
    ScrollTrigger.create({
      trigger: step,
      start: 'top 60%',
      end: 'bottom 40%',
      onEnter: () => step.classList.add('active'),
      onLeaveBack: () => step.classList.remove('active'),
      toggleActions: 'play reverse play reverse'
    });
  });

  // Section 10: Comparison Table row highlights
  gsap.from('.comparison-table tbody tr', {
    scrollTrigger: {
      trigger: '.comparison-table',
      start: 'top 80%',
    },
    opacity: 0,
    y: 20,
    stagger: 0.1,
    duration: 0.8,
    ease: 'power3.out'
  });
}
