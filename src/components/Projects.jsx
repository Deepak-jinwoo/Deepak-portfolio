import React from 'react';

const Projects = () => {
  return (
    <section className="py-32 px-8" id="projects">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Featured <span className="text-primary">Projects</span></h2>
          <p className="text-on-surface-variant">A collection of software experiments and production-ready applications.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {/* Project 1 */}
          <div className="group">
            <div className="bg-surface-container rounded-2xl overflow-hidden border border-outline-variant/10 group-hover:border-primary/40 transition-all duration-500">
              <div className="relative h-64 overflow-hidden">
                <img 
                  alt="Code Generator Chatbot" 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" 
                  data-alt="Code generator interface showcasing multi-language support and AI suggestions" 
                  src="https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=2070&auto=format&fit=crop" 
                />
                <div className="absolute inset-0 bg-gradient-to-t from-surface-container to-transparent opacity-60"></div>
                <div className="absolute top-4 right-4 bg-surface-bright/80 backdrop-blur-md px-3 py-1 rounded-lg text-xs font-mono text-primary">AI | React | Node.js</div>
              </div>
              <div className="p-8">
                <h3 className="text-2xl font-bold mb-3">Code Generator Chatbot</h3>
                <p className="text-on-surface-variant mb-6 line-clamp-3">An AI-powered chatbot that generates code snippets based on user input. It supports multiple programming languages and helps developers quickly generate, debug, and understand code efficiently.</p>
                <div className="flex items-center gap-4">
                  <a className="flex items-center gap-2 text-primary font-bold hover:gap-3 transition-all" href="#">
                    VIEW GITHUB <span className="material-symbols-outlined">arrow_forward</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
          {/* Project 2 */}
          <div className="group">
            <div className="bg-surface-container rounded-2xl overflow-hidden border border-outline-variant/10 group-hover:border-secondary/40 transition-all duration-500">
              <div className="relative h-64 overflow-hidden">
                <img 
                  alt="Placement Tracker" 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" 
                  data-alt="Digital analytics dashboard showing student placement statistics with vibrant charts and modern data visualization cards" 
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuB9VYl4OipaP5n7KkghRLYrNAw5XX0fXpEWZKwZNd0vn0fp430c4mygRbbDJU_qqV4sOKqBKWnlrSda1LaPYarCTBEzslPmUmnXOEKCPYsyK_z003LRAoRPyXLDJdaFKyxBDuflAZQtUGU4HSYdtxN1N5UiP_E6r3PATQcH2UQPNcd0Gew8mUVy7l1-pG1NToGTNeRSwDo5M0-b1N20mvUz2qkohpL04RhLKa-bJyjqOFCtNGRP-Ff_298mXpD1BwhUGfkz4aqRbuo" 
                />
                <div className="absolute inset-0 bg-gradient-to-t from-surface-container to-transparent opacity-60"></div>
                <div className="absolute top-4 right-4 bg-surface-bright/80 backdrop-blur-md px-3 py-1 rounded-lg text-xs font-mono text-secondary">MERN Stack</div>
              </div>
              <div className="p-8">
                <h3 className="text-2xl font-bold mb-3">Placement Tracker</h3>
                <p className="text-on-surface-variant mb-6 line-clamp-3">A robust management system for tracking student recruitment processes, featuring real-time updates and analytics dashboards for administrators.</p>
                <div className="flex items-center gap-4">
                  <a className="flex items-center gap-2 text-secondary font-bold hover:gap-3 transition-all" href="#">
                    VIEW GITHUB <span className="material-symbols-outlined">arrow_forward</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Projects;
