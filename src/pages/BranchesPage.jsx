import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import Icon from '../components/Icon';
import PageHeader from '../components/PageHeader';
import { BRANCHES } from '../data/portalData';

const ZONES = [
  ['all', 'All regions'],
  ['north', 'North'],
  ['west', 'West'],
  ['south', 'South'],
  ['east', 'East'],
];

export default function BranchesPage() {
  const [zone, setZone] = useState('all');
  const [query, setQuery] = useState('');

  const q = query.trim().toLowerCase();
  const list = BRANCHES.filter((b) => {
    const inZone = zone === 'all' || b.zone === zone;
    const hay = `${b.name} ${b.city} ${b.state} ${b.code} ${b.coordinator}`.toLowerCase();
    return inZone && (!q || hay.includes(q));
  });

  return (
    <>
      <PageHeader
        title="Branches and training centres"
        intro="Classes, practicals and exams take place at these centres. Visit or call the coordinator to ask about the next batch."
      />

      <section className="section pt-10">
        <div className="wrap">
          <div className="flex flex-col md:flex-row md:items-center gap-4 justify-between">
            <div className="tabs" role="group" aria-label="Filter by region">
              {ZONES.map(([key, label]) => (
                <button key={key} type="button" className="tab" aria-pressed={zone === key} onClick={() => setZone(key)}>
                  {label}
                </button>
              ))}
            </div>
            <div className="relative md:w-80">
              <Icon name="search" size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-faint pointer-events-none" />
              <label htmlFor="branch-search" className="sr-only">Search by city or state</label>
              <input
                id="branch-search"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search city or state"
                className="input pl-11"
              />
            </div>
          </div>

          {list.length === 0 ? (
            <div className="mt-8 box p-10 text-center">
              <p className="font-semibold">No centre matches “{query}”.</p>
              <p className="text-muted mt-1">Try another city, or call the head office on the number in the footer.</p>
            </div>
          ) : (
            <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {list.map((b) => (
                <article key={b.id} className="box p-6 flex flex-col">
                  <p className="text-[15px] text-haldi-dark font-medium">{b.city}, {b.state}</p>
                  <h2 className="mt-1 text-[1.2rem] font-bold leading-snug tracking-normal" style={{ fontStretch: '100%' }}>{b.name}</h2>
                  <p className="mt-3 text-[15px] text-muted flex gap-2">
                    <Icon name="pin" size={17} className="mt-[3px] text-faint" />
                    {b.address}
                  </p>

                  <div className="mt-5 pt-5 border-t border-line space-y-2 text-[15px]">
                    <p className="flex gap-2"><Icon name="user" size={17} className="mt-[3px] text-faint" />{b.coordinator}</p>
                    <p className="flex gap-2">
                      <Icon name="phone" size={17} className="mt-[3px] text-faint" />
                      <a href={`tel:${b.phone.replace(/\s/g, '')}`} className="text-brand font-medium hover:underline">{b.phone}</a>
                    </p>
                    <p className="flex gap-2 min-w-0">
                      <Icon name="mail" size={17} className="mt-[3px] text-faint" />
                      <a href={`mailto:${b.email}`} className="hover:text-brand break-all">{b.email}</a>
                    </p>
                  </div>

                  <p className="mt-5 text-[14px] text-muted">
                    <span className="text-ink font-medium">Facilities: </span>
                    {b.facilities.join(', ')}
                  </p>

                  <div className="mt-auto pt-5 flex items-center justify-between gap-3">
                    <span className="text-[14px] text-brand font-medium">{b.activeBatches}</span>
                    <Link to="/register" className="btn btn-outline btn-sm">Register here</Link>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
