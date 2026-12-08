/**
 * FalconEdge Infotech — Contact Form Validation & FormSubmit AJAX Integration
 * Target Email: info.falconedge@gmail.com
 */
document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('falconContactForm');
  if (!form) return;

  const submitBtn = document.getElementById('contactSubmitBtn');
  const btnText = submitBtn.querySelector('.btn-text');
  const btnSpinner = submitBtn.querySelector('.spinner-border');
  const alertBox = document.getElementById('formFeedbackAlert');

  // Pre-select service if passed via URL query (?service=Meta+Ads+Management)
  const urlParams = new URLSearchParams(window.location.search);
  const preselectedService = urlParams.get('service');
  const serviceSelect = document.getElementById('interestedService');
  if (preselectedService && serviceSelect) {
    Array.from(serviceSelect.options).forEach((opt) => {
      if (opt.value.toLowerCase() === preselectedService.toLowerCase()) {
        opt.selected = true;
      }
    });
  }

  const showAlert = (type, message) => {
    alertBox.className = `alert alert-${type} mt-4 mb-0`;
    alertBox.innerHTML = message;
    alertBox.classList.remove('d-none');
    alertBox.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  };

  const validateEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim());
  const validatePhone = (phone) => /^[+]?[\d\s\-()]{8,18}$/.test(phone.trim());

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    alertBox.classList.add('d-none');

    // Honeypot spam check
    const honey = form.querySelector('input[name="_honey"]');
    if (honey && honey.value.trim() !== '') {
      return;
    }

    const fullName = document.getElementById('fullName');
    const companyName = document.getElementById('companyName');
    const emailAddress = document.getElementById('emailAddress');
    const phoneNumber = document.getElementById('phoneNumber');
    const interestedService = document.getElementById('interestedService');
    const budgetRange = document.getElementById('budgetRange');
    const projectDescription = document.getElementById('projectDescription');

    let isValid = true;

    // Reset validation states
    [fullName, emailAddress, phoneNumber, interestedService, projectDescription].forEach((field) => {
      field.classList.remove('is-invalid', 'is-valid');
    });

    if (fullName.value.trim().length < 2) {
      fullName.classList.add('is-invalid');
      isValid = false;
    } else {
      fullName.classList.add('is-valid');
    }

    if (!validateEmail(emailAddress.value)) {
      emailAddress.classList.add('is-invalid');
      isValid = false;
    } else {
      emailAddress.classList.add('is-valid');
    }

    if (!validatePhone(phoneNumber.value)) {
      phoneNumber.classList.add('is-invalid');
      isValid = false;
    } else {
      phoneNumber.classList.add('is-valid');
    }

    if (!interestedService.value) {
      interestedService.classList.add('is-invalid');
      isValid = false;
    } else {
      interestedService.classList.add('is-valid');
    }

    if (projectDescription.value.trim().length < 15) {
      projectDescription.classList.add('is-invalid');
      isValid = false;
    } else {
      projectDescription.classList.add('is-valid');
    }

    if (!isValid) {
      showAlert(
        'danger',
        '<i class="bi bi-exclamation-triangle-fill me-2"></i>Please review the highlighted fields and provide valid contact and project details.'
      );
      return;
    }

    // Loading state
    submitBtn.disabled = true;
    btnText.textContent = 'Sending Inquiry...';
    btnSpinner.classList.remove('d-none');

    const payload = {
      name: fullName.value.trim(),
      company: companyName.value.trim() || 'Not Provided',
      email: emailAddress.value.trim(),
      phone: phoneNumber.value.trim(),
      service: interestedService.value,
      budget: budgetRange.value || 'Not Specified',
      message: projectDescription.value.trim(),
      _subject: `New Inquiry from ${fullName.value.trim()} — FalconEdge Infotech`,
      _template: 'table',
      _captcha: 'true'
    };

    try {
      const response = await fetch('https://formsubmit.co/ajax/info.falconedge@gmail.com', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json'
        },
        body: JSON.stringify(payload)
      });

      const result = await response.json();

      if (response.ok && (result.success === 'true' || result.success === true)) {
        showAlert(
          'success',
          '<i class="bi bi-check-circle-fill me-2"></i><strong>Thank you!</strong> Your project inquiry has been delivered to FalconEdge Infotech. Our team will review your requirements and respond shortly.'
        );
        form.reset();
        form.querySelectorAll('.is-valid').forEach((el) => el.classList.remove('is-valid'));
      } else {
        throw new Error(result.message || 'Submission could not be verified by the mail server.');
      }
    } catch (error) {
      showAlert(
        'warning',
        `<i class="bi bi-info-circle-fill me-2"></i>We could not confirm automated delivery right now. Please email us directly at <a href="mailto:info.falconedge@gmail.com" class="fw-bold text-decoration-underline">info.falconedge@gmail.com</a> or message us on <a href="https://wa.me/918838393954?text=Hello%20FalconEdge%20Infotech%2C%20I%20would%20like%20to%20know%20more%20about%20your%20services." target="_blank" rel="noopener noreferrer" class="fw-bold text-decoration-underline">WhatsApp (+91 8838393954)</a>.`
      );
    } finally {
      submitBtn.disabled = false;
      btnText.textContent = 'Send Project Inquiry';
      btnSpinner.classList.add('d-none');
    }
  });
});