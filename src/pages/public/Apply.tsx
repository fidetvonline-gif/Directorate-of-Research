import React from 'react';
import { motion } from 'motion/react';
import { ClipboardCheck, FileText, CreditCard, Send, ArrowRight } from 'lucide-react';

const steps = [
  {
    title: "Check Requirements",
    desc: "Ensure you meet the minimum UTME score and O'Level requirements for your chosen course.",
    icon: <ClipboardCheck className="h-8 w-8" />
  },
  {
    title: "Upload Documents",
    desc: "Prepare clear scans of your JAME result, O'Level certificates, and birth certificate.",
    icon: <FileText className="h-8 w-8" />
  },
  {
    title: "Payment of Fees",
    desc: "Pay the screening fee through the Remita platform as generated on the portal.",
    icon: <CreditCard className="h-8 w-8" />
  },
  {
    title: "Final Submission",
    desc: "Review your application details and submit. Print your screening slip afterwards.",
    icon: <Send className="h-8 w-8" />
  }
];

export default function Apply() {
  return (
    <div className="pt-40 lg:pt-48 pb-24">
      <section className="py-24 bg-brand-text text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-5 bg-grid-pattern" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center"
          >
            <h1 className="text-5xl md:text-7xl font-display font-bold mb-6">How to <span className="text-brand-primary italic">Apply</span></h1>
            <p className="text-white/60 max-w-xl mx-auto text-lg">
              A step-by-step guide to securing your admission at the Federal Polytechnic Ukana.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-32 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <motion.div
              key={step.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-white p-10 rounded-[3rem] border border-gray-100 shadow-sm relative overflow-hidden group hover:shadow-2xl transition-all"
            >
              <div className="absolute top-0 right-0 p-8 text-6xl font-display font-bold text-gray-50 group-hover:text-brand-primary/10 transition-colors">
                0{index + 1}
              </div>
              <div className="bg-brand-primary/10 w-16 h-16 rounded-2xl flex items-center justify-center mb-8 text-brand-primary">
                {step.icon}
              </div>
              <h3 className="text-xl font-bold text-brand-text mb-4">{step.title}</h3>
              <p className="text-brand-text/50 text-sm leading-relaxed">{step.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="pb-32 max-w-4xl mx-auto px-4 text-center">
        <div className="bg-brand-primary/5 rounded-[4rem] p-16 border border-brand-primary/10">
          <h2 className="text-4xl font-display font-bold text-brand-text mb-8 text-pretty">Ready to start your technical journey?</h2>
          <p className="text-brand-text/60 mb-12 text-lg">Our application portal is currently open for the 2026/2027 academic session.</p>
          <a href="https://portal.fedpolyukana.edu.ng" target="_blank" rel="noopener noreferrer">
            <button className="bg-brand-text text-white px-12 py-5 rounded-2xl font-bold uppercase tracking-widest text-sm hover:bg-brand-primary transition-colors flex items-center space-x-3 mx-auto">
              <span>Go to Application Portal</span>
              <ArrowRight className="h-5 w-5" />
            </button>
          </a>
        </div>
      </section>
    </div>
  );
}
