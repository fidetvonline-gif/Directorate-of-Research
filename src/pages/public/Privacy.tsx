import React from 'react';
import { motion } from 'motion/react';
import { Shield, Lock, Eye, Server } from 'lucide-react';

export default function Privacy() {
  return (
    <div className="pt-40 lg:pt-48 pb-24">
      <section className="py-24 max-w-4xl mx-auto px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div className="flex items-center space-x-4 text-brand-primary mb-8">
            <Shield className="h-10 w-10" />
            <h1 className="text-4xl md:text-5xl font-display font-bold text-brand-text">Privacy Policy</h1>
          </div>
          
          <div className="prose prose-lg max-w-none text-brand-text/70 space-y-12">
            <div>
              <h2 className="text-2xl font-bold text-brand-text mb-4">Introduction</h2>
              <p>
                The Federal Polytechnic Ukana ("we", "our", or "the Institution") is committed to protecting the privacy and security of your personal data. This policy explains how we collect, use, and safeguard information when you use our web portal and academic services.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 my-12">
              <div className="bg-gray-50 p-8 rounded-3xl border border-gray-100">
                <Lock className="h-8 w-8 text-brand-primary mb-4" />
                <h3 className="font-bold text-brand-text mb-2">Data Security</h3>
                <p className="text-sm">Technical and organizational measures to prevent unauthorized access.</p>
              </div>
              <div className="bg-gray-50 p-8 rounded-3xl border border-gray-100">
                <Eye className="h-8 w-8 text-brand-secondary mb-4" />
                <h3 className="font-bold text-brand-text mb-2">Transparency</h3>
                <p className="text-sm">Clear info about what data we collect and why we need it.</p>
              </div>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-brand-text mb-4">Information We Collect</h2>
              <p>We may collect personal details such as:</p>
              <ul className="list-disc list-inside mt-4 space-y-2">
                <li>Full Name and Contact Information</li>
                <li>Academic History and Qualifications</li>
                <li>Application Details and UTME Scores</li>
                <li>Portal Login Credentials</li>
              </ul>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-brand-text mb-4">How We Use Your Data</h2>
              <p>Your data is used primarily for:</p>
              <ul className="list-disc list-inside mt-4 space-y-2">
                <li>Processing Admissions and Academic Records</li>
                <li>Providing Access to Student and Staff Portals</li>
                <li>Communicating Institutional News and Updates</li>
                <li>Complying with Ministry of Education Regulations</li>
              </ul>
            </div>

            <div className="bg-brand-text p-12 rounded-[3rem] text-white/80">
              <h2 className="text-2xl font-bold text-white mb-6">Contact Privacy Office</h2>
              <p className="mb-6">If you have concerns about your data, please contact the ICT Directorate:</p>
              <p className="font-mono text-brand-primary tracking-wider">ict@fedpolyukana.edu.ng</p>
            </div>
          </div>
        </motion.div>
      </section>
    </div>
  );
}
