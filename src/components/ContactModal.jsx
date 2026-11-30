import React, { useEffect, useState } from 'react';
import Icon from './Icon';
import { TRUST_INFO } from '../data/portalData';

function Row({ icon, label, children, action }) {
  return (
    <div className="flex items-start gap-4 py-4 border-b border-line last:border-0">
      <span className="w-10 h-10 rounded-full bg-wash border border-line text-brand flex items-center justify-center shrink-0">
        <Icon name={icon} size={18} />
      </span>
      <div className="flex-1 min-w-0">
        <span className="block text-[14px] text-muted">{label}</span>
        <div className="text-[17px] font-semibold text-ink break-words">{children}</div>
      </div>
      {action}
    </div>
  );
}

export default function ContactModal({ isOpen, onClose }) {
  const [copied, setCopied] = useState('');

  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && onClose();
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', onKey);
    }
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const copy = (text, key) => {
    navigator.clipboard?.writeText(text);
    setCopied(key);
    setTimeout(() => setCopied(''), 1800);
  };

  const CopyBtn = ({ text, k }) => (
    <button
      type="button"
      onClick={() => copy(text, k)}
      className="text-[14px] text-brand font-medium px-2 py-1 rounded-md hover:bg-wash shrink-0 mt-2"
    >
      {copied === k ? 'Copied' : 'Copy'}
    </button>
  );

  return (
    <div className="fixed inset-0 z-[100] flex items-end sm:items-center justify-center sm:p-4 bg-[rgba(20,32,29,0.55)]" role="dialog" aria-modal="true" aria-labelledby="contact-title">
      <div className="absolute inset-0" onClick={onClose} />
      <div className="relative w-full sm:max-w-lg bg-white rounded-t-2xl sm:rounded-2xl border border-line p-6 sm:p-8 max-h-[92vh] overflow-y-auto fade-in">
        <button
          type="button"
          aria-label="Close"
          onClick={onClose}
          className="absolute top-4 right-4 w-10 h-10 rounded-full flex items-center justify-center text-muted hover:text-ink hover:bg-wash"
        >
          <Icon name="close" size={20} />
        </button>

        <h2 id="contact-title" className="text-[1.8rem]">Contact us</h2>
        <p className="text-muted mt-2 pr-8">
          For admissions, equipment orders, branch queries or anything else.
        </p>

        <div className="mt-4">
          <Row
            icon="whatsapp"
            label="WhatsApp"
            action={
              <a href="https://wa.me/919876543210" target="_blank" rel="noopener noreferrer" className="btn btn-primary btn-sm mt-1">
                Chat
              </a>
            }
          >
            {TRUST_INFO.whatsapp}
          </Row>
          <Row icon="phone" label="Toll-free helpline" action={<CopyBtn text={TRUST_INFO.tollFree} k="toll" />}>
            <a href={`tel:${TRUST_INFO.tollFree}`} className="hover:text-brand">{TRUST_INFO.tollFree}</a>
          </Row>
          <Row icon="mail" label="Email" action={<CopyBtn text={TRUST_INFO.email} k="email" />}>
            <a href={`mailto:${TRUST_INFO.email}`} className="hover:text-brand">{TRUST_INFO.email}</a>
          </Row>
          <Row icon="pin" label="Office">
            <span className="font-normal text-[16px] leading-snug block">{TRUST_INFO.address}</span>
            <span className="block text-[14px] font-normal text-muted mt-1">{TRUST_INFO.hours}</span>
          </Row>
        </div>
      </div>
    </div>
  );
}
