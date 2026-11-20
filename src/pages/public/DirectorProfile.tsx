import React from 'react';
import { Award, BookOpen, Mail, GraduationCap, Briefcase, CheckCircle2, ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Link } from 'react-router-dom';

export default function DirectorProfile() {
  const [imgError, setImgError] = React.useState(false);

  return (
    <div className="min-h-screen bg-surface-canvas pt-32 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Breadcrumb & Section Kicker */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-8 pb-4 border-b border-stone-200">
          <p className="ds-kicker">
            Directorate Leadership · Official Profile
          </p>
          <Link to="/" className="inline-flex items-center gap-1.5 text-xs font-semibold text-stone-600 hover:text-brand-primary transition-colors">
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Home</span>
          </Link>
        </div>

        {/* Hero Profile Card */}
        <div className="bg-white rounded-2xl border border-stone-200 overflow-hidden mb-12">
          <div className="grid grid-cols-1 lg:grid-cols-12">

            {/* Left Column: Solid Deep Institutional Ink */}
            <div className="lg:col-span-4 bg-surface-ink text-white p-8 md:p-10 flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-stone-800">
              <div>
                <div className="w-44 h-56 md:w-52 md:h-64 rounded-xl bg-stone-800 border border-white/15 mx-auto mb-8 flex items-center justify-center overflow-hidden">
                  {!imgError ? (
                    <img
                      src="https://user58572.na.imgto.link/public/20261120/3e2dcf1d45a2cb019e402f13-whatsapp-image-2026-11-20-at-3-57-40-pm.avif"
                      alt="Dr. Daniel Aniekan Aloysius"
                      className="w-full h-full object-cover object-top"
                      referrerPolicy="no-referrer"
                      onError={() => setImgError(true)}
                    />
                  ) : (
                    <GraduationCap className="w-20 h-20 text-stone-400" />
                  )}
                </div>

                <h2 className="text-2xl md:text-3xl font-display font-semibold text-white text-center mb-1.5 leading-tight">
                  Dr. Daniel Aniekan Aloysius
                </h2>
                <p className="text-brand-secondary text-center text-xs font-mono uppercase tracking-widest mb-6">
                  CLN, FIIKM
                </p>

                <div className="bg-white/5 rounded-xl p-4 text-center border border-white/10 mb-6">
                  <span className="text-[11px] uppercase tracking-widest text-stone-400 block mb-1 font-semibold">Position</span>
                  <span className="text-sm font-medium text-white block">Ag. Director of Research, Innovation, and Development</span>
                  <span className="text-xs text-stone-300 block mt-1">Federal Polytechnic, Ukana, Akwa Ibom State</span>
                </div>
              </div>

              <div className="space-y-2.5 pt-6 border-t border-white/10 text-xs">
                <a href="mailto:daniel.aloysius@fedpolyukana.edu.ng" className="flex items-center space-x-2.5 text-stone-200 hover:text-white transition-colors">
                  <Mail className="w-4 h-4 text-brand-primary shrink-0" />
                  <span className="truncate">daniel.aloysius@fedpolyukana.edu.ng</span>
                </a>
                <a href="mailto:danalo4life@gmail.com" className="flex items-center space-x-2.5 text-stone-300 hover:text-white transition-colors">
                  <Mail className="w-4 h-4 text-brand-secondary shrink-0" />
                  <span className="truncate">danalo4life@gmail.com</span>
                </a>
              </div>
            </div>

            {/* Right Column: Bio & Overview */}
            <div className="lg:col-span-8 p-8 md:p-12 flex flex-col justify-between bg-white">
              <div>
                <div className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.12em] text-stone-500 mb-4">
                  <span className="text-brand-primary">Profile Overview</span>
                  <span aria-hidden="true">·</span>
                  <span>Federal Polytechnic, Ukana</span>
                </div>

                <h1 className="text-3xl md:text-4xl font-display font-semibold text-brand-text mb-6 leading-snug">
                  Erudite Scholar, Administrator &amp; Information Scientist
                </h1>

                <div className="space-y-4 text-stone-700 text-base leading-relaxed max-w-prose">
                  <p>
                    <strong className="text-brand-text">Dr. Daniel Aniekan Aloysius</strong> is an erudite scholar, seasoned higher education administrator, and information scientist at Federal Polytechnic, Ukana. As the Ag. Director of Research, Innovation, and Development, he leads the institution’s strategic research initiatives, fosters academic innovation, and drives policy frameworks that advance institutional growth and scholarly excellence.
                  </p>
                  <p>
                    He possesses a solid academic background in his discipline, holding a Bachelor’s degree, a Master’s degree, and a Doctor of Philosophy (Ph.D.) in Library and Information Science.
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-10 pt-8 border-t border-stone-200">
                <div className="bg-surface-subtle p-5 rounded-xl border border-stone-200">
                  <span className="text-2xl font-mono font-semibold text-brand-primary block mb-1 tabular-nums">50+</span>
                  <span className="text-xs text-stone-600 font-medium">Peer-Reviewed Papers</span>
                </div>
                <div className="bg-surface-subtle p-5 rounded-xl border border-stone-200">
                  <span className="text-2xl font-mono font-semibold text-brand-primary block mb-1 tabular-nums">2</span>
                  <span className="text-xs text-stone-600 font-medium">Published Academic Books</span>
                </div>
                <div className="bg-surface-subtle p-5 rounded-xl border border-stone-200">
                  <span className="text-xl font-mono font-semibold text-brand-text block mb-1">FIIKM · CLN</span>
                  <span className="text-xs text-stone-600 font-medium">Professional Fellowships</span>
                </div>
              </div>
            </div>

          </div>
        </div>

        {/* Detailed Sections Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">

          {/* Administrative Leadership */}
          <Card className="border-stone-200 shadow-none rounded-2xl bg-white lg:col-span-2">
            <CardContent className="p-8 md:p-10">
              <div className="flex items-center space-x-3 mb-6 pb-4 border-b border-stone-200">
                <div className="bg-brand-primary-tint text-brand-primary p-2.5 rounded-lg">
                  <Briefcase className="w-5 h-5" />
                </div>
                <h3 className="text-xl md:text-2xl font-display font-semibold text-brand-text">Administrative Leadership &amp; Milestones</h3>
              </div>

              <div className="space-y-6 text-stone-700 text-base leading-relaxed">
                <p>
                  A distinguished leader in academic and library administration, Dr. Aloysius has held several pivotal management positions throughout his career:
                </p>
                <div className="space-y-4">
                  <div className="flex items-start space-x-4 bg-surface-subtle p-5 rounded-xl border border-stone-200">
                    <span className="font-mono text-xs font-semibold text-brand-primary bg-brand-primary-tint px-2.5 py-1 rounded-md shrink-0 mt-0.5">01</span>
                    <div>
                      <h4 className="font-bold text-brand-text mb-1">Pioneer Head, Akwa Ibom State Electronic Library</h4>
                      <p className="text-sm text-stone-600">Served at IBB Way, Uyo, playing a foundational role in digital library management and information service delivery.</p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-4 bg-surface-subtle p-5 rounded-xl border border-stone-200">
                    <span className="font-mono text-xs font-semibold text-brand-primary bg-brand-primary-tint px-2.5 py-1 rounded-md shrink-0 mt-0.5">02</span>
                    <div>
                      <h4 className="font-bold text-brand-text mb-1">Pioneer Head, Dept. of Library &amp; Information Science</h4>
                      <p className="text-sm text-stone-600">Made history at Federal Polytechnic, Ukana by establishing the foundational academic, administrative, and accreditation structures for the department.</p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-4 bg-surface-subtle p-5 rounded-xl border border-stone-200">
                    <span className="font-mono text-xs font-semibold text-brand-primary bg-brand-primary-tint px-2.5 py-1 rounded-md shrink-0 mt-0.5">03</span>
                    <div>
                      <h4 className="font-bold text-brand-text mb-1">Immediate Past Acting Polytechnic Librarian</h4>
                      <p className="text-sm text-stone-600">Spearheaded library operations, resource management, and digital service delivery in this Principal Officer role.</p>
                    </div>
                  </div>
                </div>
                <p className="text-sm text-stone-600 pt-2">
                  Beyond his core portfolios, he has served as Chairman and key member of numerous statutory and management committees, contributing significantly to institutional governance.
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Honours & Professional Affiliations */}
          <Card className="border-stone-200 shadow-none rounded-2xl bg-white">
            <CardContent className="p-8 md:p-10">
              <div className="flex items-center space-x-3 mb-6 pb-4 border-b border-stone-200">
                <div className="bg-brand-primary-tint text-brand-primary p-2.5 rounded-lg">
                  <Award className="w-5 h-5" />
                </div>
                <h3 className="text-xl md:text-2xl font-display font-semibold text-brand-text">Honours &amp; Fellowships</h3>
              </div>

              <div className="space-y-4">
                {[
                  { title: 'FIIKM', desc: 'Fellow of the Institute of Information and Knowledge Management' },
                  { title: 'CLN', desc: 'Chartered Librarian of Nigeria' },
                  { title: 'NLA Member', desc: 'Active member of the Nigerian Library Association' }
                ].map((item, idx) => (
                  <div key={idx} className="bg-surface-subtle p-4 rounded-xl border border-stone-200 flex items-start space-x-3">
                    <CheckCircle2 className="w-5 h-5 text-brand-primary shrink-0 mt-0.5" />
                    <div>
                      <span className="font-bold text-brand-text block text-sm">{item.title}</span>
                      <span className="text-xs text-stone-600">{item.desc}</span>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-8 pt-6 border-t border-stone-200">
                <h4 className="font-bold text-brand-text text-sm mb-1.5">Personal Note</h4>
                <p className="text-xs text-stone-600 leading-relaxed">
                  Dr. Aloysius is happily married and blessed with five children.
                </p>
              </div>
            </CardContent>
          </Card>

        </div>

        {/* Publications & Academic Contributions */}
        <div className="bg-white rounded-2xl border border-stone-200 p-8 md:p-12 mb-12">
          <div className="flex items-center space-x-3 mb-8 pb-6 border-b border-stone-200">
            <div className="bg-brand-primary-tint text-brand-primary p-2.5 rounded-lg">
              <BookOpen className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-2xl font-display font-semibold text-brand-text">Scholarly Research &amp; Publications</h3>
              <p className="text-stone-500 text-sm mt-0.5">Authored and co-authored over 50 peer-reviewed papers with high citation metrics on Google Scholar and Scopus.</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            <div className="bg-surface-subtle p-6 rounded-xl border border-stone-200">
              <p className="text-xs font-semibold uppercase tracking-wider text-brand-primary mb-2">Book Publication</p>
              <h4 className="text-lg font-bold text-brand-text mb-2">Library Resources and Patronage by Physically Challenged</h4>
              <p className="text-xs text-stone-500 font-medium mb-3">Published by LAP LAMBERT Academic Publishing, Germany</p>
              <p className="text-sm text-stone-600 leading-relaxed">A comprehensive academic text examining accessibility, inclusion, and library patronage dynamics for physically challenged patrons.</p>
            </div>

            <div className="bg-surface-subtle p-6 rounded-xl border border-stone-200">
              <p className="text-xs font-semibold uppercase tracking-wider text-brand-primary mb-2">TETFund Book Publication</p>
              <h4 className="text-lg font-bold text-brand-text mb-2">Assistive Technologies and Inclusive Library Services for the Physically Impaired Students</h4>
              <p className="text-xs text-stone-500 font-medium mb-3">Published by TETFund</p>
              <p className="text-sm text-stone-600 leading-relaxed">An impactful publication sponsored by TETFund detailing modern assistive technologies and inclusive service frameworks in tertiary institution libraries.</p>
            </div>
          </div>

          <div className="bg-brand-primary-tint p-6 rounded-xl border border-brand-primary/20 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div>
              <h4 className="font-bold text-brand-text mb-1">Editorial &amp; Peer Review Roles</h4>
              <p className="text-sm text-stone-700">
                Served as Editor-in-Chief of the Federal Polytechnic, Ukana Journal (currently serving as Editorial Secretary) and as a Peer Reviewer for the International Journal of Research and Scientific Innovation (IJRSI).
              </p>
            </div>
            <Link to="/publications" className="shrink-0">
              <Button className="bg-brand-primary hover:bg-brand-primary-dark text-white rounded-lg px-5 py-2.5 font-semibold">
                View DRID Publications
              </Button>
            </Link>
          </div>
        </div>

        {/* Contact Banner */}
        <div className="bg-surface-ink rounded-2xl p-8 md:p-12 text-white flex flex-col md:flex-row items-start md:items-center justify-between gap-8 border border-stone-800">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-brand-secondary mb-2">Direct Contact</p>
            <h3 className="text-2xl md:text-3xl font-display font-semibold text-white mb-2">Get in Touch with the Directorate</h3>
            <p className="text-stone-300 text-sm md:text-base max-w-xl">
              For research collaborations, innovation grants, journal inquiries, and academic partnerships.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto shrink-0">
            <a href="mailto:daniel.aloysius@fedpolyukana.edu.ng">
              <Button className="w-full sm:w-auto bg-brand-primary hover:bg-brand-primary-dark text-white font-semibold px-6 h-11 rounded-lg">
                Official Email
              </Button>
            </a>
            <Link to="/contact">
              <Button variant="outline" className="w-full sm:w-auto bg-transparent border-white/25 text-white hover:bg-white/10 hover:text-white font-semibold px-6 h-11 rounded-lg">
                Contact Office
              </Button>
            </Link>
          </div>
        </div>

      </div>
    </div>
  );
}
