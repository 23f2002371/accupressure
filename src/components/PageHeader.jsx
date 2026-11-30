import React from 'react';

/* Simple page intro used at the top of inner pages. */
export default function PageHeader({ title, intro, children, aside }) {
  return (
    <section className="border-b border-line bg-wash">
      <div className="wrap pt-12 pb-10 md:pt-16 md:pb-12 flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8">
        <div className="max-w-2xl">
          <h1>{title}</h1>
          {intro && <p className="lead mt-4">{intro}</p>}
          {children}
        </div>
        {aside}
      </div>
    </section>
  );
}
