import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Icon from './Icon';
import { COURSES } from '../data/portalData';

function CourseDetail({ course, onApply }) {
  return (
    <div className="fade-in" key={course.id}>
      <div className="aspect-[16/9] rounded-xl overflow-hidden bg-wash border border-line">
        <img src={course.image} alt={course.title} className="w-full h-full object-cover" />
      </div>

      <p className="mt-6 text-[15px] font-medium text-haldi-dark">{course.categoryLabel}</p>
      <h3 className="mt-1 text-[1.6rem] leading-tight">{course.title}</h3>
      <p className="mt-3 text-muted">{course.shortDescription}</p>

      <dl className="mt-6 grid grid-cols-2 sm:grid-cols-4 gap-px bg-line border border-line rounded-xl overflow-hidden">
        {[
          ['Duration', course.duration],
          ['Format', course.mode],
          ['Language', course.language],
          ['Fee', course.feeFormatted],
        ].map(([k, v]) => (
          <div key={k} className="p-4 bg-white">
            <dt className="text-[14px] text-muted">{k}</dt>
            <dd className={`mt-1 leading-snug ${k === 'Fee' ? 'text-[1.25rem] font-bold text-ink' : 'text-[16px] font-medium'}`}>{v}</dd>
          </div>
        ))}
      </dl>

      <h4 className="mt-7 text-[17px] font-semibold">What you will learn</h4>
      <ul className="mt-3 space-y-2.5">
        {course.curriculum.map((item) => (
          <li key={item} className="flex gap-3 text-[16px] text-ink/90">
            <Icon name="check" size={18} className="mt-[3px] text-brand" strokeWidth={2} />
            <span>{item}</span>
          </li>
        ))}
      </ul>

      <div className="mt-8 flex flex-wrap items-center gap-3">
        <button type="button" onClick={() => onApply(course)} className="btn btn-primary">
          Apply for this course
        </button>
        <Link to="/courses" className="btn btn-outline">
          Compare all courses
        </Link>
      </div>
    </div>
  );
}

export default function CoursePicker() {
  const [selectedId, setSelectedId] = useState(COURSES[0].id);
  const navigate = useNavigate();
  const selected = COURSES.find((c) => c.id === selectedId) || COURSES[0];

  const apply = (course) => navigate(`/register?item=${encodeURIComponent(course.title)}`);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,0.92fr)_minmax(0,1.08fr)] gap-6 lg:gap-8 items-start">
      {/* Course list */}
      <ul className="box p-3 sm:p-4 flex flex-col gap-3" role="listbox" aria-label="Courses">
        {COURSES.map((course) => {
          const active = course.id === selectedId;
          return (
            <li key={course.id}>
              <button
                type="button"
                role="option"
                aria-selected={active}
                onClick={() => setSelectedId(course.id)}
                className={`relative w-full text-left rounded-xl border px-5 py-4 transition-colors ${
                  active
                    ? 'bg-haldi-soft border-haldi shadow-[inset_4px_0_0_#c87941]'
                    : 'bg-white border-line hover:border-[#c4d0ca]'
                }`}
              >
                <span className="flex items-start justify-between gap-4">
                  <span className="min-w-0">
                    <span className={`block text-[17px] leading-snug ${active ? 'font-bold text-ink' : 'font-semibold text-ink'}`}>
                      {course.title}
                    </span>
                    <span className="block mt-1 text-[15px] text-muted">
                      {course.duration} &nbsp;|&nbsp; {course.categoryLabel}
                    </span>
                  </span>
                  <span className={`shrink-0 text-[16px] font-semibold ${active ? 'text-haldi-dark' : 'text-ink'}`}>
                    {course.feeFormatted}
                  </span>
                </span>
              </button>

              {/* On small screens the details open right under the chosen course */}
              {active && (
                <div className="lg:hidden mt-3 mb-4 p-5 rounded-xl border border-line bg-white">
                  <CourseDetail course={course} onApply={apply} />
                </div>
              )}
            </li>
          );
        })}
      </ul>

      {/* Details panel (large screens) */}
      <div className="hidden lg:block box p-6 lg:p-7 lg:sticky lg:top-24">
        <CourseDetail course={selected} onApply={apply} />
      </div>
    </div>
  );
}
