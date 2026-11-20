import React from 'react';
import { motion } from 'motion/react';
import { Zap, Target, BookOpen } from 'lucide-react';

export default function InnovationHub() {
  return (
    <div className="pt-40 pb-24 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        <h1 className="text-5xl font-display text-brand-text mb-12">Innovation Hub</h1>
        <div className="space-y-8 text-lg text-gray-700 leading-relaxed">
          <p>
            The DRID Innovation Hub serves as a collaborative space for faculty and students to translate creative ideas into tangible technological solutions.
          </p>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-brand-primary/5 p-8 rounded-3xl">
              <Zap className="text-brand-primary mb-4 h-10 w-10" />
              <h3 className="text-xl font-bold mb-2">Prototyping</h3>
              <p>Tools and guidance to turn concepts into working prototypes.</p>
            </div>
            <div className="bg-brand-secondary/5 p-8 rounded-3xl">
              <Target className="text-brand-secondary mb-4 h-10 w-10" />
              <h3 className="text-xl font-bold mb-2">Mentorship</h3>
              <p>Connect with industry experts to refine innovation pathways.</p>
            </div>
          </div>
          <p>
            Visit us at the Innovation Hub to explore collaboration opportunities.
          </p>
        </div>
      </div>
    </div>
  );
}
