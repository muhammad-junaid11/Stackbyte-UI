import React from 'react';

const Story = () => {
  const experiences = [
    {
      status: "Present",
      role: "Fullstack Software Developer",
      company: "Freelance",
      description: "Orchestrating digital symphonies for agencies and startups worldwide.",
      type: "present"
    },
    {
      status: "Previous",
      role: "Software Engineer",
      company: "Domotz",
      description: "Building scalable network monitoring solutions.",
      type: "previous"
    },
    {
      status: "Previous",
      role: "Android & Web Developer",
      company: "Meedori Agency",
      description: "Crafting mobile and web experiences.",
      type: "previous"
    }
  ];

  return (
    <section className="bg-[#0b0f14] text-white py-24 px-6 relative overflow-hidden">
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none" 
           style={{ backgroundImage: 'linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)', backgroundSize: '50px 50px' }}>
      </div>

      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-start relative z-10">
        {/* // */}
        
        <div className="space-y-8">
          <h2 className="text-5xl md:text-5xl font-black leading-tight">
            Every great <span className="text-cyan-400 drop-shadow-[0_0_15px_rgba(34,211,238,0.5)]">developer</span> begins with an even better <span className="text-cyan-400 drop-shadow-[0_0_15px_rgba(34,211,238,0.5)]">story.</span>
          </h2>

          <div className="space-y-6 text-gray-400 text-lg leading-relaxed max-w-xl">
            <p>
              Embarking on the rollercoaster ride of my freelance software development odyssey about 15 years ago, 
              I've been the virtuoso of remote work for esteemed agencies, the go-to consultant for ambitious startups, 
              and the maestro of collaboration.
            </p>
            <p>
              Beneath my seemingly calm exterior lies a quiet confidence, stirred with a natural curiosity 
              that propels me into perpetual learning endeavors.
            </p>
            <p>
              Think of me as a silent wizard, weaving code spells and conjuring up solutions, all while 
              perfecting my craft in the ever-ticking clock of time. And yes, I may just be the humble 
              architect of your next digital masterpiece!
            </p>
          </div>
        </div>

        <div className="relative pl-8 md:pl-12">

          <div className="absolute left-0 top-0 bottom-0 w-0.5 bg-cyan-900/50">
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-0.5 h-full bg-linear-to-b from-cyan-400 to-transparent"></div>
          </div>

          <div className="space-y-6">
            {experiences.map((exp, index) => (
              <div key={index} className="relative">
                <div className="absolute -left-9.25 md:-left-13.25 top-8 w-4 h-4 rounded-full border-2 border-cyan-400 bg-[#0a0a0a] z-20 shadow-[0_0_10px_rgba(34,211,238,0.8)]"></div>

                <div className="bg-[#161b22]/40 border border-zinc-800 p-8 rounded-2xl backdrop-blur-sm hover:border-zinc-700 transition-colors group">
                  <div className="flex items-center gap-3 mb-4">
                    <span className={`text-[10px] uppercase tracking-widest px-3 py-1 rounded-full font-bold border ${
                      exp.type === 'present' ? 'text-cyan-400 border-cyan-400/30' : 'text-gray-500 border-zinc-800'
                    }`}>
                      {exp.status}
                    </span>

                    <span className="text-gray-600">
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="7" width="20" height="14" rx="2" ry="2"></rect><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"></path></svg>
                    </span>
                  </div>

                  <h3 className="text-xl font-bold mb-1 group-hover:text-cyan-400 transition-colors">{exp.role}</h3>
                  <p className="text-gray-500 text-sm mb-4">{exp.company}</p>
                  <p className="text-gray-400 text-sm leading-relaxed">{exp.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};

export default Story;