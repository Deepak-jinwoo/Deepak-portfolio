import React from 'react';

const ResumeSection = () => {
  return (
    <section className="py-32 bg-surface" id="resume">
      <div className="max-w-6xl mx-auto px-4 md:px-8">
        
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-glow transition-all">Resume</h2>
        </div>
        
        <div className="glass-panel rounded-[2rem] border border-outline-variant/20 shadow-[0_0_50px_rgba(83,221,252,0.05)] overflow-hidden flex flex-col items-center justify-center hover:border-primary/30 transition-all duration-500 p-2 md:p-6 mx-auto bg-surface-container-high/50">
          
          <div className="w-full h-[600px] md:h-[850px] rounded-2xl overflow-hidden relative shadow-inner border border-outline-variant/10 bg-zinc-900 flex items-center justify-center">
            
            <iframe 
              src="/DeepakResume.pdf" 
              className="absolute inset-0 w-full h-full border-0 bg-zinc-900"
              title="Deepak MS Resume Embedded Viewer"
            />
            
          </div>
          
        </div>
        
      </div>
    </section>
  );
};

export default ResumeSection;
