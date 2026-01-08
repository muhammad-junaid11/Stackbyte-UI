import React from 'react';
import { Send, CheckCircle2 } from 'lucide-react';

const ContactSection = () => {
  return (
    <section className="bg-[#0b0f14] text-white py-24 px-6 flex flex-col items-center">
      
      <div className="max-w-3xl text-center mb-18">
        <h2 className="text-9xl md:text-8xl font-black mb-12 leading-tight">
          Let's build <br />
          <span className="bg-linear-to-r from-cyan-400 via-blue-400 to-purple-500 bg-clip-text text-transparent drop-shadow-[0_0_30px_rgba(34,211,238,0.3)]">
            something amazing<br/> together.
          </span>
        </h2>
        <p className="text-zinc-400 text-lg md:text-2xl font-medium">
          Ready to transform your digital presence? I'm currently <br className="hidden md:block" />
          available for new projects and collaborations.
        </p>
      </div>


      <div className="flex flex-wrap justify-center gap-4 mb-12">
        <div className="flex items-center gap-2 px-5 py-2.5 bg-green-500/10 border border-green-500/20 rounded-full text-base font-bold tracking-wide text-green-400 shadow-[0_0_15px_rgba(34,197,94,0.1)]">
          <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
          Available for freelance work
        </div>
        <div className="flex items-center gap-2 px-5 py-2.5 bg-cyan-500/10 border border-cyan-500/20 rounded-full text-base font-bold tracking-wide text-cyan-400 shadow-[0_0_15px_rgba(6,182,212,0.1)]">
          <div className="w-2 h-2 bg-cyan-500 rounded-full animate-pulse"></div>
          Response time: &lt; 24 hours
        </div>
      </div>

      <div className="w-full max-w-3xl bg-[#131c26]/60 border border-white/5 rounded-[2.5rem] p-8 md:px-15 md:py-18 backdrop-blur-xl">
        <form className="space-y-5">
          
          <div className="grid grid-cols-1 md:grid-cols-1 gap-8">
            <div className="flex flex-col gap-3.5">
              <label className="text-sm font-bold text-zinc-400 ml-1">Name</label>
              <input 
                type="text" 
                placeholder="Muhammad Junaid"
                className="w-full bg-black/20 border border-white/5 rounded-2xl py-4 px-6 focus:outline-none focus:border-cyan-500/50 focus:ring-1 focus:ring-cyan-500/50 transition-all text-white placeholder:text-zinc-700"
              />
            </div>
            <div className="flex flex-col gap-3.5">
              <label className="text-sm font-bold text-zinc-400 ml-1">Email</label>
              <input 
                type="email" 
                placeholder="junaid@yahoo.com"
                className="w-full bg-black/20 border border-white/5 rounded-2xl py-4 px-6 focus:outline-none focus:border-cyan-500/50 focus:ring-1 focus:ring-cyan-500/50 transition-all text-white placeholder:text-zinc-700"
              />
            </div>
          </div>

          <div className="flex flex-col gap-3.5">
            <label className="text-sm font-bold text-zinc-400 ml-1">Message</label>
            <textarea 
              rows="5"
              placeholder="Tell me about your project..."
              className="w-full bg-black/20 border border-white/5 rounded-2xl py-4 px-6 focus:outline-none focus:border-cyan-500/50 focus:ring-1 focus:ring-cyan-500/50 transition-all text-white placeholder:text-zinc-700 resize-none"
            ></textarea>
          </div>

          <div className="flex items-center gap-3 ml-1">
            <input 
              type="checkbox" 
              className="w-4 h-4 rounded border-white/10 bg-black/40 text-cyan-500 focus:ring-cyan-500/50 transition-all"
            />
            <p className="text-sm text-zinc-500">
              I agree to the <span className="text-cyan-400 underline cursor-pointer">Privacy Policy</span> and consent to the processing of my data.
            </p>
          </div>

        {/* // */}

          <button 
            type="submit" 
            className="w-full bg-cyan-400 hover:bg-cyan-300 text-black font-black py-5 rounded-2xl transition-all flex items-center justify-center gap-3 group shadow-[0_0_30px_rgba(34,211,238,0.2)]"
          >
            Send Message 
            <Send size={18} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
          </button>

        </form>
      </div>
    </section>
  );
};

export default ContactSection;