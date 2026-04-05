import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-slate-950 w-full py-12 border-t border-slate-800/20">
      <div className="flex flex-col md:flex-row justify-between items-center px-8 max-w-7xl mx-auto gap-6">
        <div className="text-lg font-space-grotesk font-bold text-sky-400">DEEPAK MS</div>
        <div className="text-slate-500 font-inter text-sm antialiased">© 2024 Deepak M S. Built with Kinetic Precision.</div>
        <div className="flex gap-6">
          <a className="text-slate-500 hover:text-violet-400 transition-colors duration-300 translate-x-1 hover:translate-x-2" href="#">GitHub</a>
          <a className="text-slate-500 hover:text-violet-400 transition-colors duration-300 translate-x-1 hover:translate-x-2" href="#">LinkedIn</a>
          <a className="text-slate-500 hover:text-violet-400 transition-colors duration-300 translate-x-1 hover:translate-x-2" href="#">Twitter</a>
          <a className="text-slate-500 hover:text-violet-400 transition-colors duration-300 translate-x-1 hover:translate-x-2" href="#">Email</a>
        </div>
      </div>
      
      {/* FAB Mobile */}
      <button className="fixed bottom-8 right-8 w-16 h-16 bg-primary text-on-primary rounded-full shadow-2xl flex items-center justify-center hover:scale-110 active:scale-95 transition-all z-40 md:hidden">
        <span className="material-symbols-outlined">chat_bubble</span>
      </button>
    </footer>
  );
};

export default Footer;
