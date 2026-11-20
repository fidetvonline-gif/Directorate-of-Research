import React from 'react';
import { motion } from 'motion/react';
import { ShieldCheck, Award, Lightbulb, Users, Target, Eye } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';

export default function About() {
  const managementTeam = [
    {
      title: 'Rector',
      name: 'Mrs. Eduma Enobong Essien',
      image: 'https://fedpolyukana.edu.ng/wp-content/uploads/2025/02/RECTOR.jpg',
      bio: 'Leading Federal Polytechnic, Ukana with a dedicated vision of technical education and human capital development.',
    },
    {
      title: 'Registrar',
      name: 'Mr. Idhigu H. L',
      image: 'https://fedpolyukana.edu.ng/wp-content/uploads/2026/06/IMG-20260611-WA0037.jpg',
      bio: 'Overseeing institutional administration, statutory academic processes, and institutional governance.',
    },
    {
      title: 'Bursar',
      name: 'Dr. Emmanuel Obinna Esomonu',
      image: 'https://fedpolyukana.edu.ng/wp-content/uploads/2025/02/BURSAR.jpg',
      bio: 'Managing the financial strategy, capital projects allocation, and budgetary fidelity of the institution.',
    },
    {
      title: 'Polytechnic Librarian',
      name: 'Ehikioya Akhidenor Uduebor',
      image: 'https://fedpolyukana.edu.ng/wp-content/uploads/2025/12/POLYTECHNIC-LIBARIAN.jpeg',
      bio: 'Directing digital resource repositories, physical library systems, and academic reference materials.',
    },
  ];

  const coreValues = [
    {
      title: 'Integrity',
      icon: ShieldCheck,
      desc: 'Unwavering commitment to honesty, transparency, and high ethical standards in all academic and administrative affairs.',
    },
    {
      title: 'Excellence',
      icon: Award,
      desc: 'Striving for the highest quality in technical pedagogy, vocational instruction, and applied research output.',
    },
    {
      title: 'Innovation',
      icon: Lightbulb,
      desc: 'Embracing cutting-edge technology, creative problem-solving, and practical entrepreneurship.',
    },
    {
      title: 'Self-Reliance',
      icon: Users,
      desc: 'Empowering students and trainees with real-world skills that foster independence and nation building.',
    },
  ];

  return (
    <div className="pt-28 lg:pt-36 pb-24 bg-surface-canvas">
      {/* Header Section */}
      <section className="py-16 md:py-24 text-center bg-white border-b border-stone-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <p className="ds-kicker mb-4">Our Identity</p>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-display font-semibold text-brand-text mb-6 leading-tight">
              Excellence <span className="text-brand-primary italic">Defined</span>
            </h1>
            <p className="text-base md:text-xl text-stone-600 max-w-3xl mx-auto leading-relaxed">
              Federal Polytechnic, Ukana is a center of excellence dedicated to technical education, vocational training, research, and professional development in Nigeria.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Legacy & History Section */}
      <section className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <div className="rounded-2xl overflow-hidden border border-stone-200 aspect-[4/3] bg-stone-100">
              <img
                src="https://fedpolyukana.edu.ng/wp-content/uploads/2026/06/ChatGPT-Image-Jun-30-2026-12_31_08-PM.png"
                alt="Federal Polytechnic Ukana Campus"
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
                onError={(e) => {
                  (e.target as HTMLImageElement).src = 'https://fedpolyukana.edu.ng/wp-content/uploads/2021/04/LIBRARY-PIC-FOR-SLIDERS-RESO.jpg';
                }}
              />
            </div>
            <div className="mt-4 inline-flex items-center gap-3 bg-white border border-stone-200 px-5 py-3 rounded-xl">
              <span className="text-2xl font-mono font-semibold text-brand-primary tabular-nums">2014</span>
              <span className="text-xs uppercase font-semibold tracking-widest text-stone-500">Year Established</span>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <p className="ds-kicker mb-3">Our Legacy</p>
            <h2 className="text-3xl md:text-5xl font-display font-semibold mb-6 text-brand-text leading-tight">
              Established for <span className="text-brand-primary italic">National Innovation</span>
            </h2>
            <div className="space-y-5 text-stone-700 text-base md:text-lg leading-relaxed">
              <p>
                The Federal Polytechnic, Ukana was established in 2014 by the Federal Government of Nigeria. Located in the serene, learning-conducive environment of Ukana, Essien Udim Local Government Area of Akwa Ibom State.
              </p>
              <p>
                Since its inception, the institution has grown steadily, expanding its accredited academic programs, modern laboratory complexes, and infrastructure to meet the national and regional demand for technical and vocational manpower.
              </p>
              <p>
                Our institutional focus remains clear: produce graduates who are academically grounded, technologically adept, and practically equipped to solve real-world industrial and economic challenges.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Mission & Vision Section */}
      <section className="py-24 bg-surface-subtle border-y border-stone-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="md:col-span-7 bg-white p-10 md:p-12 rounded-2xl border border-stone-200"
            >
              <div className="bg-brand-primary-tint w-14 h-14 rounded-xl flex items-center justify-center mb-8">
                <Target className="h-7 w-7 text-brand-primary" />
              </div>
              <h3 className="text-3xl font-display font-semibold mb-4 text-brand-text">Our Mission</h3>
              <p className="text-stone-600 text-lg leading-relaxed">
                To provide high-quality technical and vocational education and training that empowers individuals with skills for self-reliance, industrial relevance, and sustainable national development.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="md:col-span-5 bg-surface-ink p-10 md:p-12 rounded-2xl border border-stone-800 text-white"
            >
              <div className="bg-white/10 w-14 h-14 rounded-xl flex items-center justify-center mb-8">
                <Eye className="h-7 w-7 text-brand-secondary" />
              </div>
              <h3 className="text-3xl font-display font-semibold mb-4 text-white">Our Vision</h3>
              <p className="text-stone-300 text-lg leading-relaxed">
                To be a world-class polytechnic recognized globally for excellence in technological innovation, applied research, and skill-oriented manpower development.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Core Values Section */}
      <section className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <p className="ds-kicker mb-3">Institutional Pillars</p>
          <h2 className="text-3xl md:text-5xl font-display font-semibold text-brand-text mb-4">Core Values</h2>
          <p className="text-stone-600 max-w-2xl mx-auto text-base md:text-lg">
            The foundational principles that guide our academic and professional conduct across all faculties and directorates.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {coreValues.map((val, i) => (
            <motion.div
              key={val.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="p-8 bg-white rounded-2xl border border-stone-200 flex flex-col"
            >
              <div className="bg-brand-primary-tint w-12 h-12 rounded-xl flex items-center justify-center mb-6">
                <val.icon className="h-6 w-6 text-brand-primary" />
              </div>
              <h4 className="text-xl font-display font-semibold mb-2 text-brand-text">{val.title}</h4>
              <p className="text-stone-600 text-sm leading-relaxed">{val.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Management Team / Leadership */}
      <section id="management" className="py-24 bg-surface-subtle border-y border-stone-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <p className="ds-kicker mb-3">Institutional Leadership</p>
            <h2 className="text-3xl md:text-5xl font-display font-semibold mb-4 text-brand-text">
              Management <span className="italic text-brand-primary">Team</span>
            </h2>
            <p className="text-stone-600 max-w-2xl mx-auto text-base md:text-lg">
              Dedicated academic administrators steering Federal Polytechnic, Ukana towards academic excellence and national impact.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {managementTeam.map((member, i) => (
              <motion.div
                key={member.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="bg-white rounded-2xl p-6 text-center border border-stone-200 flex flex-col items-center"
              >
                <div className="w-28 h-28 rounded-xl overflow-hidden mb-5 border border-stone-200 bg-stone-100">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-full h-full object-cover object-top"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <span className="text-xs uppercase font-semibold tracking-widest text-brand-primary mb-1.5 block">
                  {member.title}
                </span>
                <h4 className="text-lg font-display font-semibold text-brand-text mb-2 leading-snug">{member.name}</h4>
                <p className="text-stone-600 text-xs leading-relaxed mt-auto">{member.bio}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* DRID Directorate Highlight */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-surface-ink rounded-2xl p-8 md:p-14 text-white grid grid-cols-1 lg:grid-cols-12 gap-10 items-center border border-stone-800">
            <div className="lg:col-span-8">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-brand-secondary mb-3">
                Research &amp; Development
              </p>
              <h3 className="text-3xl md:text-4xl font-display font-semibold mb-5 text-white leading-tight">
                Directorate of Research, Innovation &amp; Development (DRID)
              </h3>
              <p className="text-stone-300 text-base md:text-lg leading-relaxed mb-8">
                Headed by Ag. Director Dr. Daniel Aniekan Aloysius, CLN, FIIKM, DRID coordinates research grants, institutional monographs, international conferences, and patent commercialization for Federal Polytechnic, Ukana.
              </p>
              <div className="flex flex-wrap gap-3">
                <Link to="/director">
                  <Button className="bg-brand-primary hover:bg-brand-primary-dark text-white font-semibold px-6 h-12 rounded-lg">
                    View Director Profile
                  </Button>
                </Link>
                <Link to="/publications">
                  <Button variant="outline" className="bg-transparent border-white/25 text-white hover:bg-white/10 hover:text-white px-6 h-12 rounded-lg font-semibold">
                    View Publications
                  </Button>
                </Link>
              </div>
            </div>
            <div className="lg:col-span-4 flex justify-center">
              <Link to="/director" className="group block w-full max-w-xs">
                <div className="p-6 bg-white/5 rounded-2xl border border-white/15 text-center group-hover:border-brand-secondary transition-colors">
                  <div className="w-32 h-36 rounded-xl overflow-hidden mx-auto mb-4 border border-white/20 bg-stone-800">
                    <img
                      src="https://fedpolyukana.edu.ng/wp-content/uploads/2024/08/DR-ALOYSIUS.jpg"
                      alt="Dr. Daniel Aniekan Aloysius"
                      className="w-full h-full object-cover object-top"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <h4 className="text-lg font-display font-semibold text-white group-hover:text-brand-secondary transition-colors">
                    Dr. Daniel Aniekan Aloysius
                  </h4>
                  <p className="text-xs font-mono text-brand-secondary mt-1">CLN, FIIKM</p>
                  <p className="text-xs text-stone-300 mt-1">Ag. Director, DRID</p>
                  <span className="inline-block mt-4 text-xs font-semibold text-white underline group-hover:text-brand-secondary">
                    Read Full Biography &rarr;
                  </span>
                </div>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
