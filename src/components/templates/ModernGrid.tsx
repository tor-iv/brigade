import React from 'react';
import { Portfolio } from '@/lib/schema';

interface TemplateProps {
  portfolio: Portfolio;
}

export function ModernGrid({ portfolio }: TemplateProps) {
  return (
    <div className="p-12 bg-white min-h-full font-sans text-slate-900 print:p-0">
      {/* Header */}
      <header className="border-b-2 border-slate-900 pb-8 mb-12 print:mb-8">
        <h1 className="text-5xl font-serif font-bold tracking-tight uppercase print:text-4xl">
          {portfolio.fullName || 'Your Name'}
        </h1>
        <div className="mt-4 flex items-center justify-between">
          <p className="text-xl font-medium text-slate-500 uppercase tracking-widest print:text-lg">
            {portfolio.title || 'Culinary Professional'}
          </p>
          <div className="text-right text-sm text-slate-600 print:text-xs">
            <p>{portfolio.email}</p>
            <p>{portfolio.phone}</p>
            <p>{portfolio.location}</p>
          </div>
        </div>
      </header>

      {/* Bio */}
      <section className="mb-12 print:mb-8 break-inside-avoid">
        <h3 className="text-sm font-bold uppercase tracking-widest text-slate-400 mb-4 print:mb-2">About Me</h3>
        <p className="text-lg leading-relaxed text-slate-700 max-w-2xl print:text-base">
          {portfolio.bio || 'Your professional bio will appear here...'}
        </p>
      </section>

      {/* Experience */}
      {portfolio.experience.length > 0 && (
        <section className="mb-12 print:mb-8">
          <h3 className="text-sm font-bold uppercase tracking-widest text-slate-400 mb-6 print:mb-4">Experience</h3>
          <div className="space-y-8 print:space-y-6">
            {portfolio.experience.map((exp) => (
              <div key={exp.id} className="grid grid-cols-[1fr_3fr] gap-8 print:gap-4 break-inside-avoid">
                <div className="text-sm text-slate-500 font-medium">
                  {exp.startDate} — {exp.current ? 'Present' : exp.endDate}
                </div>
                <div>
                  <h4 className="font-bold text-lg print:text-base">{exp.role}</h4>
                  <p className="text-slate-600 font-medium mb-2 print:mb-1">{exp.company}</p>
                  <p className="text-slate-600 leading-relaxed print:text-sm">{exp.description}</p>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Skills */}
      {portfolio.skills.length > 0 && (
        <section className="mb-12 print:mb-8 break-inside-avoid">
          <h3 className="text-sm font-bold uppercase tracking-widest text-slate-400 mb-4 print:mb-2">Skills</h3>
          <div className="flex flex-wrap gap-x-6 gap-y-2">
            {portfolio.skills.map((skill) => (
              <span key={skill} className="text-slate-700 border-b border-slate-200 pb-1 print:text-sm">
                {skill}
              </span>
            ))}
          </div>
        </section>
      )}

      {/* Gallery */}
      {portfolio.dishes.length > 0 && (
        <section className="mb-12 print:mb-8">
          <h3 className="text-sm font-bold uppercase tracking-widest text-slate-400 mb-6 print:mb-4">Selected Works</h3>
          <div className="grid grid-cols-2 gap-6 print:gap-4">
            {portfolio.dishes.map((dish) => (
              <div key={dish.id} className="group relative aspect-4/3 bg-slate-100 overflow-hidden break-inside-avoid">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img 
                  src={dish.imageUrl} 
                  alt={dish.title}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105 print:transform-none"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-colors flex items-end p-6 print:bg-transparent print:p-2 print:static print:block">
                  <div className="text-white opacity-0 group-hover:opacity-100 transition-opacity translate-y-2 group-hover:translate-y-0 duration-300 print:opacity-100 print:translate-y-0 print:text-slate-900">
                    <p className="font-bold text-lg print:text-sm">{dish.title}</p>
                    <p className="text-sm text-white/80 print:text-xs print:text-slate-500">{dish.tags.join(', ')}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* References */}
      {portfolio.references.length > 0 && (
        <section className="mb-12 pt-12 border-t border-slate-100 print:mb-0 print:pt-8">
          <h3 className="text-sm font-bold uppercase tracking-widest text-slate-400 mb-6 print:mb-4">References</h3>
          <div className="grid gap-6 print:gap-4">
            {portfolio.references.map((ref) => (
              <div key={ref.id} className="bg-slate-50 p-6 border-l-4 border-slate-200 break-inside-avoid print:p-4">
                <p className="font-serif italic text-lg text-slate-700 mb-4 print:text-base">
                  &quot;{ref.quote || 'Reference pending verification...'}&quot;
                </p>
                <div>
                  <p className="font-bold text-slate-900 print:text-sm">{ref.name}</p>
                  <p className="text-sm text-slate-500 print:text-xs">{ref.title}</p>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
