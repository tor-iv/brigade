'use client';

import React, { useState } from 'react';
import { Portfolio } from '@/lib/schema';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';

interface TemplateProps {
  portfolio: Portfolio;
}

export function CulinaryStory({ portfolio }: TemplateProps) {
  const [selectedDish, setSelectedDish] = useState<string | null>(null);

  const activeDish = portfolio.dishes.find(d => d.id === selectedDish);

  return (
    <div className="min-h-full bg-stone-900 text-stone-100 font-sans selection:bg-orange-500 selection:text-white">
      {/* Hero Section */}
      <section className="relative h-[80vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          {portfolio.dishes[0] ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img 
              src={portfolio.dishes[0].imageUrl} 
              alt="Hero" 
              className="h-full w-full object-cover opacity-40 scale-105 animate-slow-zoom"
            />
          ) : (
            <div className="h-full w-full bg-stone-800" />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-stone-900 via-stone-900/50 to-transparent" />
        </div>

        <div className="relative z-10 text-center space-y-6 max-w-3xl px-6">
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-orange-500 font-medium tracking-[0.3em] uppercase"
          >
            {portfolio.title || 'Culinary Professional'}
          </motion.p>
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="text-6xl md:text-8xl font-serif font-bold tracking-tight"
          >
            {portfolio.fullName || 'Your Name'}
          </motion.h1>
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
            className="flex justify-center gap-8 text-sm text-stone-400 font-medium tracking-widest uppercase pt-8"
          >
            <span>{portfolio.location}</span>
            <span>•</span>
            <span>{portfolio.email}</span>
          </motion.div>
        </div>
      </section>

      {/* Bio Section */}
      <section className="py-32 px-6">
        <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-16 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl font-serif font-bold mb-8 text-orange-500">The Philosophy</h2>
            <div className="h-1 w-20 bg-stone-700 mb-8" />
            <p className="text-xl leading-relaxed text-stone-300">
              {portfolio.bio || 'Your professional bio will appear here...'}
            </p>
          </motion.div>
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative aspect-square bg-stone-800 rounded-2xl overflow-hidden rotate-3 hover:rotate-0 transition-transform duration-500"
          >
             {portfolio.dishes[1] && (
               // eslint-disable-next-line @next/next/no-img-element
               <img 
                 src={portfolio.dishes[1].imageUrl} 
                 alt="Portrait" 
                 className="h-full w-full object-cover"
               />
             )}
          </motion.div>
        </div>
      </section>

      {/* Experience Timeline */}
      {portfolio.experience.length > 0 && (
        <section className="py-32 bg-stone-950 px-6">
          <div className="max-w-3xl mx-auto">
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-3xl font-serif font-bold mb-16 text-center"
            >
              Journey
            </motion.h2>
            
            <div className="space-y-16 relative before:absolute before:left-0 md:before:left-1/2 before:top-0 before:bottom-0 before:w-px before:bg-stone-800">
              {portfolio.experience.map((exp, index) => (
                <motion.div 
                  key={exp.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className={`relative flex flex-col md:flex-row gap-8 ${index % 2 === 0 ? 'md:flex-row-reverse' : ''}`}
                >
                  <div className="flex-1 md:text-right">
                    <div className={`hidden md:block ${index % 2 === 0 ? 'text-left' : 'text-right'}`}>
                      <span className="text-orange-500 font-bold tracking-widest text-sm">
                        {exp.startDate} — {exp.current ? 'PRESENT' : exp.endDate}
                      </span>
                    </div>
                  </div>
                  
                  <div className="absolute left-0 md:left-1/2 -translate-x-[5px] w-2.5 h-2.5 rounded-full bg-orange-500 ring-4 ring-stone-950" />
                  
                  <div className="flex-1 pl-8 md:pl-0">
                    <div className="md:hidden mb-2">
                       <span className="text-orange-500 font-bold tracking-widest text-xs">
                        {exp.startDate} — {exp.current ? 'PRESENT' : exp.endDate}
                      </span>
                    </div>
                    <h3 className="text-2xl font-bold mb-1">{exp.role}</h3>
                    <p className="text-stone-400 mb-4 font-serif italic">{exp.company}</p>
                    <p className="text-stone-500 leading-relaxed text-sm">{exp.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Interactive Gallery */}
      {portfolio.dishes.length > 0 && (
        <section className="py-32 px-6">
          <div className="max-w-6xl mx-auto">
             <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-3xl font-serif font-bold mb-16 text-center"
            >
              Selected Works
            </motion.h2>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {portfolio.dishes.map((dish, index) => (
                <motion.div
                  key={dish.id}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ y: -10 }}
                  onClick={() => setSelectedDish(dish.id)}
                  className="group cursor-pointer"
                >
                  <div className="aspect-[4/5] overflow-hidden bg-stone-800 mb-4">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img 
                      src={dish.imageUrl} 
                      alt={dish.title}
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                  </div>
                  <h3 className="text-xl font-bold group-hover:text-orange-500 transition-colors">{dish.title}</h3>
                  <p className="text-sm text-stone-500 mt-1">{dish.tags.join(' / ')}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Lightbox Modal */}
      <AnimatePresence>
        {activeDish && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedDish(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-6 backdrop-blur-sm"
          >
            <motion.div 
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-5xl w-full bg-stone-900 rounded-lg overflow-hidden grid md:grid-cols-2"
            >
              <button 
                onClick={() => setSelectedDish(null)}
                className="absolute top-4 right-4 z-10 p-2 bg-black/50 rounded-full text-white hover:bg-white hover:text-black transition-colors"
              >
                <X className="h-6 w-6" />
              </button>
              
              <div className="aspect-square md:aspect-auto bg-stone-800">
                 {/* eslint-disable-next-line @next/next/no-img-element */}
                 <img 
                  src={activeDish.imageUrl} 
                  alt={activeDish.title}
                  className="h-full w-full object-cover"
                />
              </div>
              
              <div className="p-12 flex flex-col justify-center">
                <h3 className="text-4xl font-serif font-bold mb-4">{activeDish.title}</h3>
                <div className="flex flex-wrap gap-2 mb-8">
                  {activeDish.tags.map(tag => (
                    <span key={tag} className="px-3 py-1 border border-stone-700 rounded-full text-xs uppercase tracking-wider text-stone-400">
                      {tag}
                    </span>
                  ))}
                </div>
                <p className="text-stone-300 leading-relaxed">
                  {activeDish.description || 'No description available for this dish.'}
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
