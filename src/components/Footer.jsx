import React from 'react';
import { Link } from 'react-router-dom';
import Icon from './Icon';
import { TRUST_INFO } from '../data/portalData';

export default function Footer({ onOpenContact }) {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#14201d] text-[#c9d4cf]">
      <div className="wrap pt-16 pb-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1.2fr] gap-12">
        <div className="max-w-sm">
          <div className="flex items-center gap-3">
            <img src={TRUST_INFO.logo} alt="" className="h-12 w-12 rounded-full object-contain bg-white" />
            <span className="text-white font-bold text-lg leading-tight">
              Pracheen Aarogya Research Institute &amp; Welfare Trust
            </span>
          </div>
          <p className="mt-5 text-[15px] leading-relaxed">
            A registered non-profit trust teaching acupressure and drugless healing through certificate and
            diploma courses, workshops and free health camps across India.
          </p>
          <p className="mt-4 text-[14px] text-[#93a39c]">Trust Reg. No. {TRUST_INFO.registrationNo}</p>
        </div>

        <div>
          <h4 className="text-white text-[16px] font-semibold mb-4">Explore</h4>
          <ul className="grid grid-cols-2 lg:grid-cols-1 gap-x-6 gap-y-2.5 text-[15px]">
            <li><Link to="/courses" className="hover:text-white">Courses</Link></li>
            <li><Link to="/equipment" className="hover:text-white">Equipment</Link></li>
            <li><Link to="/workshops" className="hover:text-white">Workshops</Link></li>
            <li><Link to="/branches" className="hover:text-white">Branches</Link></li>
            <li><Link to="/gallery" className="hover:text-white">Gallery</Link></li>
            <li><Link to="/about-us" className="hover:text-white">About the Trust</Link></li>
            <li><Link to="/payment-method" className="hover:text-white">Payment details</Link></li>
            <li><Link to="/register" className="hover:text-white">Online registration</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-white text-[16px] font-semibold mb-4">Get in touch</h4>
          <ul className="space-y-3.5 text-[15px]">
            <li className="flex gap-3">
              <Icon name="phone" size={18} className="mt-1 text-haldi" />
              <span>
                <a href={`tel:${TRUST_INFO.tollFree}`} className="text-white hover:underline">{TRUST_INFO.tollFree}</a>
                <span className="block text-[14px] text-[#93a39c]">{TRUST_INFO.hours}</span>
              </span>
            </li>
            <li className="flex gap-3">
              <Icon name="mail" size={18} className="mt-1 text-haldi" />
              <a href={`mailto:${TRUST_INFO.supportEmail}`} className="hover:text-white break-all">{TRUST_INFO.supportEmail}</a>
            </li>
            <li className="flex gap-3">
              <Icon name="pin" size={18} className="mt-1 text-haldi" />
              <span>{TRUST_INFO.address}</span>
            </li>
          </ul>
          <button
            type="button"
            onClick={onOpenContact}
            className="mt-6 btn btn-sm bg-transparent text-white border-[#3a4a45] hover:border-white"
          >
            All contact options
          </button>
        </div>
      </div>

      <div className="border-t border-[#26332f]">
        <div className="wrap py-6 text-[14px] text-[#8a9a93]">
          © {year} Pracheen Aarogya Research Institute and Welfare Trust
        </div>
      </div>
    </footer>
  );
}
