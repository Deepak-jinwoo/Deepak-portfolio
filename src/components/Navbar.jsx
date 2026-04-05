import React from 'react';

const Navbar = () => {
  return (
    <header className="fixed top-0 w-full z-50 bg-slate-950/60 backdrop-blur-xl shadow-2xl shadow-black/40">
      <div className="flex justify-between items-center px-8 py-4 max-w-7xl mx-auto">
        <div className="text-xl font-bold tracking-tighter text-sky-400 font-headline uppercase">DEEPAK MS</div>
        <nav className="hidden md:flex items-center gap-8 font-headline tracking-tight">
          <a className="text-sky-400 relative after:content-[''] after:-bottom-1 after:absolute after:left-1/2 after:-translate-x-1/2 after:w-1 after:h-1 after:bg-sky-400 after:rounded-full" href="#home">Home</a>
          <a className="text-slate-400 hover:text-slate-200 transition-colors hover:text-sky-300" href="#about">About</a>
          <a className="text-slate-400 hover:text-slate-200 transition-colors hover:text-sky-300" href="#skills">Skills</a>
          <a className="text-slate-400 hover:text-slate-200 transition-colors hover:text-sky-300" href="#experience">Experience</a>
          <a className="text-slate-400 hover:text-slate-200 transition-colors hover:text-sky-300" href="#projects">Projects</a>
          <a className="text-slate-400 hover:text-slate-200 transition-colors hover:text-sky-300" href="#contact">Contact</a>
        </nav>
        <div className="flex items-center justify-end w-32">
          {/* Reserved empty space to preserve center-alignment of navigation links */}
        </div>
      </div>
    </header>
  );
};

export default Navbar;
