import React from 'react';
import { motion } from 'motion/react';
import { CheckCircle2, AlertCircle, Info } from 'lucide-react';

export default function AdmissionsRequirements() {
  const requirements = [
    { title: "UTME Score", desc: "A minimum score of 120 in the Unified Tertiary Matriculation Examination (UTME)." },
    { title: "O'Level Credits", desc: "Five (5) O'Level credits including English Language, Mathematics, and three other relevant subjects." },
    { title: "Subject Combinations", desc: "Relevant subject combinations as specified for your chosen course of study." },
    { title: "Post-UTME Screening", desc: "Successful performance in the Institutional internal screening exercise." }
  ];

  return (
    <div className="pt-40 lg:pt-48 pb-24">
      <section className="py-24 bg-gray-50/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-6xl font-display text-brand-text mb-6">Entry <span className="text-brand-primary italic">Requirements</span></h1>
            <p className="text-brand-text/70 max-w-xl mx-auto text-lg font-medium">Standard requirements for National Diploma (ND) and Higher National Diploma (HND) programs for the 2026/2027 session.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {requirements.map((req, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-white p-10 rounded-3xl border border-gray-100 shadow-sm flex items-start space-x-6"
              >
                <div className="bg-brand-primary/10 p-3 rounded-xl text-brand-primary">
                  <CheckCircle2 className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-brand-text mb-2">{req.title}</h3>
                  <p className="text-brand-text/70 text-sm leading-relaxed font-medium">{req.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="mt-16 bg-surface-ink p-10 md:p-12 rounded-2xl border border-stone-800 text-white max-w-5xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="flex items-center space-x-6">
              <div className="bg-white/10 p-4 rounded-xl border border-white/10">
                <Info className="h-7 w-7 text-brand-secondary" />
              </div>
              <div className="max-w-md">
                <h4 className="text-xl font-display font-semibold text-white mb-1.5">Need Course Specifics?</h4>
                <p className="text-stone-300 text-sm">Download our complete academic brochure for per-department subject prerequisites.</p>
              </div>
            </div>
            <a href="/brochure.pdf" download="Brochure.pdf" className="bg-brand-secondary text-white px-7 py-3.5 rounded-lg font-semibold text-sm hover:opacity-90 transition-opacity whitespace-nowrap">
              Download Brochure
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
