import React from 'react';

const Certificates = () => {
  return (
    <section className="py-32 px-8 bg-surface-container-low" id="certificates">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Certifications & <span className="text-primary italic">Achievements</span></h2>
          <p className="text-on-surface-variant">Validated skills and competitive accomplishments.</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          
          {/* Certificate 1 */}
          <div className="group">
            <div className="bg-surface-container p-8 rounded-2xl border border-outline-variant/10 group-hover:border-primary/40 transition-all duration-500 h-full flex flex-col">
              <div className="mb-6 flex items-center justify-between">
                <div className="w-12 h-12 rounded-xl bg-surface-variant flex items-center justify-center border border-outline-variant/20 group-hover:bg-primary group-hover:text-on-primary transition-all">
                  <span className="material-symbols-outlined">workspace_premium</span>
                </div>
                <span className="text-xs font-mono text-on-surface-variant bg-surface-variant px-3 py-1 rounded-full border border-outline-variant/20">2025</span>
              </div>
              <h3 className="text-2xl font-bold mb-2">Web Development Internship</h3>
              <p className="text-primary text-sm font-mono tracking-wide mb-6">VRMK Creators Pvt. Ltd.</p>
              <p className="text-on-surface-variant mb-8 flex-grow">Completed an intensive internship focused on full-stack web development, showcasing production-ready environments.</p>
              <div className="mt-auto">
                <a className="flex items-center gap-2 text-primary font-bold hover:gap-3 transition-all text-sm" href="#">
                  VIEW CERTIFICATE <span className="material-symbols-outlined text-sm">arrow_forward</span>
                </a>
              </div>
            </div>
          </div>

          {/* Certificate 2 */}
          <div className="group">
            <div className="bg-surface-container p-8 rounded-2xl border border-outline-variant/10 group-hover:border-secondary/40 transition-all duration-500 h-full flex flex-col">
              <div className="mb-6 flex items-center justify-between">
                <div className="w-12 h-12 rounded-xl bg-surface-variant flex items-center justify-center border border-outline-variant/20 group-hover:bg-secondary group-hover:text-on-secondary transition-all">
                  <span className="material-symbols-outlined">emoji_events</span>
                </div>
                <span className="text-xs font-mono text-on-surface-variant bg-surface-variant px-3 py-1 rounded-full border border-outline-variant/20">2024</span>
              </div>
              <h3 className="text-2xl font-bold mb-2">National Level Hackathon</h3>
              <p className="text-secondary text-sm font-mono tracking-wide mb-6">Tech Innovation Symposium</p>
              <p className="text-on-surface-variant mb-8 flex-grow">Participated in building innovative tech solutions under strict time constraints, showcasing rapid prototyping.</p>
              <div className="mt-auto">
                <a className="flex items-center gap-2 text-secondary font-bold hover:gap-3 transition-all text-sm" href="#">
                  VIEW CERTIFICATE <span className="material-symbols-outlined text-sm">arrow_forward</span>
                </a>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Certificates;
