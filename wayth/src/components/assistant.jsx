import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, Send, Instagram, Twitter, Linkedin } from 'lucide-react';

const Assistant = () => {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();

    setSubmitted(true);

    // reset after 2 sec (optional)
    setTimeout(() => {
      setSubmitted(false);
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-black text-white pt-24 pb-12 px-6 relative overflow-hidden">
      
      {/* Background Glow */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute -top-[10%] -left-[10%] w-[40%] h-[40%] bg-emerald-500/10 blur-[120px] rounded-full" />
        <div className="absolute top-[20%] -right-[10%] w-[30%] h-[30%] bg-cyan-500/10 blur-[120px] rounded-full" />
      </div>

      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 relative z-10">
        
        {/* LEFT */}
        <motion.div 
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="space-y-8"
        >
          <div>
            <h1 className="text-5xl font-extrabold bg-gradient-to-r from-emerald-400 to-cyan-500 bg-clip-text text-transparent mb-4">
              Support & Inquiries
            </h1>
            <p className="text-gray-400 text-lg">
              Have questions about your fitness journey or diet plans? Our experts are here to help you.
            </p>
          </div>

          <div className="space-y-6">
            <div className="flex items-center gap-6 group">
              <div className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center group-hover:border-emerald-500 transition-all">
                <Mail className="text-emerald-400" />
              </div>
              <div>
                <p className="text-sm text-gray-500">Email</p>
                <p className="text-lg">hello@waytohealth.com</p>
              </div>
            </div>

            <div className="flex items-center gap-6 group">
              <div className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center group-hover:border-cyan-500 transition-all">
                <Phone className="text-cyan-400" />
              </div>
              <div>
                <p className="text-sm text-gray-500">Phone</p>
                <p className="text-lg">+91 512 000 111</p>
              </div>
            </div>
          </div>

          <div className="pt-8 flex gap-4">
            {[Instagram, Twitter, Linkedin].map((Icon, i) => (
              <a key={i} href="#" className="p-3 rounded-full bg-white/5 border border-white/10 hover:bg-emerald-500 hover:text-black transition-all">
                <Icon size={20} />
              </a>
            ))}
          </div>
        </motion.div>

        {/* RIGHT FORM */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          className="bg-white/5 backdrop-blur-xl border border-white/10 p-8 rounded-3xl shadow-2xl"
        >
          <form className="space-y-6" onSubmit={handleSubmit}>
            
            {/* Name */}
            <div className="space-y-2">
              <label className="text-sm text-gray-400">Full Name</label>
              <input
                type="text"
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-emerald-500"
                placeholder="Prankit Bajpai"
              />
            </div>
            
            {/* Dropdown (UPDATED COLOR) */}
            <div className="space-y-2">
              <label className="text-sm text-gray-400">Query Type</label>
              <select className="w-full bg-gray-900 border border-cyan-500/40 rounded-xl px-4 py-3 focus:outline-none focus:border-cyan-400 text-white">
                <option className="bg-black text-white">Health Analysis</option>
                <option className="bg-black text-white">Diet Consultation</option>
                <option className="bg-black text-white">Workout Issues</option>
              </select>
            </div>

            {/* Message */}
            <div className="space-y-2">
              <label className="text-sm text-gray-400">Message</label>
              <textarea
                rows="4"
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-emerald-500 resize-none"
                placeholder="Tell us more..."
              />
            </div>

            {/* BUTTON (UPDATED STATE) */}
            <button
              type="submit"
              className={`w-full py-4 rounded-xl font-bold text-lg transition-all flex items-center justify-center gap-2 ${
                submitted
                  ? "bg-green-500 text-black"
                  : "bg-gradient-to-r from-emerald-500 to-cyan-600 hover:shadow-[0_0_20px_rgba(16,185,129,0.4)]"
              }`}
            >
              {submitted ? "Submitted ✅" : (
                <>
                  <Send size={20} /> Submit Message
                </>
              )}
            </button>

          </form>
        </motion.div>

      </div>
    </div>
  );
};

export default Assistant;