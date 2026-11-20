import React from 'react';
import { motion } from 'motion/react';
import { Book, Search, Globe, Library, CheckCircle2 } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';

export default function Libraries() {
  return (
    <div className="bg-white min-h-screen">
      {/* Editorial Header */}
      <section className="pt-48 pb-24 lg:pt-56 lg:pb-32 bg-brand-primary text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-grid-pattern opacity-10 pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-3xl"
          >
            <div className="flex items-center space-x-3 mb-8">
              <div className="w-12 h-1 bg-brand-secondary rounded-full" />
              <span className="text-xs font-bold uppercase tracking-[0.4em] text-white/60">Knowledge Repository</span>
            </div>
            <h1 className="text-display text-6xl md:text-8xl lg:text-9xl mb-8 leading-[0.85]">
              The Central <br /> <span className="text-brand-secondary italic">Library</span>
            </h1>
            <p className="text-xl text-white/80 leading-relaxed">
              Our library system provides students and faculty with access to over 50,000 physical and digital resources, bridging the gap between historical knowledge and modern technical innovation.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Highlights Grid */}
      <section className="py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-24">
            {[
              { icon: Book, title: "Physical Collection", count: "30k+", desc: "Textbooks, reference materials, and rare technical journals." },
              { icon: Globe, title: "E-Library", count: "20k+", desc: "Digital subscriptions to IEEE, ScienceDirect, and world-class journals." },
              { icon: Search, title: "Research Support", count: "24/7", desc: "Expert assistance for academic projects and technical research." }
            ].map((stat, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="p-10 rounded-[3rem] bg-gray-50/50 border border-gray-100 hover:shadow-xl transition-all"
              >
                <stat.icon className="h-10 w-10 text-brand-primary mb-8" />
                <div className="text-5xl font-display font-bold text-brand-text mb-2 tracking-tighter">{stat.count}</div>
                <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-brand-text/40 mb-6">{stat.title}</h3>
                <p className="text-sm text-brand-text/60 leading-relaxed">{stat.desc}</p>
              </motion.div>
            ))}
          </div>

          <div className="flex flex-col lg:flex-row gap-16 lg:gap-24 items-center">
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="flex-1"
            >
              <h2 className="text-4xl md:text-5xl font-display text-brand-text mb-8 leading-tight">
                Modern Facilities for <br /> <span className="text-brand-primary">Deep Focus</span>
              </h2>
              <p className="text-lg text-brand-text/60 leading-relaxed mb-8">
                The Federal Polytechnic Ukana Library is designed to accommodate various learning styles, from collaborative discussion zones to silent research carrels.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[
                  "Quiet Study Zones",
                  "Collaborative Workspaces",
                  "Computer Commons",
                  "Special Collections Area",
                  "Journal Archive",
                  "Reprographic Services"
                ].map((item) => (
                  <div key={item} className="flex items-center space-x-3 bg-gray-50 px-6 py-4 rounded-2xl">
                    <CheckCircle2 className="h-5 w-5 text-brand-primary" />
                    <span className="text-sm font-bold text-brand-text/80">{item}</span>
                  </div>
                ))}
              </div>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="flex-1 grid grid-cols-2 grid-rows-2 gap-4 h-[600px] group"
            >
              <div className="rounded-[2rem] overflow-hidden shadow-xl relative">
                <img 
                  src="https://fedpolyukana.edu.ng/wp-content/uploads/2021/05/LIBRARY-PIC-FOR-SLIDERS-RESO-new.png" 
                  alt="Library Slider" 
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-[2s]"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-brand-primary/10 mix-blend-multiply pointer-events-none" />
              </div>
              <div className="rounded-[2rem] overflow-hidden shadow-xl relative">
                <img 
                  src="https://fedpolyukana.edu.ng/wp-content/uploads/2023/05/Lib-shelves-resized.jpg" 
                  alt="Library Shelves" 
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-[2s]"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-brand-primary/10 mix-blend-multiply pointer-events-none" />
              </div>
              <div className="rounded-[2rem] overflow-hidden shadow-xl relative">
                <img 
                  src="https://fedpolyukana.edu.ng/wp-content/uploads/2023/05/Elibrary-pic-resized.jpg" 
                  alt="E-Library Interior" 
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-[2s]"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-brand-primary/10 mix-blend-multiply pointer-events-none" />
              </div>
              <div className="rounded-[2rem] overflow-hidden shadow-xl relative">
                <img 
                  src="https://fedpolyukana.edu.ng/wp-content/uploads/2020/09/bg5.jpg" 
                  alt="Library Interior" 
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-[2s]"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-brand-primary/10 mix-blend-multiply pointer-events-none" />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

    </div>
  );
}
