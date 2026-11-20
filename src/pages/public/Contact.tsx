import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Mail, Phone, MapPin, Send, Clock, Globe, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent } from '@/components/ui/card';
import { toast } from "sonner";


export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.id]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          phone: formData.phone,
          subject: formData.subject,
          message: formData.message
        }),
      });

      const result = await response.json();

      if (response.ok && result.success) {
        toast.success(
          result.referenceId
            ? `Message sent successfully! Reference: ${result.referenceId}`
            : 'Message sent successfully!'
        );
        setFormData({ name: '', email: '', phone: '', subject: '', message: '' });
      } else {
        throw new Error(result.message || 'We could not send your message. Please try again.');
      }
    } catch (error) {
      toast.error(error instanceof Error ? error.message : 'Something went wrong. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="pt-40 lg:pt-48 pb-24">
      <section className="bg-gray-50 py-20 border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-5xl font-bold mb-4 text-brand-text">Connect with DRID</h1>
          <p className="text-xl text-brand-text/50 max-w-2xl">
            Have research proposals or innovation ideas? Our directorate is ready to collaborate.
          </p>
        </div>
      </section>

      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Contact Info */}
          <div className="lg:col-span-1 space-y-8">
            <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
              <h3 className="text-2xl font-bold mb-8">Get in Touch</h3>
              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="bg-brand-primary/10 p-3 rounded-2xl">
                    <MapPin className="h-6 w-6 text-brand-primary" />
                  </div>
                  <div>
                    <p className="font-bold text-brand-text">Main Campus</p>
                    <p className="text-brand-text/70 text-sm">Ukana, Essien Udim LGA, Akwa Ibom State, Nigeria</p>
                  </div>
                </div>

                <div className="pt-4 border-t border-gray-100">
                  <p className="font-bold text-brand-text text-sm uppercase tracking-wider mb-3 text-brand-primary">Director's Office</p>
                  <div className="space-y-2">
                    <div className="flex items-center text-sm text-brand-text/70">
                      <Mail className="h-4 w-4 mr-2 text-brand-secondary" />
                      director.research@fedpolyukana.edu.ng
                    </div>
                    <div className="flex items-center text-sm text-brand-text/70 font-display">
                      <Mail className="h-4 w-4 mr-2 text-brand-secondary" />
                      drid@fedpolyukana.edu.ng
                    </div>
                    <div className="flex items-center text-sm text-brand-text/70">
                      <Phone className="h-4 w-4 mr-2 text-brand-primary" />
                      +234 7018381355
                    </div>
                  </div>
                </div>

                <div className="pt-4 border-t border-gray-100">
                  <p className="font-bold text-brand-text text-sm uppercase tracking-wider mb-3 text-brand-primary">Grants & Funding</p>
                  <div className="space-y-2">
                    <div className="flex items-center text-sm text-brand-text/70">
                      <Mail className="h-4 w-4 mr-2 text-brand-secondary" />
                      grants@fedpolyukana.edu.ng
                    </div>
                  </div>
                </div>

                <div className="pt-4 border-t border-gray-100">
                  <p className="font-bold text-brand-text text-sm uppercase tracking-wider mb-3 text-brand-primary">Innovation Lab</p>
                  <div className="space-y-2">
                    <div className="flex items-center text-sm text-brand-text/70">
                      <Mail className="h-4 w-4 mr-2 text-brand-secondary" />
                      innovation@fedpolyukana.edu.ng
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-brand-primary p-8 rounded-3xl text-white">
              <h3 className="text-xl font-bold mb-4 flex items-center">
                <Clock className="mr-2 h-5 w-5" /> Working Hours
              </h3>
              <div className="space-y-2 text-sm text-white/80">
                <div className="flex justify-between">
                  <span>Monday - Friday</span>
                  <span>8:00 AM - 4:00 PM</span>
                </div>
                <div className="flex justify-between">
                  <span>Saturday</span>
                  <span>9:00 AM - 1:00 PM</span>
                </div>
                <div className="flex justify-between">
                  <span>Sunday</span>
                  <span>Closed</span>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-2">
            <Card className="border-none shadow-xl rounded-[2.5rem] overflow-hidden">
              <CardContent className="p-12">
                <h3 className="text-3xl font-bold mb-8">Send us a Message</h3>
                <form className="grid grid-cols-1 md:grid-cols-2 gap-8" onSubmit={handleSubmit}>
                  <div className="space-y-2">
                    <Label htmlFor="name">Full Name</Label>
                    <Input id="name" value={formData.name} onChange={handleInputChange} placeholder="John Doe" className="h-12 bg-gray-50 border-none rounded-xl" required />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email">Email Address</Label>
                    <Input id="email" type="email" value={formData.email} onChange={handleInputChange} placeholder="john@example.com" className="h-12 bg-gray-50 border-none rounded-xl" required />
                  </div>
                  <div className="space-y-2 md:col-span-2">
                    <Label htmlFor="phone">Phone Number</Label>
                    <Input id="phone" type="tel" value={formData.phone} onChange={handleInputChange} placeholder="+234 800 000 0000" className="h-12 bg-gray-50 border-none rounded-xl" required />
                  </div>
                  <div className="space-y-2 md:col-span-2">
                    <Label htmlFor="subject">Subject</Label>
                    <Input id="subject" value={formData.subject} onChange={handleInputChange} placeholder="How can we help?" className="h-12 bg-gray-50 border-none rounded-xl" required />
                  </div>
                  <div className="space-y-2 md:col-span-2">
                    <Label htmlFor="message">Message</Label>
                    <textarea 
                      id="message" 
                      rows={6} 
                      value={formData.message}
                      onChange={handleInputChange}
                      className="w-full p-4 bg-gray-50 border-none rounded-xl focus:ring-2 focus:ring-brand-primary outline-none transition-all"
                      placeholder="Write your message here..."
                      required
                    ></textarea>
                  </div>
                  <div className="md:col-span-2">
                    <Button type="submit" disabled={isSubmitting} className="w-full md:w-auto bg-brand-primary hover:bg-brand-secondary text-white h-14 px-12 rounded-xl text-lg">
                      {isSubmitting ? (
                        <>Sending... <Loader2 className="ml-2 h-5 w-5 animate-spin" /></>
                      ) : (
                        <>Send Message <Send className="ml-2 h-5 w-5" /></>
                      )}
                    </Button>
                  </div>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-12">
          <h2 className="text-3xl font-bold text-brand-text mb-4">Find Us</h2>
          <p className="text-brand-text/50">Visit our main campus for administrative inquiries and academic activities.</p>
        </div>
                <iframe 
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3973.82103229945!2d7.712173110084744!3d5.1325060377424565!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x1042aa8b7c2eaf99%3A0x678f40eb2eb7de6f!2sFederal%20Polytechnic%20Ukana!5e0!3m2!1sen!2sng!4v1783017800239!5m2!1sen!2sng"
          className="h-[600px] w-full rounded-[3rem]"
          style={{ border: 0 }}
          allowFullScreen
          loading="lazy"
          referrerPolicy="strict-origin-when-cross-origin"
          title="Campus Location"
        />
      </section>
    </div>
  );
}
