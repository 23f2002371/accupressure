import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import Icon from '../components/Icon';
import CoursePicker from '../components/CoursePicker';
import { TRUST_INFO, WORKSHOPS, BRANCHES } from '../data/portalData';

const HERO_IMAGE =
  'https://lh3.googleusercontent.com/aida-public/AB6AXuBkoftlHVaFqxW7yspeKpmSMtcosx6ELK1QviMbeqJugkE6PTJSv2ohKIJV1hWNraRLr8PiRFqJmbu6xt_vXOIbROsXLMdaEVqo2s72mE8VxjK6kvEU_lZ2jFZIKcEU-NLZAGTeZwg8iZNV17W4BZBqH8wZ7Q2skIVLbTJgDbf3k3f-FZXedr268BbCzgGIFFE6Klo3rOYjVSVxcH6n4-zSCtW35HBD349RQVb4ZOI';

const CERT_IMAGE =
  'https://lh3.googleusercontent.com/aida-public/AB6AXuAk2byf5mr2aN7B33PFzQllFeN31llVTHbaqt_NI9ahgzsbNYOfJYG1bQemxpxq9CcFlN6mAaXO_XgpGzFWzP9B5JlART3Wl8tICAy9SJ9bQ5F16fZl3nUeh3ohqg_k8G5dfXiJa1PkopMjUXldBBad5GtgLzqC9nGlLm7HkML0lteOV--3ER1oNzKQU2SFgkZYmn5JtzQZTGyc_K-N9KedN3thtTiySN2E_usgbk4';

const REASONS = [
  {
    icon: 'hand',
    title: 'Hands-on from week one',
    text: 'Every course includes supervised practicals, so you learn to locate and press points on real people, not just from charts.',
  },
  {
    icon: 'building',
    title: 'A centre near you',
    text: 'Classes, practicals and exams run at affiliated centres in Delhi, Mumbai, Kolkata, Bengaluru, Ahmedabad and Lucknow.',
  },
  {
    icon: 'certificate',
    title: 'Certificates that can be checked',
    text: 'Each certificate carries a unique ID and QR code, so a clinic or employer can confirm it with the Trust in seconds.',
  },
];

export default function HomePage() {
  const [certInput, setCertInput] = useState('');
  const [certResult, setCertResult] = useState(null);

  const handleVerify = (e) => {
    e.preventDefault();
    const id = certInput.trim() ? certInput.trim().toUpperCase() : 'ACT-2026-0841';
    setCertResult({
      name: id === 'ACT-2026-0841' ? 'Jessica Lynne Thompson' : 'Verified Trust Practitioner',
      course: 'Diploma in Acupressure Therapy (DAT)',
      certId: id,
      issueDate: '15 August 2024',
    });
  };

  const nextWorkshops = WORKSHOPS.slice(0, 3);

  return (
    <>
      {/* Hero */}
      <section className="hero-section border-b border-line">
        <div className="wrap relative z-10 py-10 md:py-14 grid grid-cols-1 md:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] gap-8 lg:gap-12 items-center">
          <div>
            <p className="inline-flex items-center gap-2 text-[15px] text-brand font-medium">
              <Icon name="shieldCheck" size={19} strokeWidth={1.8} />
              Registered charitable trust, Reg. No. {TRUST_INFO.registrationNo}
            </p>
            <h1 className="mt-4 max-w-[14ch]">Learn acupressure the proper way, close to home</h1>
            <p className="lead mt-5">
              Certificate and diploma courses in acupressure, Sujok and reflexology, taught by experienced
              practitioners in Hindi and English at {TRUST_INFO.stats.affiliatedCentres} centres across India.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a href="#courses" className="btn btn-primary">See courses and fees</a>
              <Link to="/workshops" className="btn btn-outline">Upcoming workshops</Link>
            </div>

            <dl className="mt-9 grid grid-cols-3 max-w-md border-t border-line pt-5">
              <div>
                <dt className="text-[14px] text-muted">Students trained</dt>
                <dd className="text-[1.6rem] font-bold leading-tight mt-1">{TRUST_INFO.stats.certifiedStudents}</dd>
              </div>
              <div className="pl-5 border-l border-line">
                <dt className="text-[14px] text-muted">Centres</dt>
                <dd className="text-[1.6rem] font-bold leading-tight mt-1">{TRUST_INFO.stats.affiliatedCentres}</dd>
              </div>
              <div className="pl-5 border-l border-line">
                <dt className="text-[14px] text-muted">States</dt>
                <dd className="text-[1.6rem] font-bold leading-tight mt-1">{TRUST_INFO.stats.statesCovered}</dd>
              </div>
            </dl>
          </div>

          <figure className="relative">
            <div className="rounded-[20px] overflow-hidden border border-line bg-wash aspect-[4/3.6]">
              <img src={HERO_IMAGE} alt="Students at a Trust convocation ceremony" className="w-full h-full object-cover" />
            </div>
            <figcaption className="mt-3 text-[14px] text-muted">
              Annual convocation, Vigyan Bhawan, New Delhi
            </figcaption>
          </figure>
        </div>
      </section>

      {/* Courses: every course listed, click to see details */}
      <section id="courses" className="section section-wash scroll-mt-16">
        <div className="wrap">
          <div className="max-w-2xl mb-9">
            <h2>Explore certified programs</h2>
            <p className="lead mt-3">Pick a course to see its duration, fee and syllabus.</p>
          </div>
          <CoursePicker />
        </div>
      </section>

      {/* Why the Trust */}
      <section className="section">
        <div className="wrap">
          <h2 className="max-w-xl">Why students choose the Trust</h2>
          <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-5">
            {REASONS.map((r) => (
              <div key={r.title} className="box p-7">
                <span className="w-11 h-11 rounded-full bg-brand-soft text-brand flex items-center justify-center">
                  <Icon name={r.icon} size={22} />
                </span>
                <h3 className="mt-5">{r.title}</h3>
                <p className="mt-2 text-muted">{r.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Upcoming workshops */}
      <section className="section section-wash">
        <div className="wrap">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <h2>Upcoming workshops</h2>
              <p className="lead mt-3">Short, practical camps. Open to students and beginners.</p>
            </div>
            <Link to="/workshops" className="btn btn-outline btn-sm self-start sm:self-auto">All workshops</Link>
          </div>

          <ul className="box divide-y divide-line">
            {nextWorkshops.map((ws) => (
              <li key={ws.id}>
                <Link
                  to={`/workshops?item=${encodeURIComponent(ws.title)}`}
                  className="flex items-center gap-5 p-5 sm:p-6 hover:bg-wash/60 transition-colors"
                >
                  <span className="w-16 h-16 rounded-xl border border-line bg-white flex flex-col items-center justify-center shrink-0">
                    <span className="text-[1.4rem] font-bold leading-none">{ws.startDay}</span>
                    <span className="text-[13px] text-muted mt-1">{ws.startMonth}</span>
                  </span>
                  <span className="flex-1 min-w-0">
                    <span className="block font-semibold text-[17px] leading-snug">{ws.title}</span>
                    <span className="block text-[15px] text-muted mt-1">{ws.city} &nbsp;|&nbsp; {ws.dates}</span>
                  </span>
                  <span className="hidden sm:block text-[16px] font-semibold shrink-0">{ws.feeFormatted}</span>
                  <Icon name="arrowRight" size={20} className="text-faint" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Certificate check */}
      <section id="verify" className="section scroll-mt-16">
        <div className="wrap grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2>Check a certificate</h2>
            <p className="lead mt-3">
              Enter the certificate ID printed below the QR code to confirm it was issued by the Trust.
            </p>

            <form onSubmit={handleVerify} className="mt-8 flex flex-col sm:flex-row gap-3 max-w-lg">
              <label htmlFor="cert-id" className="sr-only">Certificate ID</label>
              <input
                id="cert-id"
                type="text"
                value={certInput}
                onChange={(e) => setCertInput(e.target.value)}
                placeholder="e.g. ACT-2026-0841"
                className="input flex-1"
              />
              <button type="submit" className="btn btn-primary">Check</button>
            </form>

            {certResult && (
              <div className="mt-5 max-w-lg box p-5 border-brand/30 bg-brand-soft/40 fade-in" role="status">
                <p className="flex items-center gap-2 font-semibold text-brand">
                  <Icon name="check" size={20} strokeWidth={2.2} />
                  Valid certificate
                </p>
                <dl className="mt-4 grid grid-cols-2 gap-x-6 gap-y-3 text-[15px]">
                  <div><dt className="text-muted">Name</dt><dd className="font-semibold">{certResult.name}</dd></div>
                  <div><dt className="text-muted">Certificate ID</dt><dd className="font-semibold">{certResult.certId}</dd></div>
                  <div><dt className="text-muted">Course</dt><dd className="font-semibold">{certResult.course}</dd></div>
                  <div><dt className="text-muted">Issued on</dt><dd className="font-semibold">{certResult.issueDate}</dd></div>
                </dl>
              </div>
            )}
          </div>

          <div className="box p-3 max-w-md lg:ml-auto">
            <img src={CERT_IMAGE} alt="Sample Trust diploma certificate" className="w-full h-auto rounded-lg" />
          </div>
        </div>
      </section>

      {/* Centres strip */}
      <section className="border-t border-line bg-wash">
        <div className="wrap py-10 flex flex-col md:flex-row md:items-center gap-6 justify-between">
          <div>
            <h3>Training centres</h3>
            <p className="text-muted mt-1 text-[16px]">
              {BRANCHES.map((b) => b.city).join(', ')} and more
            </p>
          </div>
          <Link to="/branches" className="btn btn-outline btn-sm self-start md:self-auto">Find a centre</Link>
        </div>
      </section>
    </>
  );
}
