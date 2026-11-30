import React, { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import Icon from '../components/Icon';
import { BANK_DETAILS, TRUST_INFO } from '../data/portalData';

/*
  Opened in a new tab from the registration form ("Pay by QR code").
  Shows the Trust's UPI QR large enough to scan, plus the amount and item.
*/
export default function PayQrPage() {
  const [params] = useSearchParams();
  const [copied, setCopied] = useState(false);
  const item = params.get('item') || '';
  const amount = Number(params.get('amount')) || 0;
  const amountLabel = amount ? `₹${amount.toLocaleString('en-IN')}` : '';

  const upiLink = `upi://pay?${new URLSearchParams({
    pa: BANK_DETAILS.upiId,
    pn: BANK_DETAILS.accountName,
    cu: 'INR',
    ...(amount ? { am: String(amount) } : {}),
    ...(item ? { tn: item.slice(0, 60) } : {}),
  }).toString()}`;

  const copyUpi = () => {
    navigator.clipboard?.writeText(BANK_DETAILS.upiId);
    setCopied(true);
    setTimeout(() => setCopied(false), 1600);
  };

  return (
    <div className="min-h-screen bg-wash flex flex-col">
      <header className="bg-white border-b border-line">
        <div className="wrap h-16 flex items-center gap-3">
          <img src={TRUST_INFO.logo} alt="" className="h-9 w-9 rounded-full border border-line object-contain" />
          <span className="font-semibold">Pracheen Aarogya Trust</span>
        </div>
      </header>

      <main className="flex-1 wrap py-10 sm:py-14 flex justify-center">
        <div className="w-full max-w-md">
          <div className="box p-6 sm:p-8 text-center">
            <h1 className="text-[1.9rem]">Scan to pay</h1>
            {item ? (
              <p className="mt-2 text-muted">{item}</p>
            ) : (
              <p className="mt-2 text-muted">Course, workshop or equipment fee</p>
            )}
            {amountLabel && <p className="mt-3 text-[2.2rem] font-bold leading-none">{amountLabel}</p>}

            <div className="mt-7 mx-auto w-full max-w-[300px] aspect-square p-4 rounded-2xl border border-line bg-white">
              <img src={BANK_DETAILS.qrImage} alt={`UPI QR code for ${BANK_DETAILS.upiId}`} className="w-full h-full object-contain" />
            </div>

            <p className="mt-5 text-[15px] text-muted">Works with Google Pay, PhonePe, Paytm, BHIM and bank apps</p>

            <div className="mt-5 flex items-center justify-between gap-3 rounded-xl border border-line px-4 py-3 text-left">
              <div className="min-w-0">
                <span className="block text-[14px] text-muted">UPI ID</span>
                <span className="block font-semibold break-words">{BANK_DETAILS.upiId}</span>
              </div>
              <button type="button" onClick={copyUpi} className="inline-flex items-center gap-1.5 text-[14px] font-medium text-brand px-2.5 py-1.5 rounded-md hover:bg-wash shrink-0">
                <Icon name={copied ? 'check' : 'copy'} size={16} />
                {copied ? 'Copied' : 'Copy'}
              </button>
            </div>

            {/* On a phone the QR can't be scanned from the same screen, so offer the UPI app directly */}
            <a href={upiLink} className="btn btn-primary w-full mt-4 sm:hidden">
              Open UPI app to pay
            </a>
          </div>

          <div className="box p-6 mt-4">
            <h2 className="text-[1.15rem] font-semibold tracking-normal" style={{ fontStretch: '100%' }}>After you pay</h2>
            <ol className="mt-3 space-y-2 text-[16px] text-ink/90 list-decimal pl-5">
              <li>Take a screenshot of the payment confirmation.</li>
              <li>Note the 12-digit UTR / transaction ID.</li>
              <li>Go back to the registration form tab and enter both.</li>
            </ol>
            <button type="button" onClick={() => window.close()} className="btn btn-outline w-full mt-5">
              Close this tab
            </button>
          </div>

          <p className="mt-6 text-center text-[14px] text-muted">
            Trouble paying? Call {TRUST_INFO.tollFree}
          </p>
        </div>
      </main>
    </div>
  );
}
