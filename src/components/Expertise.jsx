import React, { useState, useEffect } from 'react';

const Expertise = () => {
  const [activeTab, setActiveTab] = useState(0);

  const slides = [
    {
      id: 0,
      label: "Digital Experience",
      title: "FRONTEND",
      dotColor: "bg-cyan-500",
      bgColor: "bg-cyan-500",
      themeColor: "text-cyan-400",
      description: "Crafting immersive digital journeys that captivate and convert. From high-performance landing pages to complex web applications, I build pixel-perfect interfaces that users love.",
      stack: ["React / React Native", "Next.js / Remix", "Angular / Vue", "WordPress / Elementor"],
      icon: (
        <svg className="w-40 h-40 opacity-40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1">
          <circle cx="12" cy="12" r="10" />
          <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
          <path d="M2 12h20" />
        </svg>
      )
    },
    {
      id: 1,
      label: "System Architecture",
      title: "BACKEND",
      dotColor: "bg-purple-600",
      bgColor: "bg-purple-600",
      themeColor: "text-purple-500",
      description: "Designing robust, scalable server-side solutions that power your business logic. Secure APIs, efficient databases, and microservices architecture built for high availability.",
      stack: ["Node.js / TypeScript", "Python / Go", "PHP / Laravel", "System Design"],
      icon: (
        <div className="flex flex-col gap-2 opacity-40">
           <div className="w-24 h-12 rounded-lg border-2 border-current flex items-center px-3"><div className="w-2 h-2 rounded-full bg-current"></div></div>
           <div className="w-24 h-12 rounded-lg border-2 border-current flex items-center px-3"><div className="w-2 h-2 rounded-full bg-current"></div></div>
        </div>
      )
    },
    {
      id: 2,
      label: "Decentralized Future",
      title: "WEB3",
      dotColor: "bg-orange-600",
      bgColor: "bg-orange-600",
      themeColor: "text-orange-500",
      description: "Pioneering the next generation of the internet. Smart contract development, DApp integration, and blockchain solutions that bring transparency and trust to your applications.",
      stack: ["Blockchain / Crypto", "Smart Contracts", "DeFi Protocols", "DApps Architecture"],
      icon: (
        <div className="relative opacity-40">
           <div className="w-20 h-20 rounded-full border-4 border-current flex items-center justify-center font-bold text-2xl italic">1</div>
           <div className="w-20 h-20 rounded-full border-4 border-current flex items-center justify-center font-bold text-2xl italic absolute -bottom-4 -right-6 bg-[#0a0a0a]">1</div>
        </div>
      )
    },
    {
      id: 3,
      label: "Intelligent Solutions",
      title: "AI",
      dotColor: "bg-pink-600",
      bgColor: "bg-pink-600",
      themeColor: "text-pink-500",
      description: "Integrating cutting-edge artificial intelligence to automate processes and create smarter applications. Leveraging LLMs and predictive models to unlock new possibilities.",
      stack: ["LLM Integration", "OpenAI / Anthropic", "AI Agents", "Predictive Models"],
      icon: (
        <div className="w-24 h-20 border-4 border-current rounded-2xl relative opacity-40 flex items-center justify-center gap-2">
           <div className="w-2 h-2 bg-current rounded-full"></div>
           <div className="w-2 h-2 bg-current rounded-full"></div>
           <div className="absolute -top-4 w-1 h-4 bg-current"></div>
           <div className="absolute -top-6 w-4 h-1 bg-current"></div>
        </div>
      )
    },
    {
      id: 4,
      label: "Cloud Infrastructure",
      title: "DEVOPS",
      dotColor: "bg-emerald-600",
      bgColor: "bg-emerald-600",
      themeColor: "text-emerald-500",
      description: "Automating the bridge between code and deployment. CI/CD pipelines, container orchestration, and cloud infrastructure management ensuring your software runs smoothly everywhere.",
      stack: ["Docker / Kubernetes", "CI / CD Pipelines", "Agile Methodology", "Robot Framework"],
      icon: (
        <svg className="w-32 h-32 opacity-40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
           <path d="M17.5 19a3.5 3.5 0 1 1-5.83-2.661L9.347 14.11a3.5 3.5 0 1 1 0-4.22l2.323-2.228a3.5 3.5 0 1 1 5.83-2.662" />
        </svg>
      )
    }
  ];
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveTab((prev) => (prev + 1) % slides.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [slides.length]);

  const current = slides[activeTab];

  return (
    <section className="bg-[#0b0f14] text-white py-24 px-6 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        
        <div className="relative bg-[#11161d]/40 border border-zinc-800 rounded-[2.5rem] overflow-hidden min-h-150 flex flex-col md:flex-row transition-all duration-700">
          <div className="flex-1 p-10 md:p-16 z-10 flex flex-col justify-center">
            <div className={`inline-flex items-center gap-2 px-4 py-1.5 rounded-full mb-8 text-xs font-bold tracking-wide transition-all duration-500 ${current.bgColor} text-white w-fit`}>
              🌐 {current.label}
            </div>

            <h2 className="text-7xl md:text-8xl font-black mb-10 tracking-tighter">
              {current.title}
            </h2>

            <p className="text-zinc-400 text-lg md:text-xl leading-relaxed mb-12 max-w-xl h-24">
              {current.description}
            </p>

            <div className="grid grid-cols-2 gap-y-4 gap-x-8 mb-12">
              {current.stack.map((item, idx) => (
                <div key={idx} className="flex items-center gap-3">
                  <div className={`w-1.5 h-1.5 rounded-full ${current.bgColor} shadow-[0_0_8px_rgba(255,255,255,0.5)] transition-all duration-500`}></div>
                  <span className="text-zinc-300 font-medium">{item}</span>
                </div>
              ))}
            </div>

            <button className={`flex items-center gap-2 font-bold text-lg transition-colors duration-500 ${current.themeColor} w-fit`}>
              Start Project <span className="text-2xl">→</span>
            </button>
          </div>

          <div className="flex-1 relative flex items-center justify-center p-16">
            <div className={`absolute inset-0 opacity-20 blur-[120px] transition-colors duration-1000 ${current.bgColor}`}></div>
            <div className="absolute w-100 h-100 border border-zinc-800/50 rounded-full animate-[spin_20s_linear_infinite]"></div>
            <div className="relative z-10 transition-all duration-700 transform scale-125 ${current.themeColor}">
              {current.icon}
            </div>
          </div>
 {/* // */}
          <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-4 bg-black/60 backdrop-blur-xl px-6 py-3 rounded-full border border-white/10 z-50">
            {slides.map((slide, idx) => (
              <button
                key={idx}
                onClick={(e) => {
                  e.stopPropagation();
                  setActiveTab(idx);
                }}
                aria-label={`Go to slide ${idx + 1}`}
                className={`w-3 h-3 rounded-full transition-all duration-500 cursor-pointer hover:scale-150 ${
                  activeTab === idx 
                    ? `${slide.dotColor} scale-125 shadow-[0_0_15px_rgba(255,255,255,0.8)]` 
                    : 'bg-zinc-600 hover:bg-zinc-400'
                }`}
              />
              
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};

export default Expertise;