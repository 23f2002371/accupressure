import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import Icon from '../components/Icon';
import PageHeader from '../components/PageHeader';
import { EQUIPMENT } from '../data/portalData';
import RegistrationForm from '../components/RegistrationForm';

const FORM_ID = 'equipment-order-form';
const CATEGORIES = [
  ['all', 'All'],
  ['reflexology', 'Reflexology tools'],
  ['diagnostic', 'Charts and diagnostic'],
  ['magnetic', 'Magnets and Sujok'],
];

function scrollToForm() {
  document.getElementById(FORM_ID)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

export default function EquipmentPage() {
  const [searchParams] = useSearchParams();
  const [category, setCategory] = useState('all');
  const [selected, setSelected] = useState(searchParams.get('item') || '');

  useEffect(() => {
    const item = searchParams.get('item');
    if (item) {
      setSelected(item);
      setTimeout(scrollToForm, 50);
    }
  }, [searchParams]);

  const order = (name) => {
    setSelected(name);
    scrollToForm();
  };

  const items = EQUIPMENT.filter((e) => category === 'all' || e.categoryKey === category);

  return (
    <>
      <PageHeader
        title="Equipment and tools"
        intro="The same tools used in our classes, for students, clinics and home use. Delivered anywhere in India by courier."
      />

      <section className="section pt-10">
        <div className="wrap">
          <div className="tabs" role="group" aria-label="Filter equipment">
            {CATEGORIES.map(([key, label]) => (
              <button key={key} type="button" className="tab" aria-pressed={category === key} onClick={() => setCategory(key)}>
                {label}
              </button>
            ))}
          </div>

          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {items.map((item) => {
              const isSelected = selected === item.name;
              return (
                <article
                  key={item.id}
                  className={`flex flex-col rounded-card border bg-white overflow-hidden ${isSelected ? 'border-haldi ring-1 ring-haldi' : 'border-line'}`}
                >
                  <div className="aspect-[4/3] bg-wash border-b border-line">
                    <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                  </div>
                  <div className="p-6 flex flex-col flex-1">
                    <p className="text-[14px] text-muted">{item.category}</p>
                    <h2 className="mt-1 text-[1.2rem] font-bold leading-snug tracking-normal" style={{ fontStretch: '100%' }}>{item.name}</h2>
                    <p className="mt-2 text-[16px] text-muted">{item.description}</p>
                    <ul className="mt-4 space-y-1.5 text-[15px]">
                      {item.features.slice(0, 3).map((f) => (
                        <li key={f} className="flex gap-2">
                          <Icon name="check" size={17} className="mt-[3px] text-brand" strokeWidth={2} />
                          <span>{f}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-auto pt-6 flex items-end justify-between gap-4">
                      <div>
                        <span className="text-[1.5rem] font-bold leading-none">{item.priceFormatted}</span>
                        <span className="ml-2 text-[15px] text-faint line-through">{item.mrp}</span>
                        <span className="block text-[13px] text-muted mt-1">Incl. GST</span>
                      </div>
                      <button type="button" onClick={() => order(item.name)} className="btn btn-primary btn-sm">
                        {isSelected ? 'Selected' : 'Order'}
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
            <h2>Place an order</h2>
            <p className="lead mt-3 mx-auto">Pay for your item, then send us the payment details and delivery centre.</p>
          </div>
          <RegistrationForm initialItem={selected} formId={FORM_ID} />
        </div>
      </section>
    </>
  );
}
