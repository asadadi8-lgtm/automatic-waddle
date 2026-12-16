/**
 * LUMA DIGITAL AGENCY — CLIENT SCRIPTS
 * Vanilla TypeScript / JavaScript
 * Features:
 *  - Sticky Navbar & Scroll State
 *  - Mobile Navigation Drawer & Keyboard Accessibility
 *  - Smooth Scroll Navigation with Offset
 *  - Active Section Observer
 *  - Animated Counters for Stats
 *  - Interactive Project Case Study Modal (No dead clicks)
 *  - Accessible Frontend Form Validation & Feedback
 *  - Back-to-Top Navigation
 */

interface CaseStudy {
  id: string;
  category: string;
  title: string;
  tagline: string;
  client: string;
  timeline: string;
  scope: string;
  challenge: string;
  solution: string;
  metrics: { value: string; label: string }[];
}

const CASE_STUDIES: Record<string, CaseStudy> = {
  nova: {
    id: 'nova',
    category: 'FinTech / Web Platform',
    title: 'Nova Finance',
    tagline: 'High-density institutional wealth intelligence platform.',
    client: 'Nova Capital Technologies (London / NYC)',
    timeline: '14 Weeks',
    scope: 'Interface Design · Component Architecture · Data Viz Engine',
    challenge: 'Nova needed to replace a fragmented legacy terminal with a unified, browser-native dashboard capable of visualizing high-frequency algorithmic liquidity data without compromising responsiveness.',
    solution: 'We engineered a bespoke dark-mode interface with tabular data density, sub-60ms SVG chart rendering, and an intuitive asset hierarchy that cut trade execution latency by 45%.',
    metrics: [
      { value: '+142%', label: 'Active Daily Engagement' },
      { value: '450ms', label: 'Average Query Render Time' },
      { value: '$4.2B', label: 'Assets Monitored in Q1' },
      { value: '99.4%', label: 'User Satisfaction Rating' },
    ],
  },
  arc: {
    id: 'arc',
    category: 'Architecture / Brand Experience',
    title: 'Arc Studio',
    tagline: 'Kinetic digital monograph for an international atelier.',
    client: 'Arc Architectural Atelier (Stockholm & Zurich)',
    timeline: '10 Weeks',
    scope: 'Brand Identity · Digital Monograph · Spatial Layouts',
    challenge: 'Arc required a digital presence that captured the tactile spatial quality of their built physical environments while maintaining minimal, editorial restraint.',
    solution: 'We designed a modular grid framework inspired by concrete brutalism and Swiss typographic principles, coupled with fluid viewport transitions and architectural wireframe visualizations.',
    metrics: [
      { value: '3.4x', label: 'Inbound Commission Inquiries' },
      { value: '4.8 min', label: 'Average Session Duration' },
      { value: 'Site of the Day', label: 'Awwwards & FWA Honors' },
      { value: '18', label: 'International Features' },
    ],
  },
  flow: {
    id: 'flow',
    category: 'E-Commerce / Direct-to-Consumer',
    title: 'Flow Commerce',
    tagline: 'Ultra-fast luxury lifestyle storefront with editorial storytelling.',
    client: 'Flow Goods Co. (San Francisco)',
    timeline: '12 Weeks',
    scope: 'Headless Commerce · UX Architecture · Conversion Optimization',
    challenge: 'Flow suffered from an outdated, sluggish checkout funnel that was bleeding mobile shoppers and failing to convey the luxury quality of their limited-edition hardware.',
    solution: 'We rebuilt their digital flagship from the ground up: sub-second instant routing, interactive 360 preview elements, and a frictionless 2-step checkout flow.',
    metrics: [
      { value: '+42%', label: 'Mobile Conversion Rate' },
      { value: '-38%', label: 'Cart Abandonment Drop' },
      { value: '0.8s', label: 'Time to Interactive' },
      { value: '$1.8M', label: 'First-Month GMV' },
    ],
  },
};

document.addEventListener('DOMContentLoaded', () => {
  initNavbar();
  initMobileMenu();
  initSmoothScroll();
  initScrollSpy();
  initStatCounters();
  initProjectModals();
  initContactForm();
  initBackToTop();
  initScrollReveal();
});

/**
 * 1. Sticky Navbar styling on scroll
 */
function initNavbar(): void {
  const navbar = document.getElementById('navbar');
  if (!navbar) return;

  const handleScroll = () => {
    if (window.scrollY > 40) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  };

  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();
}

/**
 * 2. Mobile Hamburger Menu Toggle with ARIA and keyboard handling
 */
function initMobileMenu(): void {
  const toggleBtn = document.getElementById('menuToggle');
  const mobileNav = document.getElementById('mobileNav');
  const mobileLinks = document.querySelectorAll('.mobile-nav-link');

  if (!toggleBtn || !mobileNav) return;

  const toggle = (forceState?: boolean) => {
    const isCurrentlyExpanded = toggleBtn.getAttribute('aria-expanded') === 'true';
    const nextState = typeof forceState === 'boolean' ? forceState : !isCurrentlyExpanded;

    toggleBtn.setAttribute('aria-expanded', String(nextState));
    if (nextState) {
      mobileNav.classList.add('open');
      document.body.style.overflow = 'hidden';
    } else {
      mobileNav.classList.remove('open');
      document.body.style.overflow = '';
    }
  };

  toggleBtn.addEventListener('click', () => toggle());

  mobileLinks.forEach((link) => {
    link.addEventListener('click', () => toggle(false));
  });

  // Close on Escape key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && mobileNav.classList.contains('open')) {
      toggle(false);
      toggleBtn.focus();
    }
  });

  // Close on resize to desktop
  window.addEventListener('resize', () => {
    if (window.innerWidth > 768 && mobileNav.classList.contains('open')) {
      toggle(false);
    }
  });
}

/**
 * 3. Smooth Scrolling with sticky header compensation
 */
function initSmoothScroll(): void {
  const links = document.querySelectorAll<HTMLAnchorElement>('a[href^="#"]');

  links.forEach((link) => {
    link.addEventListener('click', (e) => {
      const targetId = link.getAttribute('href');
      if (!targetId || targetId === '#') return;

      const targetEl = document.querySelector(targetId);
      if (targetEl) {
        e.preventDefault();
        const headerOffset = 80;
        const elementPosition = targetEl.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

        window.scrollTo({
          top: offsetPosition,
          behavior: 'smooth',
        });
      }
    });
  });
}

/**
 * 4. Active Section Navigation Observer
 */
function initScrollSpy(): void {
  const sections = document.querySelectorAll<HTMLElement>('section[id]');
  const navLinks = document.querySelectorAll<HTMLAnchorElement>('.nav-link');

  if (!sections.length || !navLinks.length) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const id = entry.target.getAttribute('id');
          navLinks.forEach((link) => {
            const href = link.getAttribute('href');
            if (href === `#${id}`) {
              link.classList.add('active');
            } else {
              link.classList.remove('active');
            }
          });
        }
      });
    },
    { threshold: 0.35 }
  );

  sections.forEach((sec) => observer.observe(sec));
}

/**
 * 5. Animated Numbers for Stats Section
 */
function initStatCounters(): void {
  const statElements = document.querySelectorAll<HTMLElement>('[data-stat-target]');
  if (!statElements.length) return;

  let hasAnimated = false;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting && !hasAnimated) {
          hasAnimated = true;
          statElements.forEach((el) => {
            const targetVal = parseFloat(el.getAttribute('data-stat-target') || '0');
            const suffix = el.getAttribute('data-stat-suffix') || '';
            const decimals = el.getAttribute('data-stat-decimal') === 'true';
            animateValue(el, targetVal, 1600, suffix, decimals);
          });
        }
      });
    },
    { threshold: 0.3 }
  );

  const statsSection = document.getElementById('stats');
  if (statsSection) {
    observer.observe(statsSection);
  }
}

function animateValue(
  el: HTMLElement,
  endValue: number,
  duration: number,
  suffix: string,
  decimals: boolean
): void {
  const startTime = performance.now();

  const update = (currentTime: number) => {
    const elapsed = currentTime - startTime;
    const progress = Math.min(elapsed / duration, 1);
    // Smooth ease-out cubic curve
    const easeOut = 1 - Math.pow(1 - progress, 3);
    const currentValue = easeOut * endValue;

    if (decimals) {
      el.textContent = `${currentValue.toFixed(1)}${suffix}`;
    } else {
      el.textContent = `${Math.floor(currentValue)}${suffix}`;
    }

    if (progress < 1) {
      requestAnimationFrame(update);
    } else {
      if (decimals) {
        el.textContent = `${endValue.toFixed(1)}${suffix}`;
      } else {
        el.textContent = `${endValue}${suffix}`;
      }
    }
  };

  requestAnimationFrame(update);
}

/**
 * 6. Interactive Case Study Modal
 */
function initProjectModals(): void {
  const modalOverlay = document.getElementById('projectModal');
  const closeBtn = document.getElementById('modalCloseBtn');
  const triggerButtons = document.querySelectorAll<HTMLButtonElement>('[data-project-trigger]');

  if (!modalOverlay || !closeBtn) return;

  const modalCategory = document.getElementById('modalCategory');
  const modalTitle = document.getElementById('modalTitle');
  const modalDesc = document.getElementById('modalDesc');
  const modalClient = document.getElementById('modalClient');
  const modalTimeline = document.getElementById('modalTimeline');
  const modalScope = document.getElementById('modalScope');
  const modalChallenge = document.getElementById('modalChallenge');
  const modalSolution = document.getElementById('modalSolution');
  const modalMetrics = document.getElementById('modalMetrics');

  const openModal = (projectId: string) => {
    const project = CASE_STUDIES[projectId];
    if (!project) return;

    if (modalCategory) modalCategory.textContent = project.category;
    if (modalTitle) modalTitle.textContent = project.title;
    if (modalDesc) modalDesc.textContent = project.tagline;
    if (modalClient) modalClient.textContent = project.client;
    if (modalTimeline) modalTimeline.textContent = project.timeline;
    if (modalScope) modalScope.textContent = project.scope;
    if (modalChallenge) modalChallenge.textContent = project.challenge;
    if (modalSolution) modalSolution.textContent = project.solution;

    if (modalMetrics) {
      modalMetrics.innerHTML = project.metrics
        .map(
          (m) => `
        <div class="modal-info-box">
          <div class="modal-info-label">${m.label}</div>
          <div class="modal-info-val">${m.value}</div>
        </div>
      `
        )
        .join('');
    }

    modalOverlay.classList.add('active');
    document.body.style.overflow = 'hidden';
    closeBtn.focus();
  };

  const closeModal = () => {
    modalOverlay.classList.remove('active');
    document.body.style.overflow = '';
  };

  triggerButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const pid = btn.getAttribute('data-project-trigger');
      if (pid) openModal(pid);
    });
  });

  closeBtn.addEventListener('click', closeModal);

  modalOverlay.addEventListener('click', (e) => {
    if (e.target === modalOverlay) {
      closeModal();
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modalOverlay.classList.contains('active')) {
      closeModal();
    }
  });
}

/**
 * 7. Accessible Frontend Form Validation & Feedback
 */
function initContactForm(): void {
  const form = document.getElementById('contactForm') as HTMLFormElement | null;
  const successAlert = document.getElementById('formSuccessAlert');

  if (!form) return;

  const nameInput = document.getElementById('userName') as HTMLInputElement | null;
  const emailInput = document.getElementById('userEmail') as HTMLInputElement | null;
  const typeSelect = document.getElementById('projectType') as HTMLSelectElement | null;
  const messageInput = document.getElementById('userMessage') as HTMLTextAreaElement | null;

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  const validateField = (
    input: HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement | null,
    errorId: string,
    condition: boolean
  ): boolean => {
    if (!input) return false;
    const errorEl = document.getElementById(errorId);
    if (!condition) {
      input.classList.add('error');
      input.setAttribute('aria-invalid', 'true');
      if (errorEl) errorEl.classList.add('visible');
      return false;
    } else {
      input.classList.remove('error');
      input.removeAttribute('aria-invalid');
      if (errorEl) errorEl.classList.remove('visible');
      return true;
    }
  };

  // Real-time blur checks
  nameInput?.addEventListener('blur', () => {
    validateField(nameInput, 'nameError', nameInput.value.trim().length >= 2);
  });

  emailInput?.addEventListener('blur', () => {
    validateField(emailInput, 'emailError', emailRegex.test(emailInput.value.trim()));
  });

  typeSelect?.addEventListener('change', () => {
    validateField(typeSelect, 'typeError', !!typeSelect.value);
  });

  messageInput?.addEventListener('blur', () => {
    validateField(messageInput, 'messageError', messageInput.value.trim().length >= 10);
  });

  // Submission handler
  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const isNameValid = validateField(nameInput, 'nameError', (nameInput?.value.trim().length || 0) >= 2);
    const isEmailValid = validateField(emailInput, 'emailError', emailRegex.test(emailInput?.value.trim() || ''));
    const isTypeValid = validateField(typeSelect, 'typeError', !!typeSelect?.value);
    const isMessageValid = validateField(messageInput, 'messageError', (messageInput?.value.trim().length || 0) >= 10);

    if (isNameValid && isEmailValid && isTypeValid && isMessageValid) {
      const submitBtn = form.querySelector('button[type="submit"]') as HTMLButtonElement | null;
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = 'Transmitting...';
      }

      setTimeout(() => {
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.textContent = 'Send Message';
        }

        form.reset();
        if (successAlert) {
          successAlert.classList.add('visible');
          successAlert.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
          setTimeout(() => {
            successAlert.classList.remove('visible');
          }, 6000);
        }
      }, 700);
    } else {
      // Focus first erroneous field
      if (!isNameValid) nameInput?.focus();
      else if (!isEmailValid) emailInput?.focus();
      else if (!isTypeValid) typeSelect?.focus();
      else if (!isMessageValid) messageInput?.focus();
    }
  });
}

/**
 * 8. Back to Top Button
 */
function initBackToTop(): void {
  const backToTopBtn = document.getElementById('backToTopBtn');
  if (!backToTopBtn) return;

  backToTopBtn.addEventListener('click', (e) => {
    e.preventDefault();
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  });
}

/**
 * 9. Scroll Reveal with IntersectionObserver
 */
function initScrollReveal(): void {
  const revealElements = document.querySelectorAll('.reveal');
  if (!revealElements.length) return;

  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    revealElements.forEach((el) => el.classList.add('revealed'));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
  );

  revealElements.forEach((el) => observer.observe(el));
}
