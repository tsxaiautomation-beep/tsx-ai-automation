import { COMPANY_INFO } from '../data/companyData';

/**
 * Submit a lead or contact inquiry directly to both htm69404@gmail.com and
 * tahir@htmaiautomation.com via FormSubmit AJAX, plus local Express API when running locally.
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
  const payload = {
    _subject: `${subjectPrefix}: ${name || 'New Inquiry'}`,
    _cc: COMPANY_INFO.formSubmitCc,
    _replyto: email || COMPANY_INFO.email,
    _template: 'table',
    _captcha: 'false',
    _url: typeof window !== 'undefined' ? window.location.href : COMPANY_INFO.domain,
    'Client Name': name || 'Not provided',
    'WhatsApp / Phone': phone || 'Not provided',
    'Client Email': email || 'Not provided',
    ...(company ? { 'Company / Brand': company } : {}),
    ...(service ? { 'Service Needed': service } : {}),
    'Message / Requirements': message || 'Consultation request',
    'Submitted At': new Date().toISOString(),
    'Source': source,
  };

  let emailSent = false;
  let needsActivation = false;
  let lastError = null;

  try {
    const res = await fetch(`https://formsubmit.co/ajax/${COMPANY_INFO.formSubmitPrimary}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify(payload),
    });

    const data = await res.json().catch(() => ({}));
    const isOkFlag = data.success === true || data.success === 'true';

    if (res.ok && isOkFlag) {
      emailSent = true;
    } else if (typeof data.message === 'string' && /activate/i.test(data.message)) {
      needsActivation = true;
      lastError = data.message;
    } else {
      lastError = data.message || `HTTP ${res.status}`;
    }
  } catch (err) {
    lastError = err?.message || 'Network request failed';
  }

  // Only attempt local dev API when actually running on localhost
  if (
    typeof window !== 'undefined' &&
    (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1')
  ) {
    fetch('http://localhost:5000/api/contact', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name,
        phone,
        email,
        company,
        service,
        details: message,
      }),
    }).catch(() => {});
  }

  if (!emailSent && !needsActivation) {
    throw new Error(lastError || 'Failed to deliver email.');
  }

  return { ok: true, needsActivation, message: lastError || 'Sent successfully' };
}
