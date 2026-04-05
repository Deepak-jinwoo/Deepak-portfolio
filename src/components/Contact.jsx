import React, { useState } from 'react';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });

  const [status, setStatus] = useState(''); // 'idle', 'loading', 'success', 'error'
  const [errorMessage, setErrorMessage] = useState('');

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // 1. Form Validation requirements
    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      setStatus('error');
      setErrorMessage('Please fill out all fields.');
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      setStatus('error');
      setErrorMessage('Please enter a valid email address.');
      return;
    }

    setStatus('loading');
    setErrorMessage('');

    try {
      // 2. Reliable Email Service Integration (Web3Forms)
      // Note: Replace the access_key string below with the code sent to msdeepak311@gmail.com
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: "257f10ba-c203-443c-b3a2-314d3ea99433", // <-- PUT YOUR KEY HERE
          name: formData.name,
          email: formData.email,
          message: formData.message,
        }),
      });

      const result = await response.json();
      if (result.success) {
        setStatus('success'); // 3. Shows success message
        setFormData({ name: '', email: '', message: '' });

        // Auto remove success message after 5 seconds
        setTimeout(() => setStatus('idle'), 5000);
      } else {
        setStatus('error'); // 4. Shows error message
        setErrorMessage(result.message || 'Something went wrong. Please try again.');
      }
    } catch (error) {
      setStatus('error');
      setErrorMessage('Failed to send message. Please check your connection.');
    }
  };

  return (
    <section className="py-32 bg-surface-container-low" id="contact">
      <div className="max-w-7xl mx-auto px-8">
        <div className="glass-panel rounded-[2.5rem] p-8 md:p-16 border border-outline-variant/10 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 blur-[100px] pointer-events-none"></div>
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-secondary/10 blur-[100px] pointer-events-none"></div>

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
            </div>

            <form className="space-y-6" onSubmit={handleSubmit} noValidate>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs font-mono uppercase tracking-widest text-on-surface-variant mb-2">Name</label>
                  <input
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    className={`w-full bg-surface-container-high border ${status === 'error' && !formData.name ? 'border-red-500' : 'border-outline-variant/20'} rounded-xl px-4 py-3 focus:ring-2 focus:ring-primary focus:border-transparent transition-all outline-none`}
                    placeholder="Your Name"
                    type="text"
                  />
                </div>
                <div>
                  <label className="block text-xs font-mono uppercase tracking-widest text-on-surface-variant mb-2">Email</label>
                  <input
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className={`w-full bg-surface-container-high border ${status === 'error' && (!formData.email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) ? 'border-red-500' : 'border-outline-variant/20'} rounded-xl px-4 py-3 focus:ring-2 focus:ring-primary focus:border-transparent transition-all outline-none`}
                    placeholder="your@email.com"
                    type="email"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-mono uppercase tracking-widest text-on-surface-variant mb-2">Message</label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  className={`w-full bg-surface-container-high border ${status === 'error' && !formData.message ? 'border-red-500' : 'border-outline-variant/20'} rounded-xl px-4 py-3 focus:ring-2 focus:ring-primary focus:border-transparent transition-all outline-none resize-none`}
                  placeholder="Your Project Ideas..."
                  rows="4"
                ></textarea>
              </div>

              {/* Status Notifications */}
              {status === 'success' && (
                <div className="p-4 bg-tertiary/10 border border-tertiary/30 rounded-xl text-tertiary font-bold flex items-center gap-2 animate-pulse">
                  <span className="material-symbols-outlined">check_circle</span>
                  Your message has been sent successfully!
                </div>
              )}

              {status === 'error' && (
                <div className="p-4 bg-red-500/10 border border-red-500/30 rounded-xl text-red-400 font-bold flex items-center gap-2">
                  <span className="material-symbols-outlined">error</span>
                  {errorMessage}
                </div>
              )}

              <button
                type="submit"
                disabled={status === 'loading'}
                className="w-full bg-primary text-on-primary font-bold py-4 rounded-xl hover:bg-primary-dim transition-all shadow-lg hover:-translate-y-1 disabled:opacity-50 disabled:hover:translate-y-0 flex justify-center items-center gap-2"
              >
                {status === 'loading' ? (
                  <span className="material-symbols-outlined animate-spin">progress_activity</span>
                ) : (
                  'SEND MESSAGE'
                )}
              </button>
            </form>

          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
