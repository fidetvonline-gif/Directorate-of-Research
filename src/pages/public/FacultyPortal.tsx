import React from 'react';
import { motion } from 'motion/react';
import { User, LogIn, Lock, GraduationCap, FileCheck, Library } from 'lucide-react';

const portals = [
  { name: 'Student Portal', desc: 'Course registration, result checking, and payments.', icon: <User />, link: 'https://eportal.fedpolyukana.edu.ng/' },
  { name: 'Staff Portal', desc: 'Management of academic records and administrative tasks.', icon: <Lock />, link: 'https://eportal.fedpolyukana.edu.ng/' },
  { name: 'Result Verification', desc: 'Official platform for transcript and result verification.', icon: <FileCheck />, link: 'https://eportal.fedpolyukana.edu.ng/' },
  { name: 'E-Library', desc: 'Access to research papers, journals, and digital books.', icon: <Library />, link: '/academics/libraries' },
];

export default function FacultyPortal() {
  return (
    <div className="pt-40 lg:pt-48 pb-24">
      <section className="py-24 bg-brand-text text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <h1 className="text-4xl md:text-6xl font-display font-bold mb-6">Access <span className="text-brand-primary italic">Portals</span></h1>
            <p className="text-white/40 max-w-xl mx-auto">Centralized gateways for students, staff, and external verifiers.</p>
          </motion.div>
        </div>
      </section>

      <section className="py-32 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {portals.map((portal, i) => (
            <motion.a
              key={portal.name}
              href={portal.link}
              target={portal.link.startsWith('http') ? '_blank' : '_self'}
              rel="noopener noreferrer"
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              whileHover={{ y: -5 }}
              className="bg-white p-12 rounded-[3.5rem] border border-gray-100 shadow-sm flex flex-col md:flex-row items-center md:items-start text-center md:text-left gap-8 hover:shadow-2xl transition-all"
            >
              <div className="bg-brand-primary/10 p-6 rounded-3xl text-brand-primary">
                {React.cloneElement(portal.icon as React.ReactElement, { className: "h-10 w-10" })}
              </div>
              <div className="flex-grow">
                <h3 className="text-2xl font-bold text-brand-text mb-4">{portal.name}</h3>
                <p className="text-brand-text/50 mb-8 max-w-sm">{portal.desc}</p>
                <div className="flex items-center justify-center md:justify-start space-x-2 text-brand-primary font-bold uppercase tracking-widest text-[10px]">
                  <span>Access Gateway</span>
                  <LogIn className="h-3 w-3" />
                </div>
              </div>
            </motion.a>
          ))}
        </div>
      </section>
    </div>
  );
}
