import React, { useState, useEffect } from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';
import Icon from './Icon';
import { TRUST_INFO } from '../data/portalData';

const LINKS = [
  { to: '/', label: 'Home', end: true },
  { to: '/courses', label: 'Courses' },
  { to: '/equipment', label: 'Equipment' },
  { to: '/workshops', label: 'Workshops' },
  { to: '/branches', label: 'Branches' },
  { to: '/about-us', label: 'About' },
  { to: '/payment-method', label: 'Payment' },
];

export default function Navbar({ onOpenContact }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const linkClass = ({ isActive }) =>
    `relative whitespace-nowrap py-2 text-[16px] transition-colors ${
      isActive
        ? 'text-ink font-semibold after:absolute after:left-0 after:right-0 after:-bottom-[3px] after:h-[2px] after:rounded-full after:bg-haldi'
        : 'text-muted hover:text-ink'
    }`;

  return (
    <header
      className={`fixed top-0 left-0 w-full z-50 bg-white h-[72px] border-b transition-shadow ${
        scrolled ? 'border-line shadow-[0_1px_12px_rgba(28,37,34,0.06)]' : 'border-line'
      }`}
    >
      <div className="wrap h-full flex items-center justify-between gap-6">
        <Link to="/" className="flex items-center gap-3 min-w-0">
          <img
            src={TRUST_INFO.logo}
            alt=""
            className="h-11 w-11 object-contain rounded-full border border-line shrink-0"
          />
          <span className="flex flex-col leading-tight min-w-0">
            <span className="font-bold text-[17px] text-ink truncate">Pracheen Aarogya</span>
            <span className="text-[13px] text-muted truncate">Research Institute &amp; Welfare Trust</span>
          </span>
        </Link>

        <nav className="hidden md:flex items-center gap-3" aria-label="Main">
          {LINKS.map((l) => (
            l.label === 'About' ? (
              <div key={l.to} className="group relative">
                <NavLink
                  to={l.to}
                  className={({ isActive }) => `${linkClass({ isActive })} inline-flex items-center gap-1`}
                >
                  {l.label}
                  <Icon name="chevronDown" size={14} />
                </NavLink>
                <div className="invisible absolute left-0 top-full z-50 min-w-40 translate-y-1 rounded-xl border border-line bg-white p-2 opacity-0 shadow-lg transition-all group-hover:visible group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100">
                  <NavLink to="/about-us" end className="block rounded-lg px-3 py-2 text-[15px] text-muted hover:bg-wash hover:text-ink">
                    About the Trust
                  </NavLink>
                  <NavLink to="/gallery" className="block rounded-lg px-3 py-2 text-[15px] text-muted hover:bg-wash hover:text-ink">
                    Gallery
                  </NavLink>
                </div>
              </div>
            ) : (
              <NavLink key={l.to} to={l.to} end={l.end} className={`${linkClass} text-[15px]`}>
                {l.label}
              </NavLink>
            )
          ))}
        </nav>

        <div className="flex items-center gap-2 shrink-0">
          <button type="button" onClick={onOpenContact} className="btn btn-primary btn-sm hidden xl:inline-flex">
            Contact us
          </button>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="md:hidden w-11 h-11 rounded-lg flex items-center justify-center text-ink hover:bg-wash"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
          >
            <Icon name={open ? 'close' : 'menu'} size={24} />
          </button>
        </div>
      </div>

      {open && (
        <div className="md:hidden bg-white border-b border-line shadow-[0_12px_24px_rgba(28,37,34,0.08)] max-h-[calc(100vh-72px)] overflow-y-auto fade-in">
          <nav className="wrap py-3 flex flex-col" aria-label="Mobile">
            {LINKS.map((l) => (
              <React.Fragment key={l.to}>
                <NavLink
                  to={l.to}
                  end={l.end}
                  className={({ isActive }) =>
                    `py-3.5 border-b border-line last:border-0 text-[17px] flex items-center justify-between ${
                      isActive ? 'text-brand font-semibold' : 'text-ink'
                    }`
                  }
                >
                  {l.label === 'About' ? 'About' : l.label}
                </NavLink>
                {l.label === 'About' && (
                  <NavLink
                    to="/gallery"
                    className={({ isActive }) =>
                      `py-3 border-b border-line pl-5 text-[16px] ${
                        isActive ? 'text-brand font-semibold' : 'text-muted'
                      }`
                    }
                  >
                    Gallery
                  </NavLink>
                )}
              </React.Fragment>
            ))}
            <Link to="/register" className="py-3.5 text-[17px] text-ink border-t border-line">
              Online registration
            </Link>
            <button type="button" onClick={() => { setOpen(false); onOpenContact(); }} className="btn btn-primary mt-3 mb-2 xl:hidden">
              Contact us
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
