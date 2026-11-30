import React, { useState, useEffect, useRef } from 'react';
import Icon from './Icon';
import { COURSES, EQUIPMENT, WORKSHOPS, BANK_DETAILS, BRANCHES } from '../data/portalData';

const EMPTY = {
  name: '',
  phone: '',
  email: '',
  itemName: '',
  transactionId: '',
  studyCentre: `${BRANCHES[0].city} (${BRANCHES[0].name})`,
  notes: '',
};

function findItem(name) {
  const c = COURSES.find((x) => x.title === name);
  if (c) return { label: c.feeFormatted, amount: c.fee };
  const e = EQUIPMENT.find((x) => x.name === name);
  if (e) return { label: e.priceFormatted, amount: e.price };
  const w = WORKSHOPS.find((x) => x.title === name);
  if (w) return { label: w.feeFormatted, amount: w.fee };
  return null;
}

function Step({ n, title, children }) {
  return (
    <fieldset className="border-t border-line pt-7 first:border-0 first:pt-0">
      <legend className="sr-only">{title}</legend>
      <div className="flex items-center gap-3 mb-5" aria-hidden="true">
        <span className="w-8 h-8 rounded-full bg-ink text-white text-[15px] font-semibold flex items-center justify-center">{n}</span>
        <h3 className="text-[1.2rem]">{title}</h3>
      </div>
      <div className="space-y-5">{children}</div>
    </fieldset>
  );
}

function CopyLine({ label, value, mono }) {
  const [copied, setCopied] = useState(false);
  return (
    <div className="flex items-center justify-between gap-3 py-3 border-b border-line last:border-0">
      <div className="min-w-0">
        <span className="block text-[14px] text-muted">{label}</span>
        <span className={`block font-semibold text-[16px] break-words ${mono ? 'tracking-wide' : ''}`}>{value}</span>
      </div>
      <button
        type="button"
        onClick={() => {
          navigator.clipboard?.writeText(value);
          setCopied(true);
          setTimeout(() => setCopied(false), 1600);
        }}
        className="shrink-0 inline-flex items-center gap-1.5 text-[14px] font-medium text-brand px-2.5 py-1.5 rounded-md hover:bg-wash"
      >
        <Icon name={copied ? 'check' : 'copy'} size={16} />
        {copied ? 'Copied' : 'Copy'}
      </button>
    </div>
  );
}

export default function RegistrationForm({ initialItem = '', formId = 'registration-form' }) {
  const [formData, setFormData] = useState({ ...EMPTY, itemName: initialItem || '' });
  const [screenshotFile, setScreenshotFile] = useState(null);
  const [screenshotPreview, setScreenshotPreview] = useState(null);
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(null);
  const [showBank, setShowBank] = useState(false);
  const fileInputRef = useRef(null);

  useEffect(() => {
    if (initialItem) setFormData((prev) => ({ ...prev, itemName: initialItem }));
  }, [initialItem]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: null }));
  };

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      setErrors((p) => ({ ...p, screenshot: 'Upload an image file (PNG, JPG or WEBP).' }));
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      setErrors((p) => ({ ...p, screenshot: 'This image is larger than 5 MB. Upload a smaller one.' }));
      return;
    }
    setScreenshotFile(file);
    setErrors((p) => ({ ...p, screenshot: null }));
    const reader = new FileReader();
    reader.onloadend = () => setScreenshotPreview(reader.result);
    reader.readAsDataURL(file);
  };

  const removeScreenshot = () => {
    setScreenshotFile(null);
    setScreenshotPreview(null);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const validate = () => {
    const e = {};
    if (!formData.name.trim()) e.name = 'Enter your full name.';
    const digits = formData.phone.replace(/\D/g, '');
    if (!digits) e.phone = 'Enter your mobile number.';
    else if (digits.length !== 10) e.phone = 'Mobile number must be 10 digits.';
    if (!formData.email.trim()) e.email = 'Enter your email address.';
    else if (!/\S+@\S+\.\S+/.test(formData.email)) e.email = 'This email address looks incomplete.';
    if (!formData.itemName) e.itemName = 'Choose a course, workshop or equipment item.';
    if (!formData.transactionId.trim()) e.transactionId = 'Enter the UTR / transaction ID from your payment.';
    if (!screenshotFile) e.screenshot = 'Upload a screenshot of your payment.';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) {
      const first = document.querySelector(`#${formId} [aria-invalid="true"]`);
      if (first) first.focus();
      return;
    }
    setSubmitted({
      ...formData,
      refNumber: 'ACT-' + Math.floor(100000 + Math.random() * 900000),
    });
    document.getElementById(formId)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const reset = () => {
    setSubmitted(null);
    setFormData({ ...EMPTY });
    removeScreenshot();
  };

  const item = findItem(formData.itemName);
  const qrHref = `/pay-qr?${new URLSearchParams({
    ...(formData.itemName ? { item: formData.itemName } : {}),
    ...(item && item.amount ? { amount: String(item.amount) } : {}),
  }).toString()}`;

  const err = (name) => (errors[name] ? <p className="field-error" id={`${formId}-${name}-err`}>{errors[name]}</p> : null);
  const aria = (name) => ({
    'aria-invalid': errors[name] ? 'true' : undefined,
    'aria-describedby': errors[name] ? `${formId}-${name}-err` : undefined,
  });

  return (
    <div id={formId} className="w-full max-w-[720px] mx-auto box p-6 sm:p-10 scroll-mt-24">
      {submitted ? (
        <div className="text-center py-6 fade-in" role="status">
          <span className="mx-auto w-14 h-14 rounded-full bg-brand-soft text-brand flex items-center justify-center">
            <Icon name="check" size={28} strokeWidth={2.2} />
          </span>
          <h3 className="mt-5 text-[1.6rem]">Registration received</h3>
          <p className="mt-2 text-muted max-w-md mx-auto">
            Thank you, {submitted.name}. The Trust office will check your payment and confirm on WhatsApp
            within 1–2 working days.
          </p>

          <dl className="mt-8 text-left border border-line rounded-xl divide-y divide-line">
            {[
              ['Reference number', submitted.refNumber],
              ['Registered for', submitted.itemName],
              ['Mobile', `+91 ${submitted.phone}`],
              ['Transaction ID', submitted.transactionId],
            ].map(([k, v]) => (
              <div key={k} className="flex justify-between gap-6 px-5 py-3.5">
                <dt className="text-muted">{k}</dt>
                <dd className="font-semibold text-right break-words min-w-0">{v}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-4 text-[15px] text-muted">Keep the reference number for any follow-up.</p>

          <button type="button" onClick={reset} className="btn btn-outline mt-8">
            Submit another registration
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} noValidate className="space-y-8">
          <Step n="1" title="Your details">
            <div>
              <label className="field-label" htmlFor={`${formId}-name`}>
                Full name <span className="field-hint">(as it should appear on the certificate)</span>
              </label>
              <input
                id={`${formId}-name`}
                name="name"
                type="text"
                autoComplete="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="e.g. Rajesh Kumar Sharma"
                className="input"
                {...aria('name')}
              />
              {err('name')}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label className="field-label" htmlFor={`${formId}-phone`}>
                  Mobile <span className="field-hint">(WhatsApp)</span>
                </label>
                <div className="relative">
                  <span className="absolute left-4 top-1/2 -translate-y-1/2 text-muted pointer-events-none">+91</span>
                  <input
                    id={`${formId}-phone`}
                    name="phone"
                    type="tel"
                    inputMode="numeric"
                    autoComplete="tel-national"
                    maxLength={10}
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="98765 43210"
                    className="input pl-14"
                    {...aria('phone')}
                  />
                </div>
                {err('phone')}
              </div>
              <div>
                <label className="field-label" htmlFor={`${formId}-email`}>Email</label>
                <input
                  id={`${formId}-email`}
                  name="email"
                  type="email"
                  autoComplete="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="you@example.com"
                  className="input"
                  {...aria('email')}
                />
                {err('email')}
              </div>
            </div>
          </Step>

          <Step n="2" title="What you are registering for">
            <div>
              <label className="field-label" htmlFor={`${formId}-item`}>Course, workshop or equipment</label>
              <select
                id={`${formId}-item`}
                name="itemName"
                value={formData.itemName}
                onChange={handleChange}
                className="input"
                {...aria('itemName')}
              >
                <option value="">Select one</option>
                <optgroup label="Courses">
                  {COURSES.map((c) => (
                    <option key={c.id} value={c.title}>{c.title} ({c.feeFormatted})</option>
                  ))}
                </optgroup>
                <optgroup label="Workshops">
                  {WORKSHOPS.map((w) => (
                    <option key={w.id} value={w.title}>{w.title}, {w.city} ({w.feeFormatted})</option>
                  ))}
                </optgroup>
                <optgroup label="Equipment">
                  {EQUIPMENT.map((e) => (
                    <option key={e.id} value={e.name}>{e.name} ({e.priceFormatted})</option>
                  ))}
                </optgroup>
              </select>
              {err('itemName')}
            </div>

            <div>
              <label className="field-label" htmlFor={`${formId}-centre`}>
                Study centre <span className="field-hint">(or delivery for equipment)</span>
              </label>
              <select
                id={`${formId}-centre`}
                name="studyCentre"
                value={formData.studyCentre}
                onChange={handleChange}
                className="input"
              >
                {BRANCHES.map((b) => (
                  <option key={b.id} value={`${b.city} (${b.name})`}>{b.city}: {b.name}</option>
                ))}
                <option value="Courier delivery (anywhere in India)">Courier delivery (anywhere in India)</option>
              </select>
            </div>
          </Step>

          <Step n="3" title="Payment">
            <div className="rounded-xl border border-line bg-wash p-5 sm:p-6">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <span className="text-muted">Amount to pay</span>
                <span className="text-[1.6rem] font-bold leading-none">
                  {item ? item.label : <span className="text-[16px] font-medium text-muted">Select an item above</span>}
                </span>
              </div>

              <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-3">
                <a href={qrHref} target="_blank" rel="noopener noreferrer" className="btn btn-primary w-full">
                  <Icon name="qr" size={20} />
                  Pay by QR code
                  <Icon name="external" size={16} className="opacity-80" />
                </a>
                <button
                  type="button"
                  onClick={() => setShowBank((v) => !v)}
                  aria-expanded={showBank}
                  className="btn btn-outline w-full"
                >
                  <Icon name="bank" size={20} />
                  {showBank ? 'Hide bank details' : 'Pay by bank transfer'}
                </button>
              </div>
              <p className="mt-3 text-[14px] text-muted">
                The QR code opens in a new tab, so this form stays filled in. Scan it with any UPI app.
              </p>

              {showBank && (
                <div className="mt-5 bg-white rounded-xl border border-line px-4 fade-in">
                  <CopyLine label="Account name" value={BANK_DETAILS.accountName} />
                  <CopyLine label="Account number" value={BANK_DETAILS.accountNumber} mono />
                  <CopyLine label="IFSC" value={BANK_DETAILS.ifscCode} mono />
                  <CopyLine label="UPI ID" value={BANK_DETAILS.upiId} />
                  <p className="py-3 text-[14px] text-muted">{BANK_DETAILS.bankName}, {BANK_DETAILS.branch}</p>
                </div>
              )}
            </div>

            <div>
              <label className="field-label" htmlFor={`${formId}-txn`}>
                UTR / transaction ID <span className="field-hint">(12 digits, shown in your payment app)</span>
              </label>
              <input
                id={`${formId}-txn`}
                name="transactionId"
                type="text"
                value={formData.transactionId}
                onChange={handleChange}
                placeholder="e.g. 439201928475"
                className="input tracking-wide"
                {...aria('transactionId')}
              />
              {err('transactionId')}
            </div>

            <div>
              <span className="field-label">Payment screenshot</span>
              {screenshotPreview ? (
                <div className="flex items-center justify-between gap-4 p-3 rounded-xl border border-line">
                  <div className="flex items-center gap-3 min-w-0">
                    <img src={screenshotPreview} alt="Your payment screenshot" className="w-16 h-16 object-cover rounded-lg border border-line" />
                    <div className="min-w-0">
                      <span className="block font-semibold truncate">{screenshotFile?.name}</span>
                      <span className="block text-[14px] text-muted">{(screenshotFile?.size / 1024).toFixed(0)} KB</span>
                    </div>
                  </div>
                  <button type="button" onClick={removeScreenshot} className="btn btn-ghost btn-sm text-danger">
                    Remove
                  </button>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className={`w-full rounded-xl border-2 border-dashed px-5 py-7 flex flex-col items-center text-center transition-colors hover:bg-wash ${
                    errors.screenshot ? 'border-danger' : 'border-[#cfd9d4]'
                  }`}
                >
                  <Icon name="upload" size={24} className="text-brand" />
                  <span className="mt-2 font-semibold">Upload screenshot</span>
                  <span className="text-[14px] text-muted">PNG, JPG or WEBP, up to 5 MB</span>
                </button>
              )}
              <input ref={fileInputRef} type="file" accept="image/*" onChange={handleFileChange} className="hidden" />
              {err('screenshot')}
            </div>
          </Step>

          <div className="pt-2">
            <button type="submit" className="btn btn-primary w-full min-h-[54px] text-[1.05rem]">
              Submit registration
            </button>
            <p className="mt-3 text-center text-[14px] text-muted">
              We confirm every registration on WhatsApp after checking the payment.
            </p>
          </div>
        </form>
      )}
    </div>
  );
}
