import React from 'react';

const Contact = () => {
  return (
    <section className="py-32 bg-surface-container-low" id="contact">
      <div className="max-w-7xl mx-auto px-8">
        <div className="glass-panel rounded-[2.5rem] p-8 md:p-16 border border-outline-variant/10 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 blur-[100px]"></div>
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-secondary/10 blur-[100px]"></div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 relative z-10">
            <div>
              <h2 className="text-4xl md:text-5xl font-bold mb-6">Let's Connect</h2>
              <p className="text-on-surface-variant text-lg mb-10">Currently seeking internship opportunities and collaborations on open-source projects.</p>
              <div className="space-y-6">
                <div className="flex items-center gap-4 group">
                  <div className="w-12 h-12 shrink-0 rounded-xl bg-surface-container flex items-center justify-center border border-outline-variant/20 group-hover:bg-primary group-hover:text-on-primary transition-all">
                    <span className="material-symbols-outlined flex items-center justify-center">mail</span>
                  </div>
                  <div>
                    <p className="text-xs text-on-surface-variant uppercase tracking-widest">Email Me</p>
                    <p className="text-lg font-bold">msdeepak311@gmail.com</p>
                  </div>
                </div>
                <div className="flex items-center gap-4 group">
                  <div className="w-12 h-12 shrink-0 rounded-xl bg-surface-container flex items-center justify-center border border-outline-variant/20 group-hover:bg-secondary group-hover:text-on-secondary transition-all">
                    <span className="material-symbols-outlined flex items-center justify-center">call</span>
                  </div>
                  <div>
                    <p className="text-xs text-on-surface-variant uppercase tracking-widest">Call Me</p>
                    <p className="text-lg font-bold">7871102169</p>
                  </div>
                </div>
                <div className="flex items-center gap-4 group">
                  <div className="w-12 h-12 shrink-0 rounded-xl bg-surface-container flex items-center justify-center border border-outline-variant/20 group-hover:bg-tertiary group-hover:text-on-tertiary transition-all">
                    <span className="material-symbols-outlined flex items-center justify-center">location_on</span>
                  </div>
                  <div>
                    <p className="text-xs text-on-surface-variant uppercase tracking-widest">Location</p>
                    <p className="text-lg font-bold">Chennai, India</p>
                  </div>
                </div>
              </div>
              <div className="flex gap-4 mt-12">
                <a className="w-14 h-14 rounded-full border border-outline-variant/20 flex items-center justify-center hover:bg-primary hover:border-primary transition-all group" href="#">
                  <img 
                    alt="LinkedIn" 
                    className="w-6 h-6 group-hover:invert" 
                    data-alt="LinkedIn logo icon" 
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuD3WwYq2mEN5fihrhqQSlI1gOnoiKqYvemavjSlEL0OOctGUP_b6V2MvfZKQU77-oraQ1dRmbLIfuWVM_ztgeEnBO-U5vZpOq_nNGEQl3Bp1CB5g5ZxToDjECo3LmriwRKJzzX2SJwHbvvky0Ishw4iXatoMkNmUTXiCkjESCk9FPXDGnxSFFT-LYW7Netm6cARHHwg0kMUksKjxPQMSzPczbrlmTlXyC6CIOwOP1IE9-9lnq6MOGWTbrgKTxL_SLhqwp-l6Fzl6gE" 
                  />
                </a>
                <a className="w-14 h-14 rounded-full border border-outline-variant/20 flex items-center justify-center hover:bg-secondary hover:border-secondary transition-all group" href="#">
                  <img 
                    alt="GitHub" 
                    className="w-6 h-6 group-hover:invert" 
                    data-alt="GitHub logo icon" 
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuBTQVypy7aDnHFcXBodWDSwcdWCTRzf7fj81WAw4W_m0k1EMkQ9Gh98kLfceugMi8uc0SGgRZ6CURoXnm75XgjNXH3RU9BT3XucVtf-EzGv_vo2Ha-jIBmPDhUO34GI1u7JJFWtx4__BpvdyrdrCattX0J7247vJR3x511ekLAWLDyVT4jH_OiyKxbNxIMDPt82Ns2uw_gYhdQ5CoHcZGy5__iSnaJh59z3UQKecBs9wFSzmrjrhhj7nRB6V9DYqmqDDTLoDDTkxT4" 
                  />
                </a>
              </div>
            </div>
            <form className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs font-mono uppercase tracking-widest text-on-surface-variant mb-2">Name</label>
                  <input className="w-full bg-surface-container-high border-outline-variant/20 rounded-xl px-4 py-3 focus:ring-2 focus:ring-primary focus:border-transparent transition-all outline-none" placeholder="Your Name" type="text" />
                </div>
                <div>
                  <label className="block text-xs font-mono uppercase tracking-widest text-on-surface-variant mb-2">Email</label>
                  <input className="w-full bg-surface-container-high border-outline-variant/20 rounded-xl px-4 py-3 focus:ring-2 focus:ring-primary focus:border-transparent transition-all outline-none" placeholder="your@email.com" type="email" />
                </div>
              </div>
              <div>
                <label className="block text-xs font-mono uppercase tracking-widest text-on-surface-variant mb-2">Message</label>
                <textarea className="w-full bg-surface-container-high border-outline-variant/20 rounded-xl px-4 py-3 focus:ring-2 focus:ring-primary focus:border-transparent transition-all outline-none resize-none" placeholder="Your Project Ideas..." rows="4"></textarea>
              </div>
              <button className="w-full bg-primary text-on-primary font-bold py-4 rounded-xl hover:bg-primary-dim transition-all shadow-lg">SEND MESSAGE</button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
