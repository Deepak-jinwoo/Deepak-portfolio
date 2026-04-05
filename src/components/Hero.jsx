import React from 'react';

const Hero = () => {
  return (
    <section className="min-h-screen flex items-center justify-center pt-20 px-8 relative overflow-hidden" id="home">
      <div className="absolute inset-0 z-0 bg-[radial-gradient(circle_at_50%_50%,rgba(83,221,252,0.1),transparent_70%)]"></div>
      <div className="max-w-7xl w-full grid grid-cols-1 lg:grid-cols-2 gap-12 items-center relative z-10">
        <div className="space-y-8">
          <div className="inline-flex items-center justify-center gap-2 px-4 py-1.5 bg-surface-container-high rounded-full border border-outline-variant/20 whitespace-nowrap">
            <span className="w-2 h-2 shrink-0 rounded-full bg-tertiary"></span>
            <span className="text-xs font-mono text-tertiary tracking-widest uppercase">Available for Internships & Jobs</span>
          </div>
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tighter leading-none">
            Deepak <span className="text-primary text-glow">M S</span>
          </h1>
          <p className="text-2xl md:text-3xl text-on-surface-variant font-headline font-light">
            Full Stack Developer | IT Student
          </p>
          <p className="text-lg text-on-surface-variant max-w-lg leading-relaxed">
            Passionate about building web applications and solving real-world problems through kinetic precision and architectural design.
          </p>
          <div className="flex flex-wrap gap-4 pt-4">
            <a className="bg-primary text-on-primary px-8 py-4 rounded-xl font-bold hover:bg-primary-dim transition-all shadow-lg" href="#projects">View Projects</a>
            <a className="px-8 py-4 rounded-xl font-bold border border-outline-variant/30 hover:bg-surface-container-low transition-all" href="#contact">Contact Me</a>
          </div>
        </div>
        <div className="hidden lg:block">
          <div className="relative w-full aspect-square flex items-center justify-center pointer-events-none">
            <div className="absolute top-1/2 left-1/2 w-[300px] h-[300px] -mt-[150px] -ml-[150px] border border-primary/30 rounded-full animate-[spin_10s_linear_infinite] shadow-[0_0_50px_rgba(83,221,252,0.15)] flex items-center justify-center">
              <div className="w-[220px] h-[220px] border border-secondary/30 rounded-full animate-[spin_7s_linear_infinite_reverse] shadow-[0_0_40px_rgba(172,138,255,0.15)] flex items-center justify-center">
                <div className="w-[140px] h-[140px] border border-tertiary/30 hover:scale-110 transition-transform duration-700 rounded-full animate-[spin_5s_linear_infinite] shadow-[0_0_30px_rgba(105,246,184,0.15)] flex items-center justify-center">
                  <div className="w-24 h-24 rounded-full bg-gradient-to-tr from-primary via-secondary to-tertiary blur-2xl opacity-70 animate-pulse"></div>
                </div>
              </div>
            </div>
            <div className="absolute bottom-8 left-8">
              <div className="glass-panel p-6 rounded-2xl border border-white/10">
                <p className="text-4xl font-bold text-primary font-headline">2027</p>
                <p className="text-xs text-on-surface-variant uppercase tracking-widest">IT Grad Batch</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
