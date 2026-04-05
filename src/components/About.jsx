import React from 'react';
import profileImage from '../assets/Deepak.jpeg';

const About = () => {
  return (
    <section className="py-32 bg-surface-container-low relative" id="about">
      <div className="max-w-7xl mx-auto px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
          <div className="lg:col-span-5">
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-8">Architecting <span className="text-primary italic">The Future</span></h2>
            
            <div className="flex flex-col sm:flex-row gap-8 mb-8 items-center sm:items-start">
              <div className="w-48 h-48 shrink-0 rounded-2xl overflow-hidden border border-outline-variant/20 shadow-[0_0_30px_rgba(83,221,252,0.15)] glow-img hover:scale-105 transition-transform duration-500">
                <img src={profileImage} alt="Deepak M S" className="w-full h-full object-cover" />
              </div>
              <div className="space-y-6 text-on-surface-variant leading-relaxed">
                <p>I am currently an Information Technology student at <span className="text-on-surface font-semibold">KCG College of Technology</span> (2023–2027). With a current <span className="text-secondary font-bold">CGPA of 7.3</span>, I balance academic rigor with hands-on technical exploration.</p>
                <p>My interests lie at the intersection of Full Stack Web Development and Software Engineering. I thrive on the challenge of taking a complex problem and distilling it into a clean, efficient, and user-centric digital solution.</p>
              </div>
            </div>
            
            <div className="space-y-6 text-on-surface-variant leading-relaxed">
              <p>My career goal is to become a high-impact Software Engineer where I can leverage my technical skills in modern frameworks and blockchain technologies to build products that matter.</p>
            </div>
          </div>
          <div className="lg:col-span-7 flex flex-col gap-6">
            <h3 className="text-2xl font-bold mb-2">Academic Profile</h3>
            
            <div className="bg-surface-container p-6 rounded-xl border border-outline-variant/10 hover:border-primary/30 transition-all group">
              <div className="flex items-start gap-4">
                <span className="material-symbols-outlined text-primary mt-1">school</span>
                <div>
                  <h4 className="text-lg font-bold">B.Tech in Information Technology</h4>
                  <p className="text-primary text-sm font-mono mt-1">KCG College of Technology (2023 – 2027)</p>
                  <p className="text-on-surface-variant text-sm mt-3">CGPA : <span className="text-on-surface font-bold">7.3</span></p>
                </div>
              </div>
            </div>

            <div className="bg-surface-container p-6 rounded-xl border border-outline-variant/10 hover:border-secondary/30 transition-all group">
              <div className="flex items-start gap-4">
                <span className="material-symbols-outlined text-secondary mt-1">menu_book</span>
                <div>
                  <h4 className="text-lg font-bold">HSC</h4>
                  <p className="text-secondary text-sm font-mono mt-1">Sri Sankara Vidyashramam Matriculation Higher Secondary School (2022 – 2023)</p>
                  <p className="text-on-surface-variant text-sm mt-3">Percentage: <span className="text-on-surface font-bold">62.8%</span></p>
                </div>
              </div>
            </div>

            <div className="bg-surface-container p-6 rounded-xl border border-outline-variant/10 hover:border-tertiary/30 transition-all group">
              <div className="flex items-start gap-4">
                <span className="material-symbols-outlined text-tertiary mt-1">menu_book</span>
                <div>
                  <h4 className="text-lg font-bold">SSLC</h4>
                  <p className="text-tertiary text-sm font-mono mt-1">Sri Sankara Vidyashramam Matriculation Higher Secondary School (2020 – 2021)</p>
                  <p className="text-on-surface-variant text-sm mt-3">Result: <span className="text-on-surface font-bold">All Pass</span></p>
                </div>
              </div>
            </div>
            
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
