import React from 'react';
import { Link } from 'react-router-dom';
import { HelpCircle, MessageSquare, BookOpen } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';

export default function Support() {
  return (
    <div className="min-h-screen bg-surface-canvas pt-36 lg:pt-44 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <p className="ds-kicker mb-3">Help & Support</p>
          <h1 className="text-4xl md:text-5xl font-display font-semibold text-brand-text mb-4">
            How Can We <span className="text-brand-primary italic">Help You?</span>
          </h1>
          <p className="text-stone-600 text-lg leading-relaxed">
            Find answers to frequently asked questions or get in touch with the Directorate of Research, Innovation and Development.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {[
            { title: 'Student & Portal Help', desc: 'Assistance with admission screening, portal registration, and fee payments.', icon: HelpCircle },
            { title: 'Research Grants & Ethics', desc: 'Inquiries regarding grant applications, ethical review boards, and funding.', icon: BookOpen },
            { title: 'General Inquiries', desc: 'Direct contact with the Registrar and Public Relations unit.', icon: MessageSquare }
          ].map((item, i) => (
            <Card key={i} className="border border-stone-200 bg-white rounded-2xl shadow-none p-8 text-center flex flex-col justify-between">
              <div>
                <div className="bg-brand-primary-tint text-brand-primary p-4 rounded-xl w-fit mx-auto mb-6">
                  <item.icon className="w-7 h-7" />
                </div>
                <h3 className="text-xl font-bold text-brand-text mb-2">{item.title}</h3>
                <p className="text-sm text-stone-600 leading-relaxed mb-6">{item.desc}</p>
              </div>
              <Button asChild className="w-full bg-brand-primary hover:bg-brand-primary-dark text-white rounded-lg h-11">
                <Link to="/contact">Contact Support</Link>
              </Button>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
