import React from 'react';
import { motion } from 'motion/react';
import { Target, DollarSign, BookOpen } from 'lucide-react';

export default function Grants() {
  return (
    <div className="pt-40 pb-24 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        <h1 className="text-5xl font-display text-brand-text mb-12">Grants & Funding</h1>
        <div className="space-y-8 text-lg text-gray-700 leading-relaxed">
          <p>
            The Directorate of Research and Innovation Development (DRID) provides comprehensive support for faculty seeking research funding from national, international, and industrial sources.
          </p>
          <div className="bg-gray-50 p-8 rounded-3xl border border-gray-100">
            <h2 className="text-3xl font-display text-brand-primary mb-6 flex items-center gap-3">
              <DollarSign className="text-brand-secondary" /> Grant Services
            </h2>
            <ul className="space-y-4">
              <li>• Assistance with grant application writing and budget development.</li>
              <li>• Identification of relevant funding opportunities.</li>
              <li>• Management of awarded research grants.</li>
              <li>• Reporting and compliance support.</li>
            </ul>
          </div>
          <p>
            For inquiries regarding current funding opportunities, please contact the Grants Office at <a href="mailto:grants@fedpolyukana.edu.ng" className="text-brand-primary font-bold">grants@fedpolyukana.edu.ng</a>.
          </p>
        </div>
      </div>
    </div>
  );
}
