import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import Icon from '../components/Icon';
import PageHeader from '../components/PageHeader';
import { BANK_DETAILS } from '../data/portalData';

function CopyRow({ label, value }) {
  const [copied, setCopied] = useState(false);
  return (
    <div className="flex items-center justify-between gap-4 py-4 border-b border-line last:border-0">
      <div className="min-w-0">
        <span className="block text-[14px] text-muted">{label}</span>
        <span className="block text-[17px] font-semibold break-words">{value}</span>
      </div>
      <button
        type="button"
        onClick={() => {
          navigator.clipboard?.writeText(value);
          setCopied(true);
          setTimeout(() => setCopied(false), 1600);
        }}
        className="inline-flex items-center gap-1.5 text-[14px] font-medium text-brand px-2.5 py-1.5 rounded-md hover:bg-wash shrink-0"
      >
        <Icon name={copied ? 'check' : 'copy'} size={16} />
        {copied ? 'Copied' : 'Copy'}
      </button>
    </div>
  );
}

export default function PaymentMethodPage() {
  return (
    <>
      <PageHeader
        title="Payment details"
        intro="Pay course fees, workshop fees and equipment orders by UPI or bank transfer. There is no extra charge for either."
      />

      <section className="section pt-12">
        <div className="wrap grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
          {/* UPI */}
          <div className="box p-6 sm:p-8">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 rounded-full bg-brand-soft text-brand flex items-center justify-center"><Icon name="qr" size={20} /></span>
              <h2 className="text-[1.4rem] tracking-normal" style={{ fontStretch: '100%' }}>UPI / QR code</h2>
            </div>
            <div className="mt-6 flex flex-col sm:flex-row gap-6 items-center sm:items-start">
              <div className="w-52 h-52 p-3 rounded-xl border border-line bg-white shrink-0">
                <img src={BANK_DETAILS.qrImage} alt={`UPI QR code for ${BANK_DETAILS.upiId}`} className="w-full h-full object-contain" />
              </div>
              <div className="flex-1 w-full">
                <p className="text-muted">Scan with Google Pay, PhonePe, Paytm, BHIM or your bank app.</p>
                <div className="mt-3 border-t border-line">
                  <CopyRow label="UPI ID" value={BANK_DETAILS.upiId} />
                </div>
                <a href="/pay-qr" target="_blank" rel="noopener noreferrer" className="btn btn-outline btn-sm mt-2">
                  Open QR full screen <Icon name="external" size={16} />
                </a>
              </div>
            </div>
          </div>

          {/* Bank */}
          <div className="box p-6 sm:p-8">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 rounded-full bg-brand-soft text-brand flex items-center justify-center"><Icon name="bank" size={20} /></span>
              <h2 className="text-[1.4rem] tracking-normal" style={{ fontStretch: '100%' }}>Bank transfer (NEFT / IMPS / RTGS)</h2>
            </div>
            <div className="mt-4">
              <CopyRow label="Account name" value={BANK_DETAILS.accountName} />
              <CopyRow label="Account number" value={BANK_DETAILS.accountNumber} />
              <CopyRow label="IFSC" value={BANK_DETAILS.ifscCode} />
              <div className="py-4">
                <span className="block text-[14px] text-muted">Bank and branch</span>
                <span className="block text-[17px] font-semibold">{BANK_DETAILS.bankName}</span>
                <span className="block text-muted">{BANK_DETAILS.branch}</span>
              </div>
            </div>
          </div>
        </div>

        <div className="wrap mt-6">
          <div className="rounded-card border border-haldi/50 bg-haldi-soft p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div>
              <h3>After paying</h3>
              <p className="mt-2 text-ink/80 max-w-2xl">
                Take a screenshot showing the 12-digit UTR / transaction ID, then fill in the registration form and
                upload it. The Trust office confirms your registration on WhatsApp.
              </p>
            </div>
            <Link to="/register" className="btn btn-primary self-start md:self-auto">Go to registration form</Link>
          </div>
        </div>
      </section>
    </>
  );
}
