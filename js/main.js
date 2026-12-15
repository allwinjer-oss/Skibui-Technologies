/* ==========================================================================
   Skibui Technologies - Main Initialization, Services, FAQ & Contact Form
   ========================================================================== */

(function () {
  var SERVICES = [
    {
      id: 'website-dev',
      title: 'Website Development',
      icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><line x1="2" y1="12" x2="22" y2="12"></line><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path></svg>',
      description: 'Fast, responsive business websites, institutional portals, and landing pages engineered for trust and conversion.',
      deliverables: ['Responsive Mobile-First UI', 'SEO-Ready Semantic Architecture', 'SSL, Domain & Hosting Launch'],
      tags: ['HTML5', 'CSS3', 'JavaScript', 'Performance']
    },
    {
      id: 'mern-dev',
      title: 'MERN Stack Development',
      icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="16 18 22 12 16 6"></polyline><polyline points="8 6 2 12 8 18"></polyline></svg>',
      description: 'Full-stack cloud web platforms built on MongoDB, Express.js, React, and Node.js with role-based dashboards.',
      deliverables: ['RESTful APIs & JWT Auth', 'Admin Analytics Dashboard', 'Scalable Database Schema'],
      tags: ['MongoDB', 'Express', 'React', 'Node.js']
    },
    {
      id: 'react-apps',
      title: 'React Applications',
      icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="2"></rect><path d="M3 9h18"></path><path d="M9 21V9"></path></svg>',
      description: 'Interactive Single Page Applications (SPAs), SaaS client portals, and real-time enterprise web interfaces.',
      deliverables: ['Modular Component Library', 'State Management & API Sync', 'Lighthouse Speed Optimization'],
      tags: ['React', 'TypeScript / ES6', 'REST / GraphQL']
    },
    {
      id: 'android-apps',
      title: 'Android App Development',
      icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="2" width="14" height="20" rx="2" ry="2"></rect><line x1="12" y1="18" x2="12.01" y2="18"></line></svg>',
      description: 'Native and cross-platform Android mobile applications for retail, delivery, education, and local service businesses.',
      deliverables: ['Play Store Ready APK / AAB', 'Push Notifications & Auth', 'Cloud API Integration'],
      tags: ['Kotlin / Java', 'React Native', 'Firebase']
    },
    {
      id: 'ui-ux-design',
      title: 'UI/UX Design',
      icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 19l7-7 3 3-7 7-3-3z"></path><path d="M18 13l-1.5-7.5L2 2l3.5 14.5L13 18l5-5z"></path><path d="M2 2l7.586 7.586"></path></svg>',
      description: 'User-centered product research, wireframes, clickable Figma prototypes, and cohesive brand design systems.',
      deliverables: ['User Journey & Wireframes', 'High-Fidelity Figma Prototype', 'Developer Design Tokens'],
      tags: ['Figma', 'Design Systems', 'Prototyping']
    },
    {
      id: 'ecommerce-dev',
      title: 'E-Commerce Development',
      icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="21" r="1"></circle><circle cx="20" cy="21" r="1"></circle><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path></svg>',
      description: 'Custom online storefronts with inventory management, coupon engines, GST invoicing, and UPI/payment gateway readiness.',
      deliverables: ['Product Catalog & Cart Flow', 'Order & Inventory Admin Panel', 'Payment & WhatsApp Alerts'],
      tags: ['MERN / Next', 'Razorpay Ready', 'Admin CMS']
    },
    {
      id: 'digital-marketing',
      title: 'Digital Marketing',
      icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 3v18h18"></path><path d="M18.7 8l-5.1 5.2-2.8-2.7L7 14.3"></path></svg>',
      description: 'ROI-driven Meta Ads, Google Ads, social media management, and lead-generation funnels tailored for regional & national brands.',
      deliverables: ['Targeted Ad Campaigns', 'Creative & Copy Strategy', 'Monthly Conversion Reports'],
      tags: ['Meta Ads', 'Google Ads', 'Lead Funnels']
    },
    {
      id: 'seo-optimization',
      title: 'SEO Optimization',
      icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>',
      description: 'Technical SEO, on-page keyword optimization, Google Business Profile ranking, and Core Web Vitals tuning.',
      deliverables: ['Full Technical SEO Audit', 'Local Maps & Schema Setup', 'Organic Traffic Growth Plan'],
      tags: ['Technical SEO', 'Local GMB', 'Search Console']
    },
    {
      id: 'custom-software',
      title: 'Custom Software Development',
      icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="3" width="20" height="14" rx="2"></rect><line x1="8" y1="21" x2="16" y2="21"></line><line x1="12" y1="17" x2="12" y2="21"></line></svg>',
      description: 'Tailor-made billing, ERP, clinic/school management, and automation tools built specifically around your business workflow.',
      deliverables: ['Requirement Analysis & Architecture', 'Custom Role-Based Software', 'Staff Training & Ongoing Support'],
      tags: ['Custom ERP', 'Cloud / Desktop', 'Automation']
    }
  ];

  function createServiceCard(service) {
    var delivHtml = service.deliverables
      .map(function (d) {
        return (
          '<li>' +
            '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>' +
            '<span>' + d + '</span>' +
          '</li>'
        );
      })
      .join('');

    var tagsHtml = service.tags
      .map(function (t) {
        return '<span class="tag">' + t + '</span>';
      })
      .join('');

    return (
      '<article class="glass-card">' +
        '<div class="icon-box">' + service.icon + '</div>' +
        '<h3>' + service.title + '</h3>' +
        '<p style="margin-top:10px;font-size:0.94rem;">' + service.description + '</p>' +
        '<ul class="deliverables-list">' + delivHtml + '</ul>' +
        '<div class="tag-list">' + tagsHtml + '</div>' +
        '<div class="card-footer-actions">' +
          '<button type="button" class="btn btn-primary btn-sm" data-open-quote="' + service.title + '">Request a Quote</button>' +
        '</div>' +
      '</article>'
    );
  }

  function renderServices() {
    var servicesGrid = document.getElementById('servicesGrid');
    if (servicesGrid) {
      servicesGrid.innerHTML = SERVICES.map(createServiceCard).join('');
    }

    var homeServicesGrid = document.getElementById('homeFeaturedServices');
    if (homeServicesGrid) {
      var featured = SERVICES.slice(0, 3);
      homeServicesGrid.innerHTML = featured.map(createServiceCard).join('');
    }
  }

  function initFaqAccordion() {
    var items = document.querySelectorAll('.faq-item');
    if (!items.length) return;

    items.forEach(function (item) {
      var btn = item.querySelector('.faq-question');
      var answer = item.querySelector('.faq-answer');
      if (!btn || !answer) return;

      btn.addEventListener('click', function () {
        var isOpen = item.classList.contains('open');

        items.forEach(function (other) {
          other.classList.remove('open');
          var otherAns = other.querySelector('.faq-answer');
          var otherBtn = other.querySelector('.faq-question');
          if (otherAns) otherAns.style.maxHeight = null;
          if (otherBtn) otherBtn.setAttribute('aria-expanded', 'false');
        });

        if (!isOpen) {
          item.classList.add('open');
          answer.style.maxHeight = answer.scrollHeight + 'px';
          btn.setAttribute('aria-expanded', 'true');
        }
      });
    });
  }

  function initScrollReveal() {
    var revealEls = document.querySelectorAll('[data-reveal]');
    if (!revealEls.length) return;

    if (!('IntersectionObserver' in window)) {
      revealEls.forEach(function (el) { el.classList.add('revealed'); });
      return;
    }

    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('revealed');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -30px 0px' }
    );

    revealEls.forEach(function (el) { observer.observe(el); });
  }

  function initContactForm() {
    var contactForm = document.getElementById('contactEnquiryForm');
    if (!contactForm || !window.SkibuiValidation) return;

    // Pre-select enquiry type from URL query parameter if present
    var params = new URLSearchParams(window.location.search);
    var typeParam = params.get('type');
    var select = document.getElementById('contactEnquiryType');
    if (typeParam && select) {
      Array.from(select.options).forEach(function (opt) {
        if (opt.value.toLowerCase().indexOf(typeParam.toLowerCase()) !== -1) {
          select.value = opt.value;
        }
      });
    }

    window.SkibuiValidation.attachLiveValidation(contactForm);

    contactForm.addEventListener('submit', function (e) {
      e.preventDefault();
      if (!window.SkibuiValidation.validateForm(contactForm)) return;

      var name = document.getElementById('contactFullName').value.trim();
      var type = document.getElementById('contactEnquiryType').value;

      window.SkibuiValidation.showToast(
        'Enquiry Received, ' + name + '!',
        'Thank you for contacting Skibui Technologies regarding ' + type + '. We will respond within a few business hours.',
        'success'
      );

      var successBanner = document.getElementById('contactSuccessBanner');
      if (successBanner) {
        successBanner.style.display = 'block';
      }

      contactForm.reset();
    });
  }

  document.addEventListener('DOMContentLoaded', function () {
    renderServices();
    initFaqAccordion();
    initScrollReveal();
    initContactForm();

    if (window.lucide && typeof window.lucide.createIcons === 'function') {
      window.lucide.createIcons();
    }
  });
})();
