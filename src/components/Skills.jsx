import React from 'react';

const Skills = () => {
  return (
    <section className="py-32 px-8" id="skills">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Technical <span className="text-primary">Arsenal</span></h2>
          <p className="text-on-surface-variant">A curated selection of languages, frameworks, and tools I use to bring ideas to life.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {/* Programming */}
          <div className="bg-surface-container p-8 rounded-xl space-y-6">
            <div className="flex items-center gap-3">
              <span className="material-symbols-outlined text-primary">terminal</span>
              <h3 className="text-xl font-bold">Programming</h3>
            </div>
            <div className="flex flex-wrap gap-2">
              <span className="px-3 py-1 bg-surface-variant rounded-lg text-xs font-mono">C</span>
              <span className="px-3 py-1 bg-surface-variant rounded-lg text-xs font-mono">C++</span>
              <span className="px-3 py-1 bg-surface-variant rounded-lg text-xs font-mono">Java</span>
              <span className="px-3 py-1 bg-surface-variant rounded-lg text-xs font-mono">Python</span>
            </div>
          </div>
          {/* Web Dev */}
          <div className="bg-surface-container p-8 rounded-xl space-y-6">
            <div className="flex items-center gap-3">
              <span className="material-symbols-outlined text-secondary">code_blocks</span>
              <h3 className="text-xl font-bold">Web Development</h3>
            </div>
            <div className="flex flex-wrap gap-2">
              <span className="px-3 py-1 bg-surface-variant rounded-lg text-xs font-mono">HTML5</span>
              <span className="px-3 py-1 bg-surface-variant rounded-lg text-xs font-mono">CSS3</span>
              <span className="px-3 py-1 bg-surface-variant rounded-lg text-xs font-mono">JavaScript</span>
              <span className="px-3 py-1 bg-surface-variant rounded-lg text-xs font-mono">React</span>
              <span className="px-3 py-1 bg-surface-variant rounded-lg text-xs font-mono">Node.js</span>
            </div>
          </div>
          {/* Databases */}
          <div className="bg-surface-container p-8 rounded-xl space-y-6">
            <div className="flex items-center gap-3">
              <span className="material-symbols-outlined text-tertiary">database</span>
              <h3 className="text-xl font-bold">Databases</h3>
            </div>
            <div className="flex flex-wrap gap-2">
              <span className="px-3 py-1 bg-surface-variant rounded-lg text-xs font-mono">MySQL</span>
              <span className="px-3 py-1 bg-surface-variant rounded-lg text-xs font-mono">MongoDB</span>
              <span className="px-3 py-1 bg-surface-variant rounded-lg text-xs font-mono">PostgreSQL</span>
            </div>
          </div>
          {/* Specialized */}
          <div className="bg-surface-container p-8 rounded-xl lg:col-span-2 space-y-6">
            <div className="flex items-center gap-3">
              <span className="material-symbols-outlined text-primary">hub</span>
              <h3 className="text-xl font-bold">Advanced Technologies</h3>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="bg-surface-variant/50 p-4 rounded-lg">
                <p className="text-primary font-bold">Blockchain</p>
                <p className="text-xs text-on-surface-variant">Decentralized logic</p>
              </div>
              <div className="bg-surface-variant/50 p-4 rounded-lg">
                <p className="text-secondary font-bold">Web3</p>
                <p className="text-xs text-on-surface-variant">Next-gen web stack</p>
              </div>
              <div className="bg-surface-variant/50 p-4 rounded-lg">
                <p className="text-tertiary font-bold">DApps</p>
                <p className="text-xs text-on-surface-variant">Smart contracts</p>
              </div>
            </div>
          </div>
          {/* Tools */}
          <div className="bg-surface-container p-8 rounded-xl space-y-6">
            <div className="flex items-center gap-3">
              <span className="material-symbols-outlined text-on-surface">settings</span>
              <h3 className="text-xl font-bold">Tools</h3>
            </div>
            <div className="flex flex-wrap gap-2">
              <span className="px-3 py-1 bg-surface-variant rounded-lg text-xs font-mono">Git</span>
              <span className="px-3 py-1 bg-surface-variant rounded-lg text-xs font-mono">GitHub</span>
              <span className="px-3 py-1 bg-surface-variant rounded-lg text-xs font-mono">VS Code</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
