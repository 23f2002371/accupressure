import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import Icon from '../components/Icon';
import { COURSES } from '../data/portalData';
import RegistrationForm from '../components/RegistrationForm';

const FORM_ID = 'course-reg-form';

function scrollToForm() {
  const el = document.getElementById(FORM_ID);
  if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

export default function CoursesPage() {
  const [searchParams] = useSearchParams();
  const [openSyllabus, setOpenSyllabus] = useState(null);
  const [selected, setSelected] = useState(searchParams.get('item') || '');

  useEffect(() => {
    const item = searchParams.get('item');
    if (item) {
      setSelected(item);
      setTimeout(scrollToForm, 50);
    }
  }, [searchParams]);

  const apply = (title) => {
    setSelected(title);
    scrollToForm();
  };

  return (
    <>
      <section className="section pt-12 md:pt-16">
        <div className="wrap">
          <div className="max-w-2xl">
            <h1>Training courses</h1>
            <p className="lead mt-4">
              {COURSES.length} courses, from a 4-week masterclass to a 1-year master diploma, taught in Hindi and
              English with supervised practicals.
            </p>
          </div>

          <div className="mt-10 flex flex-col gap-5">
            {COURSES.map((course) => {
              const isSelected = selected === course.title;
              const isOpen = openSyllabus === course.id;
              return (
                <article
                  key={course.id}
                  className={`rounded-card border bg-white overflow-hidden transition-colors ${
                    isSelected ? 'border-haldi shadow-[inset_4px_0_0_#c87941]' : 'border-line'
                  }`}
                >
                  <div className="grid grid-cols-1 md:grid-cols-[260px_minmax(0,1fr)] lg:grid-cols-[300px_minmax(0,1fr)_220px]">
                    <div className="aspect-[16/9] md:aspect-auto md:h-full bg-wash border-b md:border-b-0 md:border-r border-line">
                      <img src={course.image} alt={course.title} className="w-full h-full object-cover" />
                    </div>

                    <div className="p-6 md:p-7">
                      <p className="text-[15px] font-medium text-haldi-dark">{course.categoryLabel}</p>
                      <h2 className="mt-1 text-[1.45rem] font-bold tracking-normal leading-snug" style={{ fontStretch: '100%' }}>
                        {course.title}
                      </h2>
                      <p className="mt-2 text-muted max-w-[60ch]">{course.shortDescription}</p>

                      <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-[15px] text-ink">
                        <li className="flex items-center gap-2"><Icon name="clock" size={17} className="text-brand" />{course.duration}</li>
                        <li className="flex items-center gap-2"><Icon name="hand" size={17} className="text-brand" />{course.mode}</li>
                        <li className="flex items-center gap-2"><Icon name="user" size={17} className="text-brand" />{course.language}</li>
                      </ul>

                      <button
                        type="button"
                        onClick={() => setOpenSyllabus(isOpen ? null : course.id)}
                        aria-expanded={isOpen}
                        className="mt-5 inline-flex items-center gap-1.5 text-[15px] font-semibold text-brand hover:underline underline-offset-4"
                      >
                        {isOpen ? 'Hide syllabus' : `View syllabus (${course.curriculum.length} topics)`}
                        <Icon name="chevronDown" size={16} className={`transition-transform ${isOpen ? 'rotate-180' : ''}`} />
                      </button>

                      {isOpen && (
                        <ol className="mt-4 space-y-2 border-t border-line pt-4 fade-in">
                          {course.curriculum.map((item, i) => (
                            <li key={item} className="flex gap-3 text-[16px]">
                              <span className="w-6 text-faint tabular-nums shrink-0">{i + 1}.</span>
                              <span>{item}</span>
                            </li>
                          ))}
                        </ol>
                      )}
                    </div>

                    <div className="px-6 pb-6 md:col-span-2 lg:col-span-1 lg:p-7 lg:border-l border-line flex lg:flex-col items-center lg:items-start justify-between gap-4">
                      <div>
                        <span className="block text-[14px] text-muted">Course fee</span>
                        <span className="block text-[1.6rem] font-bold leading-tight">{course.feeFormatted}</span>
                      </div>
                      <button type="button" onClick={() => apply(course.title)} className="btn btn-primary lg:w-full">
                        {isSelected ? 'Selected' : 'Apply now'}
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
            <h2>Apply for a course</h2>
            <p className="lead mt-3 mx-auto">
              Choose a course above or pick one in the form, pay the fee, and send us your payment details.
            </p>
          </div>
          <RegistrationForm initialItem={selected} formId={FORM_ID} />
        </div>
      </section>
    </>
  );
}
