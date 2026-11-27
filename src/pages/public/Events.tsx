import React from 'react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { MapPin, Clock, ArrowRight, Calendar } from 'lucide-react';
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
}

const UPCOMING_EVENTS: Event[] = [];

const PAST_EVENTS: Event[] = [
  {
    id: 'two-day-research-workshop',
    title: 'Two-Day Research Workshop',
    date: '2026-11-20',
    dateLabel: '2 Days',
    monthLabel: 'Workshop',
    yearLabel: 'DRID',
    time: 'Two-Day Intensive Session',
    location: 'Federal Polytechnic, Ukana',
    description:
      'Researchers, faculty members, and innovators convened for the DRID Two-Day Research Workshop focused on advancing scholarly inquiry, grant writing, and institutional research capacity.',
    category: 'Past Workshop · Concluded',
  },
];

export default function Events() {
  return (
    <div className="bg-surface-canvas min-h-screen pt-36 lg:pt-44 pb-24">
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}>
            <p className="ds-kicker mb-3">Institutional Calendar</p>
            <h1 className="text-4xl md:text-6xl font-display font-semibold text-brand-text mb-5">
              Academic <span className="text-brand-primary italic">Events</span>
            </h1>
            <p className="text-stone-600 max-w-2xl mx-auto text-base md:text-lg leading-relaxed">
              Stay engaged with our academic community. Discover upcoming workshops, technical showcases, and concluded programmes at Federal Polytechnic Ukana.
            </p>
          </motion.div>
        </div>

        {/* Upcoming Events */}
        <div className="mb-16">
          <h2 className="text-xl font-display font-semibold text-brand-text mb-6">
            Upcoming Events
          </h2>

          {UPCOMING_EVENTS.length === 0 ? (
            <div className="bg-white rounded-2xl p-10 md:p-12 border border-stone-200 text-center">
              <div className="w-12 h-12 rounded-xl bg-brand-primary-tint text-brand-primary flex items-center justify-center mx-auto mb-5">
                <Calendar className="h-6 w-6" />
              </div>
              <h3 className="text-xl font-display font-semibold text-brand-text mb-2">
                No upcoming events scheduled
              </h3>
              <p className="text-stone-600 text-sm md:text-base max-w-lg mx-auto mb-7 leading-relaxed">
                There are no upcoming workshops or conferences open for registration right now. Check our news and notices for announcements on future programmes.
              </p>
              <div className="flex flex-wrap justify-center gap-3">
                <Link to="/news">
                  <Button className="rounded-lg bg-brand-primary hover:bg-brand-primary-dark text-white h-11 px-6 text-sm font-semibold">
                    View News &amp; Notices <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </Link>
                <Link to="/contact">
                  <Button
                    variant="outline"
                    className="rounded-lg border-stone-300 text-brand-text hover:bg-stone-100 h-11 px-6 text-sm font-semibold"
                  >
                    Contact Directorate
                  </Button>
                </Link>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-6">
              {UPCOMING_EVENTS.map((event) => (
                <div
                  key={event.id}
                  className="bg-white rounded-2xl p-6 md:p-10 border border-stone-200"
                >
                  <h3 className="text-2xl font-display font-semibold text-brand-text">
                    {event.title}
                  </h3>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Past Events */}
        {PAST_EVENTS.length > 0 && (
          <div>
            <h2 className="text-xl font-display font-semibold text-brand-text mb-6">
              Past Events
            </h2>
            <div className="grid grid-cols-1 gap-6">
              {PAST_EVENTS.map((event, index) => (
                <motion.div
                  key={event.id}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.08 }}
                  className="rounded-2xl p-6 md:p-10 border border-stone-200 bg-white flex flex-col md:flex-row items-start md:items-center gap-8"
                >
                  <div className="bg-stone-700 text-white p-6 rounded-xl flex flex-col items-center justify-center min-w-[130px] text-center shrink-0">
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
                    <p className="text-xs font-semibold uppercase tracking-[0.12em] text-stone-500 mb-2">
                      {event.category}
                    </p>
                    <h3 className="text-2xl font-display font-semibold text-brand-text mb-3">
                      {event.title}
                    </h3>
                    <p className="text-stone-600 text-sm md:text-base mb-5 max-w-2xl leading-relaxed">
                      {event.description}
                    </p>
                    <div className="flex flex-wrap gap-6 text-xs font-medium text-stone-500">
                      <div className="flex items-center gap-2">
                        <Clock className="h-4 w-4 text-stone-400" />
                        <span>{event.time}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <MapPin className="h-4 w-4 text-stone-400" />
                        <span>{event.location}</span>
                      </div>
                    </div>
                  </div>

                  <div className="shrink-0 w-full md:w-auto">
                    <span className="inline-flex items-center justify-center w-full md:w-auto rounded-lg bg-surface-subtle border border-stone-200 text-stone-600 h-11 px-5 text-xs font-semibold uppercase tracking-wider">
                      Event Concluded
                    </span>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        )}
      </section>
    </div>
  );
}
