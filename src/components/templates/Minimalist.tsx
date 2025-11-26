import React from 'react';
import { Portfolio } from '@/lib/schema';

interface TemplateProps {
  portfolio: Portfolio;
}

export function Minimalist({ portfolio }: TemplateProps) {
  return (
    <div className="p-16 bg-white min-h-full font-serif text-slate-800 print:p-0">
      {/* Header */}
      <header className="text-center mb-20 print:mb-12">
        <h1 className="text-4xl font-normal tracking-wide uppercase mb-4 print:text-3xl">
          {portfolio.fullName || 'Your Name'}
        </h1>
        <p className="text-sm font-sans tracking-[0.2em] text-slate-500 uppercase mb-8 print:mb-4">
          {portfolio.title || 'Culinary Professional'}
        </p>
        <div className="flex justify-center gap-6 text-xs font-sans text-slate-400 uppercase tracking-widest">
          <span>{portfolio.email}</span>
          <span>•</span>
          <span>{portfolio.location}</span>
        </div>
      </header>

      {/* Bio */}
      <section className="mb-20 text-center max-w-xl mx-auto print:mb-12 break-inside-avoid">
        <p className="text-xl leading-loose italic text-slate-600 print:text-lg">
          &quot;{portfolio.bio || 'Your professional bio will appear here...'}&quot;
        </p>
      </section>

      {/* Experience */}
      {portfolio.experience.length > 0 && (
        <section className="mb-20 print:mb-12">
          <div className="flex items-center justify-center mb-12 print:mb-8">
            <span className="h-px w-12 bg-slate-200"></span>
            <h3 className="mx-4 text-xs font-sans font-bold uppercase tracking-widest text-slate-300">Experience</h3>
            <span className="h-px w-12 bg-slate-200"></span>
          </div>
          
          <div className="space-y-12 print:space-y-8 max-w-2xl mx-auto">
            {portfolio.experience.map((exp) => (
              <div key={exp.id} className="text-center break-inside-avoid">
                <h4 className="font-bold text-lg mb-1">{exp.role}</h4>
                <p className="text-slate-500 italic mb-4">{exp.company} | {exp.startDate} — {exp.current ? 'Present' : exp.endDate}</p>
                <p className="text-slate-600 leading-relaxed font-sans text-sm">{exp.description}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Gallery */}
      {portfolio.dishes.length > 0 && (
        <section className="mb-20 print:mb-12">
           <div className="flex items-center justify-center mb-12 print:mb-8">
            <span className="h-px w-12 bg-slate-200"></span>
            <h3 className="mx-4 text-xs font-sans font-bold uppercase tracking-widest text-slate-300">Plates</h3>
            <span className="h-px w-12 bg-slate-200"></span>
          </div>

          <div className="grid grid-cols-1 gap-12 print:gap-8 max-w-2xl mx-auto">
            {portfolio.dishes.map((dish) => (
              <div key={dish.id} className="break-inside-avoid">
                <div className="aspect-video bg-slate-50 mb-4 overflow-hidden">
                   {/* eslint-disable-next-line @next/next/no-img-element */}
                   <img 
                    src={dish.imageUrl} 
                    alt={dish.title}
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="text-center">
                  <p className="font-bold text-lg">{dish.title}</p>
                  <p className="text-xs font-sans text-slate-400 uppercase tracking-wider mt-1">{dish.tags.join(' / ')}</p>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

       {/* Skills */}
       {portfolio.skills.length > 0 && (
        <section className="mb-20 print:mb-12 break-inside-avoid">
           <div className="flex items-center justify-center mb-8 print:mb-6">
            <span className="h-px w-12 bg-slate-200"></span>
            <h3 className="mx-4 text-xs font-sans font-bold uppercase tracking-widest text-slate-300">Skills</h3>
            <span className="h-px w-12 bg-slate-200"></span>
          </div>
          <div className="flex flex-wrap justify-center gap-4 max-w-xl mx-auto">
            {portfolio.skills.map((skill) => (
              <span key={skill} className="text-slate-600 border border-slate-200 px-4 py-2 text-sm rounded-full">
                {skill}
              </span>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
