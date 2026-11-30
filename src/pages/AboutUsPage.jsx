import React from 'react';
import { Link } from 'react-router-dom';
import Icon from '../components/Icon';
import { TRUST_INFO } from '../data/portalData';

const ABOUT_IMAGE =
  'https://lh3.googleusercontent.com/aida-public/AB6AXuDbBCB_p6pFpt1NloL_H2V8jmYrYoUBdWl7uH1txZPyJhsSPVocLl6VddQ3l7wL_tHUDJMUj7mvdBO3VRLvgoRk69NyuVUFCGldnET6KRxr2pcpPYG1ZtoadJU1d1IXUG5Eh6m23VQ5B3OnVIy9vZoTWKulaRKhqHObDLenvpooaNIx0v3ZTZmdVRYfN2HR5Z1ieSOx5X0uujy6Ra2Xxwziqj5479133z0NZfquVaU';

const TRUSTEES = [
  { initials: 'SKV', name: 'Dr. S. K. Verma', role: 'Chief Trustee and Academic Dean', text: 'DAT, MD (Alternative Medicine), with 28 years of clinical practice and teaching.' },
  { initials: 'AS', name: 'Prof. Ananya Sen', role: 'Director of Clinical Research', text: 'Brought Sujok and ear reflexology into the syllabus at our western centres.' },
  { initials: 'RV', name: 'Dr. R. Venkatraman', role: 'Dean of Examinations', text: 'Runs the exams and the certificate register across all centres.' },
];

const STATS = [
  [TRUST_INFO.stats.certifiedStudents, 'students certified'],
  [TRUST_INFO.stats.affiliatedCentres, 'affiliated centres'],
  [TRUST_INFO.stats.statesCovered, 'states'],
];

export default function AboutUsPage() {
  return (
    <>
      <section className="border-b border-line">
        <div className="wrap py-12 md:py-20 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h1>About the Trust</h1>
            <p className="lead mt-5">
              Pracheen Aarogya Research Institute and Welfare Trust teaches acupressure and other drugless therapies
              to anyone who wants to learn them properly, from homemakers caring for family to practitioners
              running clinics.
            </p>
            <p className="mt-4 text-muted max-w-[62ch]">
              Acupressure in India has long been taught in scattered ways, with different charts and different
              methods from one teacher to the next. The Trust was set up to fix that: one syllabus, one set of
              point charts, supervised practicals, and exams held the same way at every centre.
            </p>
            <p className="mt-6 text-[15px] text-faint">Registered under the Indian Trusts Act, Reg. No. {TRUST_INFO.registrationNo}</p>
          </div>
          <div className="rounded-[20px] overflow-hidden border border-line aspect-[4/3] bg-wash">
            <img src={ABOUT_IMAGE} alt="Students in an anatomy and meridian class" className="w-full h-full object-cover" />
          </div>
        </div>
      </section>

      <section className="bg-wash border-b border-line">
        <dl className="wrap py-10 grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-0">
          {STATS.map(([n, label], i) => (
            <div key={label} className={`${i > 0 ? 'sm:pl-8 sm:border-l border-line' : ''}`}>
              <dd className="text-[2.4rem] font-bold leading-none">{n}</dd>
              <dt className="mt-2 text-muted">{label}</dt>
            </div>
          ))}
        </dl>
      </section>

      <section className="section">
        <div className="wrap grid grid-cols-1 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] gap-12">
          <div>
            <h2>What we do</h2>
          </div>
          <ul className="space-y-6">
            {[
              ['Courses and exams', 'Certificate, diploma and master diploma courses with a common syllabus and centrally held exams.'],
              ['Supervised practicals', 'Every student practises on real patients at an affiliated centre, under a senior practitioner.'],
              ['Free health camps', 'Regular camps where volunteers treat people who cannot afford care, and show simple self-care points.'],
              ['Tools for students', 'Charts, probes and rollers made to the same standard used in class, for students and clinics.'],
            ].map(([t, d]) => (
              <li key={t} className="flex gap-4 pb-6 border-b border-line last:border-0">
                <Icon name="point" size={22} className="mt-1 text-brand" />
                <div>
                  <h3 className="text-[1.15rem]">{t}</h3>
                  <p className="mt-1 text-muted">{d}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section section-wash">
        <div className="wrap">
          <h2>Trustees and board of studies</h2>
          <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
            {TRUSTEES.map((t) => (
              <div key={t.name} className="box p-7">
                <span className="w-14 h-14 rounded-full bg-brand-soft text-brand font-bold flex items-center justify-center">{t.initials}</span>
                <h3 className="mt-5 text-[1.2rem]">{t.name}</h3>
                <p className="text-[15px] text-haldi-dark font-medium mt-0.5">{t.role}</p>
                <p className="mt-3 text-muted text-[16px]">{t.text}</p>
              </div>
            ))}
          </div>
          <div className="mt-12 flex flex-wrap gap-3">
            <Link to="/courses" className="btn btn-primary">See courses</Link>
            <Link to="/branches" className="btn btn-outline">Find a centre</Link>
          </div>
        </div>
      </section>
    </>
  );
}
