/* ==========================================================================
   Skibui Technologies - Modal Manager & Shared Quote/Consultation Modal
   ========================================================================== */

(function () {
  function openModal(modalId) {
    var modal = document.getElementById(modalId);
    if (!modal) return;
    modal.classList.add('open');
    document.body.classList.add('modal-open');
    var focusTarget = modal.querySelector('input, select, textarea, button.modal-close');
    if (focusTarget) {
      setTimeout(function () { focusTarget.focus(); }, 60);
    }
  }

  function closeModal(modalId) {
    var modal = typeof modalId === 'string' ? document.getElementById(modalId) : modalId;
    if (!modal) return;
    modal.classList.remove('open');
    if (!document.querySelector('.modal-backdrop.open')) {
      document.body.classList.remove('modal-open');
    }
  }

  function closeAllModals() {
    document.querySelectorAll('.modal-backdrop.open').forEach(function (m) {
      m.classList.remove('open');
    });
    document.body.classList.remove('modal-open');
  }

  function ensureSharedQuoteModal() {
    if (document.getElementById('quoteModal')) return;

    var modalHtml =
      '<div class="modal-backdrop" id="quoteModal" role="dialog" aria-modal="true" aria-labelledby="quoteModalTitle">' +
        '<div class="modal-dialog">' +
          '<div class="modal-header">' +
            '<div>' +
              '<h3 class="modal-title" id="quoteModalTitle">Request a Free Consultation / Quote</h3>' +
              '<p class="modal-subtitle">Tell us about your software, web, mobile, or marketing goals.</p>' +
            '</div>' +
            '<button type="button" class="modal-close" data-close-modal="quoteModal" aria-label="Close modal">' +
              '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>' +
            '</button>' +
          '</div>' +
          '<div class="modal-body">' +
            '<form id="quoteForm" novalidate>' +
              '<div class="form-grid">' +
                '<div class="form-group">' +
                  '<label class="form-label" for="quoteName">Full Name *</label>' +
                  '<input class="form-control" id="quoteName" name="name" type="text" placeholder="e.g. Karthik Sundaram" data-validate="min3" required />' +
                  '<span class="error-text"></span>' +
                '</div>' +
                '<div class="form-group">' +
                  '<label class="form-label" for="quoteEmail">Email Address *</label>' +
                  '<input class="form-control" id="quoteEmail" name="email" type="email" placeholder="you@company.com" data-validate="email" required />' +
                  '<span class="error-text"></span>' +
                '</div>' +
                '<div class="form-group">' +
                  '<label class="form-label" for="quotePhone">Phone / WhatsApp *</label>' +
                  '<input class="form-control" id="quotePhone" name="phone" type="tel" placeholder="+91 98765 43210" data-validate="phone" required />' +
                  '<span class="error-text"></span>' +
                '</div>' +
                '<div class="form-group">' +
                  '<label class="form-label" for="quoteCompany">Company / Organization *</label>' +
                  '<input class="form-control" id="quoteCompany" name="company" type="text" placeholder="Your Business or Startup" data-validate="min3" required />' +
                  '<span class="error-text"></span>' +
                '</div>' +
              '</div>' +
              '<div class="form-group">' +
                '<label class="form-label" for="quoteService">Required Service *</label>' +
                '<select class="form-control" id="quoteService" name="service" required>' +
                  '<option value="">Select a service</option>' +
                  '<option value="Website Development">Website Development</option>' +
                  '<option value="MERN Stack Development">MERN Stack Development</option>' +
                  '<option value="React Applications">React Applications</option>' +
                  '<option value="Android App Development">Android App Development</option>' +
                  '<option value="UI/UX Design">UI/UX Design</option>' +
                  '<option value="E-Commerce Development">E-Commerce Development</option>' +
                  '<option value="Digital Marketing">Digital Marketing</option>' +
                  '<option value="SEO Optimization">SEO Optimization</option>' +
                  '<option value="Custom Software Development">Custom Software Development</option>' +
                  '<option value="Training & Internship Consultation">Training & Internship Consultation</option>' +
                  '<option value="Final Year Project Guidance">Final Year Project Guidance</option>' +
                '</select>' +
                '<span class="error-text"></span>' +
              '</div>' +
              '<div class="form-group">' +
                '<label class="form-label" for="quoteDesc">Project Description *</label>' +
                '<textarea class="form-control" id="quoteDesc" name="description" placeholder="Briefly describe your goals, timeline, and key features..." data-validate="min10" required></textarea>' +
                '<span class="error-text"></span>' +
              '</div>' +
              '<button type="submit" class="btn btn-primary" style="width:100%">Submit Quote Request</button>' +
            '</form>' +
          '</div>' +
        '</div>' +
      '</div>';

    document.body.insertAdjacentHTML('beforeend', modalHtml);

    var quoteForm = document.getElementById('quoteForm');
    if (window.SkibuiValidation) {
      window.SkibuiValidation.attachLiveValidation(quoteForm);
      quoteForm.addEventListener('submit', function (e) {
        e.preventDefault();
        if (!window.SkibuiValidation.validateForm(quoteForm)) return;
        var selectedService = document.getElementById('quoteService').value || 'your project';
        window.SkibuiValidation.showToast(
          'Quote Request Sent!',
          'Our Viluppuram engineering team will contact you shortly regarding ' + selectedService + '.',
          'success'
        );
        quoteForm.reset();
        closeModal('quoteModal');
      });
    }
  }

  function openQuoteModal(serviceName) {
    ensureSharedQuoteModal();
    var select = document.getElementById('quoteService');
    if (select && serviceName) {
      select.value = serviceName;
    }
    openModal('quoteModal');
  }

  document.addEventListener('DOMContentLoaded', function () {
    ensureSharedQuoteModal();

    // Global click bindings for modals
    document.addEventListener('click', function (e) {
      var closeBtn = e.target.closest('[data-close-modal]');
      if (closeBtn) {
        closeModal(closeBtn.getAttribute('data-close-modal'));
        return;
      }

      if (e.target.classList.contains('modal-backdrop')) {
        closeModal(e.target);
        return;
      }

      var quoteTrigger = e.target.closest('[data-open-quote]');
      if (quoteTrigger) {
        e.preventDefault();
        openQuoteModal(quoteTrigger.getAttribute('data-open-quote'));
      }
    });

    // Escape key closes active modal
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') {
        closeAllModals();
      }
    });
  });

  window.SkibuiModal = {
    open: openModal,
    close: closeModal,
    closeAll: closeAllModals,
    openQuote: openQuoteModal
  };
})();
