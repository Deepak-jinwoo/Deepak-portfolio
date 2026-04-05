import React, { useEffect, useState } from 'react';

const skillsData = [
  { name: 'JavaScript', level: 90, color: 'bg-primary', shadow: 'rgba(83, 221, 252, 0.4)' },
  { name: 'HTML', level: 95, color: 'bg-secondary', shadow: 'rgba(172, 138, 255, 0.4)' },
  { name: 'CSS', level: 90, color: 'bg-tertiary', shadow: 'rgba(105, 246, 184, 0.4)' },
  { name: 'React', level: 85, color: 'bg-primary', shadow: 'rgba(83, 221, 252, 0.4)' },
  { name: 'Python', level: 80, color: 'bg-secondary', shadow: 'rgba(172, 138, 255, 0.4)' },
  { name: 'Git', level: 85, color: 'bg-tertiary', shadow: 'rgba(105, 246, 184, 0.4)' },
  { name: 'Stitch', level: 95, color: 'bg-primary', shadow: 'rgba(83, 221, 252, 0.4)' },
  { name: 'AI-assisted Development', level: 98, color: 'bg-secondary', shadow: 'rgba(172, 138, 255, 0.4)' }
];

const Skills = () => {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    // Triggers the bar animation exactly when component mounts to the screen
    setMounted(true);
  }, []);

  return (
    <section className="py-32 bg-gradient-to-b from-surface to-[#0a1024] relative overflow-hidden" id="skills">
      {/* Background Neon Orbs */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary/5 blur-[150px] pointer-events-none rounded-full"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-secondary/5 blur-[150px] pointer-events-none rounded-full"></div>

      <div className="max-w-4xl mx-auto px-8 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-4 text-glow transition-all">Skills & Tools</h2>
          <p className="text-on-surface-variant text-lg tracking-wide">A futuristic overview of my technical capabilities.</p>
        </div>
        
        <div className="glass-panel p-8 md:p-12 rounded-[2rem] border border-outline-variant/10 shadow-2xl space-y-8">
          {skillsData.map((skill, index) => (
            <div key={index} className="group">
              <div className="flex justify-between items-end mb-3">
                <span className="text-lg font-bold font-headline tracking-wide group-hover:text-white transition-colors">{skill.name}</span>
                <span className="text-sm font-mono text-on-surface-variant group-hover:text-white transition-colors">{skill.level}%</span>
              </div>
              <div className="w-full bg-background/50 h-3 rounded-full overflow-hidden border border-white/5 shadow-inner">
                <div 
                  className={`h-full ${skill.color} rounded-full transition-all ease-out duration-1000 origin-left`} 
                  style={{ 
                    width: mounted ? `${skill.level}%` : '0%',
                    boxShadow: mounted ? `0 0 15px ${skill.shadow}` : 'none'
                  }}
                ></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
