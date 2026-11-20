import React from 'react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { Building2, Microscope, Briefcase, Cpu, ArrowRight, Compass, Radio } from 'lucide-react';

const schools = [
  {
    name: "School of Applied Science",
    slug: "applied-sciences",
    icon: <Microscope className="h-10 w-10" />,
    description: "Fostering scientific inquiry and technical expertise in biological, physical, and computational sciences.",
    departments: ["Computer Science", "Statistics", "Science Laboratory Technology", "Agricultural Technology"]
  },
  {
    name: "School of Engineering Technology",
    slug: "engineering",
    icon: <Cpu className="h-10 w-10" />,
    description: "Developing future engineers with hands-on technical skills and innovation mindset.",
    departments: ["Electrical/Electronic Engineering", "Computer Engineering", "Civil Engineering", "Mechanical Engineering"]
  },
  {
    name: "School of Business Administration",
    slug: "business",
    icon: <Briefcase className="h-10 w-10" />,
    description: "Preparing leaders for the global market through rigourous business and administrative education.",
    departments: ["Accountancy", "Business Administration", "Public Administration", "Office Technology"]
  },
  {
    name: "School of Environmental Studies",
    slug: "environmental",
    icon: <Compass className="h-10 w-10" />,
    description: "Shaping the future of the built environment through sustainable planning and technical design.",
    departments: ["Building Technology", "Estate Management", "Surveying", "Architectural Technology"]
  },
  {
    name: "School of Communication Arts",
    slug: "communication",
    icon: <Radio className="h-10 w-10" />,
    description: "Mastering the art and science of information dissemination and media technologies.",
    departments: ["Mass Communication", "Library & Information Science"]
  }
];

export default function Schools() {
  return (
    <div className="pt-40 lg:pt-48 pb-24">
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <h1 className="text-5xl md:text-7xl font-display font-bold text-brand-text mb-6">Schools & <span className="text-brand-primary italic">Departments</span></h1>
            <p className="text-brand-text/60 max-w-2xl mx-auto text-lg">
              Explore our diverse academic schools and the specialized departments that drive technical innovation.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-16">
          {schools.map((school, index) => (
            <motion.div
              key={school.name}
              initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-white rounded-[3rem] p-12 shadow-sm border border-gray-100 flex flex-col lg:flex-row gap-12 items-center"
            >
              <div className="bg-brand-primary/10 p-12 rounded-[2.5rem] text-brand-primary shrink-0">
                {school.icon}
              </div>
              <div className="flex-grow">
                <h2 className="text-3xl font-display font-bold text-brand-text mb-4">{school.name}</h2>
                <p className="text-brand-text/60 mb-8 max-w-xl">{school.description}</p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {school.departments.map(dept => (
                    <div key={dept} className="flex items-center space-x-2 text-brand-text/80 font-medium">
                      <div className="h-1.5 w-1.5 bg-brand-primary rounded-full" />
                      <span>{dept}</span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
}
