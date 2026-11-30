import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import Icon from '../components/Icon';
import PageHeader from '../components/PageHeader';
import { WORKSHOPS } from '../data/portalData';
import RegistrationForm from '../components/RegistrationForm';

const FORM_ID = 'workshop-reg-form';

function scrollToForm() {
  document.getElementById(FORM_ID)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

export default function WorkshopsPage() {
  const [searchParams] = useSearchParams();
  const [city, setCity] = useState('all');
  const [openId, setOpenId] = useState(null);
  const [selected, setSelected] = useState(searchParams.get('item') || '');

  useEffect(() => {
    const item = searchParams.get('item');
    if (item) {
      setSelected(item);
      setTimeout(scrollToForm, 50);
    }
  }, [searchParams]);

  const register = (title) => {
    setSelected(title);
    scrollToForm();
  };

  const cities = [['all', 'All cities'], ...WORKSHOPS.map((w) => [w.cityKey, w.city])].filter(
    (c, i, arr) => arr.findIndex((x) => x[0] === c[0]) === i
  );
  const list = WORKSHOPS.filter((w) => city === 'all' || w.cityKey === city);

  return (
    <>
      <PageHeader
        title="Upcoming workshops"
        intro="Two-day practical camps, weekend masterclasses and free health camps at our regional centres."
      />

      <section className="section pt-10">
        <div className="wrap">
          <div className="tabs" role="group" aria-label="Filter by city">
            {cities.map(([key, label]) => (
              <button key={key} type="button" className="tab" aria-pressed={city === key} onClick={() => setCity(key)}>
                {label}
              </button>
            ))}
          </div>

          <div className="mt-8 flex flex-col gap-5">
            {list.map((ws) => {
              const isSelected = selected === ws.title;
              const isOpen = openId === ws.id;
              return (
                <article
                  key={ws.id}
                  className={`rounded-card border bg-white overflow-hidden ${isSelected ? 'border-haldi shadow-[inset_4px_0_0_#c87941]' : 'border-line'}`}
                >
                  <div className="grid grid-cols-1 md:grid-cols-[96px_minmax(0,1fr)_auto] gap-0">
                    <div className="hidden md:flex flex-col items-center justify-start pt-7 border-r border-line bg-wash">
                      <span className="text-[2rem] font-bold leading-none">{ws.startDay}</span>
                      <span className="text-[15px] text-muted mt-1">{ws.startMonth}</span>
                    </div>

                    <div className="p-6 md:p-7">
                      <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-[15px] text-muted">
                        <span className="font-semibold text-brand">{ws.format}</span>
                        <span className="flex items-center gap-1.5"><Icon name="calendar" size={16} />{ws.dates}</span>
                        <span className="flex items-center gap-1.5"><Icon name="clock" size={16} />{ws.time}</span>
                      </div>
                      <h2 className="mt-2 text-[1.35rem] font-bold leading-snug tracking-normal" style={{ fontStretch: '100%' }}>{ws.title}</h2>
                      <p className="mt-3 flex gap-2 text-[16px] text-muted">
                        <Icon name="pin" size={18} className="mt-[3px] text-faint" />
                        {ws.venue}
                      </p>
                      <p className="mt-1.5 flex gap-2 text-[16px] text-muted">
                        <Icon name="user" size={18} className="mt-[3px] text-faint" />
                        {ws.trainer}
                      </p>

                      <button
                        type="button"
                        onClick={() => setOpenId(isOpen ? null : ws.id)}
                        aria-expanded={isOpen}
                        className="mt-4 inline-flex items-center gap-1.5 text-[15px] font-semibold text-brand hover:underline underline-offset-4"
                      >
                        {isOpen ? 'Hide what is covered' : 'What is covered'}
                        <Icon name="chevronDown" size={16} className={`transition-transform ${isOpen ? 'rotate-180' : ''}`} />
                      </button>
                      {isOpen && (
                        <ul className="mt-3 space-y-2 fade-in">
                          {ws.highlights.map((h) => (
                            <li key={h} className="flex gap-2 text-[16px]">
                              <Icon name="check" size={17} className="mt-[3px] text-brand" strokeWidth={2} />
                              <span>{h}</span>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>

                    <div className="px-6 pb-6 md:p-7 md:border-l border-line flex md:flex-col items-center md:items-stretch justify-between gap-3 md:w-[210px]">
                      <div>
                        <span className="block text-[1.5rem] font-bold leading-tight">{ws.feeFormatted}</span>
                        <span className="block text-[14px] text-haldi-dark font-medium">{ws.seatsLeft}</span>
                      </div>
                      <button type="button" onClick={() => register(ws.title)} className="btn btn-primary btn-sm md:w-full">
                        {isSelected ? 'Selected' : 'Register'}
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section section-wash">
        <div className="wrap">
          <div className="max-w-2xl mx-auto mb-10 text-center">
            <h2>Reserve your seat</h2>
            <p className="lead mt-3 mx-auto">Pay the workshop fee, then send us your payment details below.</p>
          </div>
          <RegistrationForm initialItem={selected} formId={FORM_ID} />
        </div>
      </section>
    </>
  );
}
