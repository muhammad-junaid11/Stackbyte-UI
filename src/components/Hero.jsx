import React from 'react';

const Hero = () => {
  return (
    <section className="relative min-h-screen bg-[#0b0f14] text-white flex items-center pt-30 pb-7 overflow-hidden">
      <div className="absolute right-[-5%] top-1/2 -translate-y-1/2 size-150 opacity-50 pointer-events-none">
        <div className="absolute inset-0 border border-cyan-500 rounded-full animate-[pulse_4s_ease-in-out_infinite]"></div>
      </div>
      <div className="absolute right-[-5%] top-1/2 -translate-y-1/2 size-140 opacity-50 pointer-events-none">
        <div className="absolute inset-0 border border-cyan-500 rounded-full animate-[pulse_4s_ease-in-out_infinite]"></div>
      </div>
 {/* // */}
      <div className="max-w-7xl mx-auto px-6 w-full flex flex-col md:flex-row items-center gap-12 relative z-10">
        
        <div className="md:flex-3 w-full">
          <h1 className="text-6xl md:text-[6rem] font-black leading-[1.05] tracking-tight mb-8">
            Crafting efficient, <br />
            scalable solutions <br />
            in <span className="text-cyan-400">software & web.</span>
          </h1>
          
          <div className="max-w-2xl">
            <p className="text-gray-400 text-xl mb-10 leading-relaxed">
              I'm Fabrizio Muhammad Junaid — full-stack engineer, code artisan, digital problem solver. 
              Turning complex problems into elegant, user-centric digital experiences.
            </p>

            <div className="flex flex-wrap gap-4 mb-16">
              <button className="bg-linear-to-r from-blue-500 to-cyan-400 text-white px-8 py-3 rounded-full font-bold text-lg flex items-center gap-2 hover:brightness-110 transition shadow-[0_0_25px_rgba(34,211,238,0.3)]">
                Start a Project <span>→</span>
              </button>
              <button className="border border-zinc-700 bg-zinc-900/40 px-8 py-3 rounded-full font-bold text-lg hover:bg-white hover:text-black transition duration-300">
                How I Work
              </button>
            </div>

            <div className="pt-10 border-t border-zinc-800/60 flex gap-12 md:gap-30">
              <div>
                <h3 className="text-5xl  font-extrabold mb-1">15+</h3>
                <p className="text-zinc-500 text-xs uppercase ">Years Experience</p>
              </div>
              <div>
                <h3 className="text-5xl font-extrabold mb-1">63+</h3>
                <p className="text-zinc-500 text-xs uppercase">Projects Completed</p>
              </div>
              <div>
                <h3 className="text-5xl font-extrabold mb-1">100%</h3>
                <p className="text-zinc-500 text-xs uppercase">Client Satisfaction</p>
              </div>
            </div>
          </div>
        </div>

        <div className="md:flex-1 w-full flex justify-center md:justify-end">
          <div className="relative group">
            <div className="absolute inset-0 bg-cyan-500 blur-[100px] opacity-20 group-hover:opacity-60 transition-opacity duration-400"></div>
            
            <div className="relative flex flex-col items-center">
              <div className="w-32 h-10 bg-cyan-400 rounded-sm skew-x-[-30deg] shadow-[0_10px_20px_rgba(0,0,0,0.5)] border-b-4 border-cyan-600"></div>
              <div className="w-32 h-10 bg-cyan-500 rounded-sm skew-x-[-30deg] -mt-6 shadow-[0_10px_20px_rgba(0,0,0,0.5)] border-b-4 border-cyan-700"></div>
              <div className="w-32 h-10 bg-cyan-300 rounded-sm skew-x-[-30deg] -mt-6 shadow-[0_10px_20px_rgba(0,0,0,0.5)]"></div>
              <div className="absolute -right-12 top-1/2 w-4 h-4 bg-cyan-400 rounded-full shadow-[0_0_15px_#22d3ee] animate-[pulse_4s_ease-in-out_infinite]"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;