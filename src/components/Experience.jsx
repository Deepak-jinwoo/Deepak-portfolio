import React from 'react';

const Experience = () => {
  return (
    <section className="py-32 bg-surface-container-low" id="experience">
      <div className="max-w-7xl mx-auto px-8">
        <div className="flex flex-col md:flex-row gap-12">
          <div className="md:w-1/3">
            <h2 className="text-4xl font-bold sticky top-32">Work <span className="text-primary">Journey</span></h2>
            <p className="text-on-surface-variant mt-4">Professional milestones and industrial exposure.</p>
          </div>
          <div className="md:w-2/3 space-y-12 relative border-l border-outline-variant/20 pl-8 ml-4 md:ml-0">
            <div className="relative">
              <div className="absolute -left-10 top-0 w-4 h-4 rounded-full bg-primary ring-4 ring-primary/20"></div>
              <div className="space-y-4">
                <div className="flex flex-wrap justify-between items-center gap-4">
                  <h3 className="text-2xl font-bold">Web Development Intern</h3>
                  <span className="px-4 py-1 bg-primary/10 text-primary text-xs font-mono rounded-full border border-primary/20">Jun 2025 – Aug 2025</span>
                </div>
                <p className="text-secondary font-medium">VRMK Creators Pvt. Ltd.</p>
                <ul className="space-y-3 text-on-surface-variant">
                  <li className="flex items-start gap-3">
                    <span className="material-symbols-outlined text-primary text-sm mt-1">check_circle</span>
                    <span>Architected and built highly responsive login systems using modern CSS techniques.</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="material-symbols-outlined text-primary text-sm mt-1">check_circle</span>
                    <span>Engineered secure authentication workflows and backend integration.</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="material-symbols-outlined text-primary text-sm mt-1">check_circle</span>
                    <span>Facilitated seamless communication between frontend React components and Node.js microservices.</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="material-symbols-outlined text-primary text-sm mt-1">check_circle</span>
                    <span>Spearheaded debugging and rigorous testing protocols to ensure 99% production stability.</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
