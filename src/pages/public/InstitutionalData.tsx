import React from 'react';
import { motion } from 'motion/react';
import { Building2, Users, Banknote, BookOpen, Layers } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export default function InstitutionalData() {
  const budgetaryAllocation = [
    { label: 'Personnel Costs', value: '₦438,566,232.96', desc: 'Staff compensation, pensions, and statutory personnel emoluments.' },
    { label: 'Overhead Costs', value: '₦249,676,465.00', desc: 'Campus operations, utility infrastructure, and maintenance.' },
    { label: 'Capital Expenditure', value: '₦547,745,538.00', desc: 'Facility expansion, instructional equipment, and physical works.' },
  ];

  const tetfundAllocations = [
    { label: 'Physical Infrastructure / Program Upgrade', value: '₦850,000,000.00' },
    { label: 'Zonal Intervention', value: '₦200,000,000.00' },
    { label: 'TETFund Scholarship For Academic Staff', value: '₦150,000,000.00' },
    { label: 'TETFund Project Maintenance', value: '₦150,000,000.00' },
    { label: 'Library Development', value: '₦130,000,000.00' },
    { label: 'ICT Support & Digital Infrastructure', value: '₦120,000,000.00' },
    { label: 'Institution-Based Skills Development', value: '₦100,000,000.00' },
    { label: 'Career Service Center', value: '₦80,000,000.00' },
    { label: 'Equipment Fabrication', value: '₦64,355,731.71' },
    { label: 'Institution-Based Research (IBR)', value: '₦60,000,000.00' },
    { label: 'Conference Attendance Intervention', value: '₦60,000,000.00' },
    { label: 'Academic Research Journal', value: '₦15,000,000.00' },
    { label: 'Academic Manuscript Into Books (AMB)', value: '₦15,000,000.00' },
  ];

  return (
    <div className="pt-28 lg:pt-36 pb-24 bg-white">
      {/* Header */}
      <section className="py-16 md:py-20 bg-slate-50/70 border-b border-gray-100 text-center">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="text-brand-primary font-bold uppercase tracking-[0.3em] text-xs mb-3">Institutional Transparency</div>
            <h1 className="text-4xl md:text-6xl font-display font-black text-slate-900 mb-4">
              Key Institutional <span className="text-brand-primary italic">Data</span>
            </h1>
            <p className="text-base md:text-lg text-slate-600 max-w-3xl mx-auto leading-relaxed">
              Official budgetary statistics, TETFund developmental interventions, and institutional demographics for Federal Polytechnic, Ukana.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Main Metrics Overview */}
      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          <Card className="rounded-[2rem] border-gray-100 shadow-sm">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-bold uppercase tracking-wider text-slate-500">Student Population</CardTitle>
              <Users className="h-5 w-5 text-brand-primary" />
            </CardHeader>
            <CardContent>
              <div className="text-4xl font-display font-black text-slate-900">5,000+</div>
              <p className="text-xs text-slate-500 mt-2">Active National Diploma candidates across all departments.</p>
            </CardContent>
          </Card>

          <Card className="rounded-[2rem] border-gray-100 shadow-sm">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-bold uppercase tracking-wider text-slate-500">Annual Budget (2024)</CardTitle>
              <Banknote className="h-5 w-5 text-brand-secondary" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl lg:text-4xl font-display font-black text-slate-900">₦1.23B+</div>
              <p className="text-xs text-slate-500 mt-2">Combined Personnel, Overhead, and Capital Allocations.</p>
            </CardContent>
          </Card>

          <Card className="rounded-[2rem] border-gray-100 shadow-sm">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-bold uppercase tracking-wider text-slate-500">TETFund Interventions</CardTitle>
              <Building2 className="h-5 w-5 text-brand-primary" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl lg:text-4xl font-display font-black text-slate-900">13 Lines</div>
              <p className="text-xs text-slate-500 mt-2">Targeted academic, research, and infrastructure projects.</p>
            </CardContent>
          </Card>
        </div>

        {/* Annual Budgetary Allocation (2024) */}
        <div className="mb-20">
          <div className="flex items-center space-x-3 mb-6">
            <div className="bg-brand-primary/10 p-2 rounded-xl text-brand-primary">
              <Banknote className="h-6 w-6" />
            </div>
            <div>
              <h2 className="text-2xl md:text-3xl font-display font-bold text-slate-900">
                Annual Budgetary Allocation (2024)
              </h2>
              <p className="text-slate-500 text-sm">Federal statutory financial breakdown for the 2024 operational cycle.</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {budgetaryAllocation.map((item) => (
              <div key={item.label} className="p-8 bg-slate-50 rounded-3xl border border-gray-100">
                <span className="text-xs font-bold uppercase tracking-widest text-brand-primary block mb-2">{item.label}</span>
                <span className="text-2xl lg:text-3xl font-bold font-display text-slate-900 block mb-3">{item.value}</span>
                <p className="text-slate-600 text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* TETFund Allocations */}
        <div className="mb-20">
          <div className="flex items-center space-x-3 mb-6">
            <div className="bg-brand-primary/10 p-2 rounded-xl text-brand-primary">
              <Layers className="h-6 w-6" />
            </div>
            <div>
              <h2 className="text-2xl md:text-3xl font-display font-bold text-slate-900">
                TETFund Allocation (Current Year)
              </h2>
              <p className="text-slate-500 text-sm">Tertiary Education Trust Fund special and regular intervention funding.</p>
            </div>
          </div>

          <div className="bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden">
            <div className="divide-y divide-gray-100">
              {tetfundAllocations.map((item, i) => (
                <div key={item.label} className="p-5 md:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-2 hover:bg-slate-50/50 transition-colors">
                  <div className="flex items-center space-x-4">
                    <span className="w-8 h-8 rounded-lg bg-gray-100 text-slate-600 font-bold text-xs flex items-center justify-center shrink-0">
                      {i + 1}
                    </span>
                    <span className="text-slate-900 font-medium text-base">{item.label}</span>
                  </div>
                  <span className="text-brand-primary font-mono font-bold text-base md:text-lg sm:text-right pl-12 sm:pl-0">
                    {item.value}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Additional Disclosures */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="p-8 bg-slate-50 rounded-3xl border border-gray-100">
            <h3 className="text-xl font-bold text-slate-900 mb-3">Research Grant Revenue (Previous Year)</h3>
            <ul className="space-y-2 text-slate-600 text-sm">
              <li className="flex justify-between border-b border-gray-200 py-2">
                <span>Domestic Sources</span>
                <span className="font-bold">NIL</span>
              </li>
              <li className="flex justify-between py-2">
                <span>International Sources</span>
                <span className="font-bold">NIL</span>
              </li>
            </ul>
          </div>

          <div className="p-8 bg-slate-50 rounded-3xl border border-gray-100">
            <h3 className="text-xl font-bold text-slate-900 mb-3">Endowment &amp; Philanthropic Fund</h3>
            <div className="flex justify-between items-center py-4 text-slate-600 text-sm">
              <span>Previous Year Endowment Balance</span>
              <span className="font-bold text-slate-900">NIL</span>
            </div>
            <p className="text-xs text-slate-500 mt-2">
              For information on partnering with Federal Polytechnic, Ukana Endowment Fund or sponsored chair initiatives, contact the Directorate of Advancement.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
