import React from 'react';
import { motion } from 'motion/react';
import { Scale, CheckCircle2, AlertTriangle } from 'lucide-react';

export default function Terms() {
  return (
    <div className="pt-40 lg:pt-48 pb-24">
      <section className="py-24 max-w-4xl mx-auto px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div className="flex items-center space-x-4 text-brand-secondary mb-8">
            <Scale className="h-10 w-10" />
            <h1 className="text-4xl md:text-5xl font-display font-bold text-brand-text">Terms of Service</h1>
          </div>
          
          <div className="prose prose-lg max-w-none text-brand-text/70 space-y-12">
            <div>
              <h2 className="text-2xl font-bold text-brand-text mb-4">Acceptance of Terms</h2>
              <p>
                By accessing and using the Federal Polytechnic Ukana web portal, you agree to comply with and be bound by the following terms and conditions. If you disagree with any part of these terms, please do not use our services.
              </p>
            </div>

            <div className="bg-orange-50/50 p-8 rounded-3xl border border-orange-100 flex items-start space-x-6 my-12">
              <AlertTriangle className="h-10 w-10 text-orange-500 shrink-0 mt-1" />
              <div>
                <h3 className="font-bold text-brand-text mb-2">Usage Restrictions</h3>
                <p className="text-sm">Unauthorized attempts to access the administrative panel or database are strictly prohibited and will be reported to relevant authorities.</p>
              </div>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-brand-text mb-4">Academic Integrity</h2>
              <p>Users of the portal must:</p>
              <ul className="space-y-4 mt-6">
                <li className="flex items-start space-x-3 text-sm">
                  <CheckCircle2 className="h-5 w-5 text-brand-primary shrink-0" />
                  <span>Provide accurate and truthful information during admission and registration.</span>
                </li>
                <li className="flex items-start space-x-3 text-sm">
                  <CheckCircle2 className="h-5 w-5 text-brand-primary shrink-0" />
                  <span>Use legitimate portal credentials provided by the ICT directorate.</span>
                </li>
                <li className="flex items-start space-x-3 text-sm">
                  <CheckCircle2 className="h-5 w-5 text-brand-primary shrink-0" />
                  <span>Respect intellectual property rights when accessing e-library resources.</span>
                </li>
              </ul>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-brand-text mb-4">Limitation of Liability</h2>
              <p>
                The Institution provides this portal "as is" and does not guarantee uninterrupted access. We are not liable for any losses arising from technical failures beyond our reasonable control.
              </p>
            </div>

            <div className="border-t border-gray-100 pt-12 text-sm italic">
              Last Updated: June 2025
            </div>
          </div>
        </motion.div>
      </section>
    </div>
  );
}
