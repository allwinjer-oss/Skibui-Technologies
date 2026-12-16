/* ==========================================================================
   Skibui Technologies - Form Validation & Toast Notifications
   ========================================================================== */

(function () {
  function ensureToastContainer() {
    var container = document.getElementById('toastContainer');
    if (!container) {
      container = document.createElement('div');
      container.id = 'toastContainer';
      container.className = 'toast-container';
      container.setAttribute('aria-live', 'polite');
      document.body.appendChild(container);
    }
    return container;
  }

  function showToast(title, message, type) {
    var container = ensureToastContainer();
    var toast = document.createElement('div');
    var isError = type === 'error';
    toast.className = 'toast' + (isError ? ' error' : '');

    var iconSvg = isError
      ? '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><line x1="15" y1="9" x2="9" y2="15"></line><line x1="9" y1="9" x2="15" y2="15"></line></svg>'
      : '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>';

    toast.innerHTML =
      '<div class="toast-icon">' + iconSvg + '</div>' +
      '<div>' +
        '<div class="toast-title">' + escapeHtml(title) + '</div>' +
        '<div class="toast-msg">' + escapeHtml(message) + '</div>' +
      '</div>';

    container.appendChild(toast);

    setTimeout(function () {
      toast.style.opacity = '0';
      toast.style.transform = 'translateX(20px)';
      toast.style.transition = 'all 0.25s ease';
      setTimeout(function () {
        if (toast.parentNode) toast.parentNode.removeChild(toast);
      }, 260);
    }, 4500);
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function validateField(field) {
    var value = (field.value || '').trim();
    var rules = (field.getAttribute('data-validate') || '').split('|').filter(Boolean);
    var errorMsg = '';

    if (field.hasAttribute('required') && !value) {
      errorMsg = 'This field is required.';
    } else if (value && rules.indexOf('email') !== -1) {
      var emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
      if (!emailRe.test(value)) {
        errorMsg = 'Please enter a valid email address.';
      }
    } else if (value && rules.indexOf('phone') !== -1) {
      var digits = value.replace(/\D/g, '');
      if (digits.length < 10 || digits.length > 13) {
        errorMsg = 'Enter a valid 10-digit phone or WhatsApp number.';
      }
    } else if (value && rules.indexOf('min3') !== -1 && value.length < 3) {
      errorMsg = 'Please enter at least 3 characters.';
    } else if (value && rules.indexOf('min10') !== -1 && value.length < 10) {
      errorMsg = 'Please provide a brief description (at least 10 characters).';
    }

    var group = field.closest('.form-group');
    var errorEl = group ? group.querySelector('.error-text') : null;

    if (errorMsg) {
      field.classList.add('is-invalid');
      if (errorEl) errorEl.textContent = errorMsg;
      return false;
    }

    field.classList.remove('is-invalid');
    if (errorEl) errorEl.textContent = '';
    return true;
  }

  function validateForm(form) {
    var fields = form.querySelectorAll('input, select, textarea');
    var firstInvalid = null;
    var allValid = true;

    fields.forEach(function (field) {
      var ok = validateField(field);
      if (!ok) {
        allValid = false;
        if (!firstInvalid) firstInvalid = field;
      }
    });

    if (!allValid && firstInvalid) {
      firstInvalid.focus();
      showToast('Check Form Details', 'Please complete all highlighted fields accurately.', 'error');
    }

    return allValid;
  }

  function attachLiveValidation(form) {
    if (!form) return;
    form.querySelectorAll('input, select, textarea').forEach(function (field) {
      field.addEventListener('input', function () {
        if (field.classList.contains('is-invalid')) {
          validateField(field);
        }
      });
      field.addEventListener('change', function () {
        if (field.classList.contains('is-invalid')) {
          validateField(field);
        }
      });
    });
  }

  window.SkibuiValidation = {
    showToast: showToast,
    validateForm: validateForm,
    attachLiveValidation: attachLiveValidation,
    escapeHtml: escapeHtml
  };
})();
