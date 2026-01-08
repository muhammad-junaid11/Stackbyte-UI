import React from "react";

export default function ProcessHero() {
  return (
    <section className="relative min-h-screen bg-[#0b0f14] text-white overflow-hidden">
      <div className="relative mx-auto max-w-7xl px-6 pt-28 pb-32">
        <div className="text-center max-w-7xl mx-auto">
          <h1 className="text-5xl md:text-8xl font-extrabold ">
            <span className=" text-white">Your vision. My code.</span>
            <span className="mt-4 block text-transparent bg-clip-text bg-linear-to-r from-cyan-300 to-blue-400 drop-shadow-[0_0_30px_rgba(56,189,248,0.6)]">
              Real results.
            </span>
          </h1>

          <p className="mt-8 text-base md:text-lg text-gray-400 max-w-2xl mx-auto">
            A streamlined process designed to take your project from concept to
            reality efficiently.
          </p>
        </div>

        
        <div className="relative mt-24">
          <div className=" absolute top-12 left-1/2 w-[85%] -translate-x-1/2 h-0.5 bg-linear-to-r from-transparent via-cyan-500/40 to-transparent" />
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              {
                title: "Contact",
                text: "We discuss your idea, requirements, and goals to understand the vision.",
                icon: <path d="M4 4h16v12H7l-3 3V4z" strokeWidth="2" />,
              },
              {
                title: "Plan",
                text: "I create a detailed roadmap and technical architecture for your project.",
                icon: <path d="M12 2l7 7-7 7-7-7 7-7z" strokeWidth="2" />,
              },
              {
                title: "Develop",
                text: "Writing clean, efficient code with regular updates and feedback loops.",
                icon: <path d="M8 17l-5-5 5-5M16 7l5 5-5 5" strokeWidth="2" />,
              },
              {
                title: "Deploy",
                text: "Launching your product to the world with proper testing and optimization.",
                icon: <path d="M12 2v20M5 9l7-7 7 7" strokeWidth="2" />,
              },
            ].map((item, i) => (
              <div
                key={i}
                className="relative rounded-2xl bg-linear-to-b from-white/4 to-white/1 border border-white/10 backdrop-blur-xl shadow-[0_20px_40px_rgba(0,0,0,0.6)] p-8"
              >
                <div className="w-12 h-12 rounded-xl bg-cyan-500/10 flex items-center justify-center mb-6 shadow-[0_0_25px_rgba(56,189,248,0.35)]">
                  <svg
                    className="w-6 h-6 text-cyan-400"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    {item.icon}
                  </svg>
                </div>
                 {/* // */}

                <h3 className="text-xl font-extrabold mb-3">{item.title}</h3>

                <p className="text-sm leading-relaxed text-gray-400">
                  {item.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
