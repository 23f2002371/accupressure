import React, { useState, useEffect } from 'react';
import Icon from '../components/Icon';
import PageHeader from '../components/PageHeader';
import { GALLERY_ITEMS } from '../data/portalData';

const FILTERS = [
  ['all', 'All photos'],
  ['classroom', 'Classroom'],
  ['workshops', 'Workshops and camps'],
  ['clinical', 'Clinical'],
  ['convocation', 'Convocation'],
];

export default function GalleryPage() {
  const [filter, setFilter] = useState('all');
  const [active, setActive] = useState(null);

  useEffect(() => {
    if (!active) return undefined;
    const onKey = (e) => e.key === 'Escape' && setActive(null);
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [active]);

  const items = GALLERY_ITEMS.filter((i) => filter === 'all' || i.category === filter);

  return (
    <>
      <PageHeader
        title="Gallery"
        intro="Photos from our classes, workshops, free health camps and convocation ceremonies."
      />

      <section className="section pt-10">
        <div className="wrap">
          <div className="tabs" role="group" aria-label="Filter photos">
            {FILTERS.map(([key, label]) => (
              <button key={key} type="button" className="tab" aria-pressed={filter === key} onClick={() => setFilter(key)}>
                {label}
              </button>
            ))}
          </div>

          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-10">
            {items.map((item) => (
              <figure key={item.id}>
                <button
                  type="button"
                  onClick={() => setActive(item)}
                  className="block w-full aspect-[4/3] rounded-card overflow-hidden border border-line bg-wash"
                  aria-label={`Open photo: ${item.title}`}
                >
                  <img src={item.image} alt={item.title} className="w-full h-full object-cover hover:scale-[1.02] transition-transform duration-300" />
                </button>
                <figcaption className="mt-3">
                  <span className="block font-semibold text-[17px] leading-snug">{item.title}</span>
                  <span className="block text-[15px] text-muted mt-0.5">{item.location}, {item.date}</span>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {active && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-[rgba(10,16,14,0.85)]" role="dialog" aria-modal="true" onClick={() => setActive(null)}>
          <div className="relative max-w-4xl w-full bg-white rounded-2xl overflow-hidden fade-in" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              onClick={() => setActive(null)}
              className="absolute top-3 right-3 w-10 h-10 rounded-full bg-white/90 text-ink flex items-center justify-center hover:bg-white"
              aria-label="Close"
            >
              <Icon name="close" size={20} />
            </button>
            <img src={active.image} alt={active.title} className="w-full max-h-[68vh] object-cover" />
            <div className="p-6">
              <h3>{active.title}</h3>
              <p className="text-[15px] text-muted mt-1">{active.location}, {active.date}</p>
              <p className="mt-3 text-ink/85">{active.description}</p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
