import React from 'react';
import { motion } from 'motion/react';
import { CheckCircle2, ExternalLink, GraduationCap, FileText, ArrowRight, HelpCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function Admissions() {
  const requirements = [
    'Minimum of 5 Credits in SSCE/GCE/NECO/NABTEB including English Language and Mathematics at not more than two sittings.',
    'Relevant subject combination for the chosen course of study in line with NBTE/JAMB guidelines.',
    'JAMB UTME score meeting the official institutional cut-off mark for the current academic session.',
    'Candidates must be at least 16 years of age at the time of admission.',
    'Clearance certificate and authentic credentials verified during institutional screening.',
  ];

  const steps = [
    {
      number: '1',
      title: 'Eligibility & JAMB',
      desc: 'Ensure you meet the minimum O’Level requirements and have selected Federal Polytechnic, Ukana in your UTME or completed a change of institution.',
    },
    {
      number: '2',
      title: 'Online Portal Application',
      desc: 'Visit the official Polytechnic e-Portal, create an applicant account, generate your invoice, and complete your biodata form.',
    },
    {
      number: '3',
      title: 'Document Upload & Verification',
      desc: 'Upload clear scanned copies of your O’Level statement of results, JAMB result slip, birth certificate or age declaration, and local government identification.',
    },
  ];

  const schools = [
    {
      name: 'School of Applied Sciences',
      departments: ['Computer Science', 'Science Laboratory Technology (SLT)', 'Statistics'],
    },
    {
      name: 'School of Engineering Technology',
      departments: ['Electrical/Electronics Engineering', 'Civil Engineering', 'Mechanical Engineering'],
    },
    {
      name: 'School of Business & Management Studies',
      departments: ['Accountancy', 'Business Administration & Management', 'Public Administration'],
    },
    {
      name: 'School of Environmental Studies',
      departments: ['Surveying & Geo-Informatics', 'Quantity Surveying', 'Estate Management'],
    },
  ];

  return (
    <div className="pt-28 lg:pt-36 pb-24 bg-white">
      {/* Header / Hero */}
      <section className="py-16 md:py-24 relative overflow-hidden text-center bg-slate-50/70 border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="text-brand-primary font-bold uppercase tracking-[0.3em] text-xs mb-4">Join Us</div>
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-display font-black text-slate-900 mb-6 leading-tight">
              Start Your <br />
              <span className="text-brand-primary italic">Academic Journey</span>
            </h1>
            <p className="text-lg md:text-xl text-slate-600 max-w-2xl mx-auto leading-relaxed mb-10">
              Join a vibrant community of technical innovators, researchers, and professional leaders. Applications are open for the 2024/2025 academic session.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <a
                href="https://eportal.fedpolyukana.edu.ng/pages/application/putme/putmelanding"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Button size="lg" className="bg-brand-primary hover:bg-green-800 text-white px-10 h-16 text-lg rounded-2xl font-bold shadow-xl shadow-brand-primary/20 inline-flex items-center">
                  Open Student Portal <ExternalLink className="ml-3 h-5 w-5" />
                </Button>
              </a>
              <a href="#requirements">
                <Button size="lg" variant="outline" className="border-gray-300 text-slate-800 hover:bg-gray-100 px-10 h-16 text-lg rounded-2xl">
                  View Requirements
                </Button>
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Requirements & Application Process */}
      <section id="requirements" className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-start">
          {/* General Requirements */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="flex items-center space-x-3 text-brand-primary mb-4">
              <span className="font-bold uppercase tracking-[0.3em] text-xs">Requirements</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-display font-black mb-8 text-slate-900 leading-tight">
              General <br />
              <span className="text-brand-primary italic">Eligibility Criteria</span>
            </h2>
            <ul className="space-y-6 text-base md:text-lg text-slate-700">
              {requirements.map((req, i) => (
                <li key={i} className="flex items-start space-x-4">
                  <div className="mt-1 bg-brand-primary/10 p-2 rounded-xl text-brand-primary shrink-0">
                    <CheckCircle2 className="h-5 w-5" />
                  </div>
                  <p className="leading-relaxed">{req}</p>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Process Steps */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="bg-gray-50 p-8 md:p-14 rounded-[3rem] border border-gray-100"
          >
            <div className="flex items-center space-x-3 text-brand-secondary mb-4">
              <span className="font-bold uppercase tracking-[0.3em] text-xs">How to Apply</span>
            </div>
            <h3 className="text-3xl md:text-4xl font-display font-bold mb-10 text-slate-900">
              Application <span className="text-brand-secondary italic">Process</span>
            </h3>
            <div className="space-y-10">
              {steps.map((step) => (
                <div key={step.number} className="flex space-x-6 items-start">
                  <div className="w-14 h-14 rounded-2xl bg-slate-900 text-white flex items-center justify-center font-black text-xl shrink-0 shadow-md">
                    {step.number}
                  </div>
                  <div>
                    <h4 className="text-xl font-bold mb-2 text-slate-900">{step.title}</h4>
                    <p className="text-slate-600 text-sm md:text-base leading-relaxed">{step.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-12 pt-8 border-t border-gray-200">
              <a
                href="https://eportal.fedpolyukana.edu.ng/pages/application/putme/putmelanding"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full"
              >
                <Button className="w-full bg-brand-primary hover:bg-green-800 text-white h-14 rounded-xl text-base font-bold shadow-md">
                  Launch Registration Portal <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Available Schools & Departments */}
      <section className="py-24 bg-slate-50 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="text-brand-primary font-bold uppercase tracking-[0.3em] text-xs mb-3">Academic Faculties</div>
            <h2 className="text-4xl md:text-5xl font-display font-black text-slate-900 mb-4">Programs Offered</h2>
            <p className="text-slate-600 max-w-2xl mx-auto text-base md:text-lg">
              Fully accredited National Diploma (ND) programs designed with practical, industry-aligned curricula.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {schools.map((school, i) => (
              <motion.div
                key={school.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-white p-8 rounded-[2rem] border border-gray-100 shadow-sm flex flex-col justify-between"
              >
                <div>
                  <div className="bg-brand-primary/10 w-12 h-12 rounded-xl flex items-center justify-center mb-6">
                    <GraduationCap className="h-6 w-6 text-brand-primary" />
                  </div>
                  <h4 className="text-xl font-display font-bold text-slate-900 mb-4">{school.name}</h4>
                  <ul className="space-y-2 mb-6">
                    {school.departments.map((dept) => (
                      <li key={dept} className="text-sm text-slate-600 flex items-center">
                        <span className="w-1.5 h-1.5 rounded-full bg-brand-primary mr-2" />
                        {dept}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="pt-4 border-t border-gray-100">
                  <span className="text-xs font-bold uppercase tracking-wider text-brand-primary">Full-time ND Program</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Support / Inquiries Callout */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-brand-primary rounded-[3rem] p-10 md:p-16 text-white text-center">
          <HelpCircle className="h-12 w-12 mx-auto mb-6 text-brand-secondary" />
          <h3 className="text-3xl md:text-4xl font-display font-bold mb-4">Have Questions About Admissions?</h3>
          <p className="text-white/80 max-w-2xl mx-auto text-lg mb-8 leading-relaxed">
            Our admissions helpdesk and academic affairs office are ready to assist you through any step of the verification and application process.
          </p>
          <a href="/contact">
            <Button size="lg" className="bg-white text-brand-primary hover:bg-gray-100 font-bold px-10 h-14 rounded-xl text-base shadow-lg">
              Contact Admissions Helpdesk
            </Button>
          </a>
        </div>
      </section>
    </div>
  );
}
