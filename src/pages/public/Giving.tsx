import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { Heart, Gift, HandHeart, GraduationCap, Building, Trophy, ArrowLeft, ArrowRight, ShieldCheck, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { toast } from "sonner";

export default function Giving() {
  const { slug } = useParams();
  
  const isForm = slug === 'form';
  const isGifts = slug === 'gifts';
  const isData = slug === 'data';

  const [formData, setFormData] = useState({
    designation: 'General Endowment',
    name: '',
    email: '',
    phone: '',
    amount: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const response = await fetch('/api/donor', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          phone: formData.phone,
          amount: formData.amount,
          designation: formData.designation
        }),
      });

      const result = await response.json();

      if (response.ok && result.success) {
        toast.success(
          result.referenceId
            ? `Thank you for your pledge! Reference: ${result.referenceId}`
            : 'Thank you for your pledge!'
        );
        setFormData({ designation: 'General Endowment', name: '', email: '', phone: '', amount: '' });
      } else {
        throw new Error(result.message || 'We could not record your pledge. Please try again.');
      }
    } catch (error) {
      toast.error(error instanceof Error ? error.message : 'Something went wrong. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="bg-white min-h-screen pt-40 lg:pt-48 pb-24">
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Link to="/" className="inline-flex items-center text-brand-primary font-bold text-xs uppercase tracking-widest mb-12 hover:gap-3 transition-all">
          <ArrowLeft className="h-4 w-4 mr-2" /> Back to Home
        </Link>

        {isGifts && (
          <div className="space-y-32">
            <header className="max-w-3xl">
              <div className="flex items-center gap-3 text-brand-primary mb-6">
                <Gift className="h-8 w-8" />
                <span className="text-xs font-bold uppercase tracking-[0.3em]">Support Our Mission</span>
              </div>
              <h1 className="text-5xl md:text-7xl font-display font-bold text-brand-text mb-8">Types of <span className="text-brand-primary italic">Gifts</span></h1>
              <p className="text-xl text-brand-text/60 leading-relaxed">
                Your generosity helps us maintain our standard of excellence and provide opportunities for students from all backgrounds. Explore the different ways you can contribute.
              </p>
            </header>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                { icon: GraduationCap, title: "Scholarships", desc: "Support talented students who face financial barriers to education." },
                { icon: Building, title: "Infrastructure", desc: "Contribute to the development of modern laboratories and workshops." },
                { icon: Trophy, title: "Endowments", desc: "Establish permanent funds that provide long-term support for research." }
              ].map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="bg-gray-50 p-12 rounded-[4rem] border border-gray-100 hover:border-brand-primary/20 transition-all group"
                >
                  <div className="bg-white w-16 h-16 rounded-3xl flex items-center justify-center mb-8 shadow-sm group-hover:bg-brand-primary group-hover:text-white transition-colors">
                    <item.icon className="h-8 w-8" />
                  </div>
                  <h3 className="text-2xl font-display font-bold text-brand-text mb-6">{item.title}</h3>
                  <p className="text-brand-text/60 leading-relaxed mb-8">{item.desc}</p>
                  <Button asChild variant="link" className="p-0 h-auto text-brand-primary font-bold uppercase tracking-widest text-[10px] group-hover:gap-2 transition-all">
                    <Link to="/giving/form">
                      Learn More <ArrowRight className="h-4 w-4" />
                    </Link>
                  </Button>
                </motion.div>
              ))}
            </div>
          </div>
        )}

        {isForm && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-start">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
            >
              <div className="flex items-center gap-3 text-brand-primary mb-6">
                <HandHeart className="h-8 w-8" />
                <span className="text-xs font-bold uppercase tracking-[0.3em]">Become a Donor</span>
              </div>
              <h1 className="text-5xl md:text-7xl font-display font-bold text-brand-text mb-8">Partner with <span className="text-brand-primary italic">Us</span></h1>
              <p className="text-xl text-brand-text/60 mb-12 leading-relaxed">
                Join our community of donors and supporters who are invested in the future of technical education in Nigeria. Every gift makes a difference.
              </p>
              
              <div className="bg-gray-50 p-8 rounded-[3rem] border border-gray-100">
                <ShieldCheck className="h-10 w-10 text-brand-primary mb-6" />
                <h4 className="font-bold text-brand-text mb-2">Secure & Transparent</h4>
                <p className="text-sm text-brand-text/60">
                  We ensure that 100% of your donation is directed to the specific cause you choose to support. Full financial reports are available annually.
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              className="bg-slate-900 p-12 md:p-16 rounded-[4rem] text-white"
            >
              <h2 className="text-3xl font-display mb-10 italic">Donor <span className="text-brand-primary">Form</span></h2>
              <form className="space-y-8" onSubmit={handleSubmit}>
                <div className="space-y-4">
                  <label className="text-[10px] font-bold uppercase tracking-widest text-white/40">Gift Designation</label>
                  <select 
                    name="designation"
                    value={formData.designation}
                    onChange={handleInputChange}
                    className="w-full bg-white/5 border-white/10 text-white rounded-xl h-14 px-4 focus:ring-1 focus:ring-brand-primary outline-none transition-all"
                  >
                    <option className="bg-slate-900">General Endowment</option>
                    <option className="bg-slate-900">Scholarship Fund</option>
                    <option className="bg-slate-900">Capital Projects</option>
                    <option className="bg-slate-900">Research Grants</option>
                  </select>
                </div>
                <div className="space-y-4">
                  <label className="text-[10px] font-bold uppercase tracking-widest text-white/40">Donor Information</label>
                  <input 
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    className="w-full bg-white/5 border-white/10 text-white rounded-xl h-14 px-4 focus:ring-1 focus:ring-brand-primary outline-none transition-all" 
                    placeholder="Full Name / Organization" 
                    required 
                  />
                  <input 
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    className="w-full bg-white/5 border-white/10 text-white rounded-xl h-14 px-4 focus:ring-1 focus:ring-brand-primary outline-none transition-all" 
                    placeholder="Email Address" 
                    required 
                  />
                  <input 
                    name="phone"
                    type="tel"
                    value={formData.phone}
                    onChange={handleInputChange}
                    className="w-full bg-white/5 border-white/10 text-white rounded-xl h-14 px-4 focus:ring-1 focus:ring-brand-primary outline-none transition-all" 
                    placeholder="Phone Number" 
                    required 
                  />
                </div>
                <div className="space-y-4">
                  <label className="text-[10px] font-bold uppercase tracking-widest text-white/40">Amount (NGN)</label>
                  <input 
                    name="amount"
                    value={formData.amount}
                    onChange={handleInputChange}
                    className="w-full bg-white/5 border-white/10 text-white rounded-xl h-14 px-4 focus:ring-1 focus:ring-brand-primary outline-none transition-all" 
                    placeholder="Enter amount" 
                    type="number" 
                    required 
                  />
                </div>
                <Button disabled={isSubmitting} className="w-full h-20 bg-brand-primary hover:bg-brand-primary/90 text-white rounded-2xl font-bold uppercase tracking-widest shadow-2xl shadow-brand-primary/20 transition-all hover:scale-105 active:scale-95">
                  {isSubmitting ? (
                    <>Processing... <Loader2 className="ml-2 h-5 w-5 animate-spin" /></>
                  ) : (
                    "Confirm Gift Intent"
                  )}
                </Button>
                <p className="text-[10px] text-center text-white/30 uppercase tracking-[0.2em] font-bold">
                  *Our development office will contact you for payment processing.
                </p>
              </form>
            </motion.div>
          </div>
        )}

        {!isGifts && !isForm && (
          <div className="text-center py-32">
             <Heart className="h-16 w-16 text-brand-primary mx-auto mb-8 animate-pulse" />
             <h1 className="text-5xl font-display font-bold text-brand-text mb-6">Institutional <span className="text-brand-primary italic">Giving</span></h1>
             <p className="text-brand-text/60 max-w-2xl mx-auto mb-12">
               Federal Polytechnic Ukana is committed to providing world-class education. Your support helps us achieve this goal.
             </p>
             <div className="flex flex-wrap justify-center gap-6">
                <Link to="/giving/gifts">
                  <Button size="lg" className="bg-brand-primary text-white h-16 px-12 rounded-2xl font-bold">
                    View Types of Gifts
                  </Button>
                </Link>
                <Link to="/giving/form">
                  <Button size="lg" variant="outline" className="border-gray-200 h-16 px-12 rounded-2xl font-bold">
                    Donate Now
                  </Button>
                </Link>
             </div>
          </div>
        )}
      </section>
    </div>
  );
}
