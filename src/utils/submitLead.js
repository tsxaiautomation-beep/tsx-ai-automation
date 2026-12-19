import { COMPANY_INFO } from '../data/companyData';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/**
 * Validate contact inputs clearly before submission so no lead is lost to typos.
 */
export function validateLeadInput({ name = '', email = '', phone = '' }) {
  if (!name.trim() || name.trim().length < 2) {
    return 'Please enter your full name so we know who to address.';
  }
  if (!email.trim() || !EMAIL_RE.test(email.trim())) {
    return 'Please enter a valid email address (for example: name@company.com).';
  }
  const digits = phone.replace(/\D/g, '');
  if (!phone.trim() || digits.length < 7) {
    return 'Please enter a valid WhatsApp or phone number with country/city code.';
  }
  return '';
}

async function postFormSubmit(recipient, payload) {
  const res = await fetch(`https://formsubmit.co/ajax/${recipient}`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
    },
    body: JSON.stringify(payload),
  });
  const data = await res.json().catch(() => ({}));
  const isOkFlag = data.success === true || data.success === 'true';
  return { res, data, isOkFlag };
}

/**
 * Submit a lead or contact inquiry directly to both htm69404@gmail.com and
 * tahir@htmaiautomation.com via FormSubmit AJAX, plus secondary endpoint failover
 * and local Express persistence when on localhost.
 */
export async function submitLead({
  name,
  phone,
  email,
  company = '',
  service = '',
  message = '',
  source = 'HTM AI Automation Website',
  subjectPrefix = 'HTM AI Automation Lead',
}) {
  const validationError = validateLeadInput({ name, email, phone });
  if (validationError) {
    throw new Error(validationError);
  }

  const payload = {
    _subject: `${subjectPrefix}: ${name.trim()}`,
    _cc: COMPANY_INFO.formSubmitCc,
    _replyto: email.trim(),
    _template: 'table',
    _captcha: 'false',
    _url: typeof window !== 'undefined' ? window.location.href : COMPANY_INFO.domain,
    'Client Name': name.trim(),
    'WhatsApp / Phone': phone.trim(),
    'Client Email': email.trim(),
    ...(company ? { 'Company / Brand': company.trim() } : {}),
    ...(service ? { 'Service Needed': service } : {}),
    'Message / Requirements': message.trim() || 'Consultation request',
    'Submitted At': new Date().toISOString(),
    'Source': source,
  };

  let emailSent = false;
  let lastError = null;

  try {
    const primary = await postFormSubmit(COMPANY_INFO.formSubmitPrimary, payload);
    if (primary.res.ok && primary.isOkFlag) {
      emailSent = true;
    } else {
      lastError = primary.data?.message || `HTTP ${primary.res.status}`;
    }
  } catch (err) {
    lastError = err?.message || 'Network request failed';
  }

  // Automatic failover to business mailbox if primary endpoint fails or is unactivated
  if (!emailSent && COMPANY_INFO.formSubmitCc) {
    try {
      const backupPayload = { ...payload, _cc: COMPANY_INFO.formSubmitPrimary };
      const secondary = await postFormSubmit(COMPANY_INFO.formSubmitCc, backupPayload);
      if (secondary.res.ok && secondary.isOkFlag) {
        emailSent = true;
        lastError = null;
      } else if (!lastError) {
        lastError = secondary.data?.message || `HTTP ${secondary.res.status}`;
      }
    } catch {
      // Keep original error message
    }
  }

  // Local dev API log when running on localhost
  if (
    typeof window !== 'undefined' &&
    (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1')
  ) {
    fetch('http://localhost:5000/api/contact', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: name.trim(),
        phone: phone.trim(),
        email: email.trim(),
        company: company.trim(),
        service,
        details: message.trim(),
      }),
    }).catch(() => {});
  }

  if (!emailSent) {
    throw new Error(
      lastError ||
        `Email service could not confirm delivery right now. Please click WhatsApp or email ${COMPANY_INFO.email}.`
    );
  }

  return { ok: true, message: 'Sent successfully' };
}
