import React from 'react';
import { motion } from 'motion/react';
import { MapPin, Clock, ArrowRight, ExternalLink } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface Event {
  id: number | string;
  title: string;
  date: string;
  dateLabel?: string;
  monthLabel?: string;
  yearLabel?: string;
  time: string;
  location: string;
  description: string;
  category: string;
  registrationUrl?: string;
  featured?: boolean;
}

const FEATURED_EVENTS: Event[] = [
  {
    id: 'two-day-research-workshop',
    title: 'Two-Day Research Workshop',
    date: new Date().toISOString(),
    dateLabel: '2 Days',
    monthLabel: 'Workshop',
    yearLabel: 'DRID',
    time: 'Two-Day Intensive Session',
    location: 'Federal Polytechnic, Ukana',
    description:
      'Join researchers, faculty members, and innovators for the DRID Two-Day Research Workshop focused on advancing scholarly inquiry, grant writing, and institutional research capacity.',
    category: 'Upcoming Workshop · Registration Open',
    registrationUrl:
      'https://docs.google.com/forms/d/e/1FAIpQLScokFHUhP3RemELhgB9Irz4IgYHYQnb0UBOvYADnaWreKXwmw/viewform?usp=preview',
    featured: true,
  },
];

export default function Events() {
  const events = FEATURED_EVENTS;

  return (
    <div className="bg-surface-canvas min-h-screen pt-36 lg:pt-44 pb-24">
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}>
            <p className="ds-kicker mb-3">Institutional Calendar</p>
            <h1 className="text-4xl md:text-6xl font-display font-semibold text-brand-text mb-5">
              Upcoming <span className="text-brand-primary italic">Events</span>
            </h1>
            <p className="text-stone-600 max-w-2xl mx-auto text-base md:text-lg leading-relaxed">
              Stay engaged with our vibrant academic community. From research workshops to technical showcases, discover upcoming programmes at Federal Polytechnic Ukana.
            </p>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 gap-6">
          {events.map((event, index) => (
            <motion.div
              key={event.id}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.08 }}
              className={`group rounded-2xl p-6 md:p-10 border transition-colors flex flex-col md:flex-row items-start md:items-center gap-8 ${
                event.featured
                  ? 'bg-white border-brand-primary/40 shadow-sm'
                  : 'bg-white border-stone-200 hover:border-stone-300'
              }`}
            >
              <div className="bg-brand-primary text-white p-6 rounded-xl flex flex-col items-center justify-center min-w-[130px] text-center shrink-0">
                <span className="text-2xl md:text-3xl font-mono font-semibold leading-none mb-1 tabular-nums">
                  {event.dateLabel || new Date(event.date).getDate()}
                </span>
                <span className="text-xs font-semibold uppercase tracking-widest text-white/90">
                  {event.monthLabel || new Date(event.date).toLocaleDateString('en-US', { month: 'short' })}
                </span>
                <span className="text-[11px] font-mono mt-1.5 text-white/75">
                  {event.yearLabel || new Date(event.date).getFullYear()}
                </span>
              </div>

              <div className="flex-grow text-left">
                <p className="text-xs font-semibold uppercase tracking-[0.12em] text-brand-primary mb-2">
                  {event.category}
                </p>
                <h3 className="text-2xl font-display font-semibold text-brand-text mb-3 group-hover:text-brand-primary transition-colors">
                  {event.title}
                </h3>
                <p className="text-stone-600 text-sm md:text-base mb-5 max-w-2xl leading-relaxed">
                  {event.description}
                </p>
                <div className="flex flex-wrap gap-6 text-xs font-medium text-stone-500">
                  <div className="flex items-center gap-2">
                    <Clock className="h-4 w-4 text-brand-primary" />
                    <span>{event.time}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <MapPin className="h-4 w-4 text-brand-secondary" />
                    <span>{event.location}</span>
                  </div>
                </div>
              </div>

              <div className="shrink-0 w-full md:w-auto">
                {event.registrationUrl ? (
                  <a
                    href={event.registrationUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block"
                  >
                    <Button className="w-full md:w-auto rounded-lg bg-brand-primary hover:bg-brand-primary-dark text-white h-12 px-6 text-sm font-semibold transition-colors">
                      Register Now <ExternalLink className="ml-2 h-4 w-4" />
                    </Button>
                  </a>
                ) : (
                  <Button
                    variant="outline"
                    className="w-full md:w-auto rounded-lg border-stone-300 h-12 px-6 text-xs font-semibold hover:bg-stone-100 transition-colors"
                  >
                    Set Reminder <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
}
