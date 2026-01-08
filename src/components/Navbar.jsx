import React, { useState, useEffect } from "react";
const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 w-full z-50 transition-all duration-300 px-16 py-3 ${
        scrolled
          ? "bg-black/60 backdrop-blur-md border-b border-white/10"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        <div className="flex items-center gap-4">
           <div className="relative w-8 h-8">
                <div className="absolute inset-0 bg-cyan-400 rotate-45 rounded-sm"></div>
                <div className="absolute inset-0 bg-[#0a0a0a] rotate-45 scale-75 rounded-sm"></div>
                <div className="absolute inset-0 bg-cyan-400 rotate-45 scale-50 rounded-sm"></div>
              </div>
          <span className="text-white font-bold text-xl tracking-tight">
            stackbyte<span className="text-cyan-400"><br/>.dev</span>
          </span>
        </div>
         {/* // */}

        <div className="hidden md:flex items-center gap-10 text-gray-300 text-sm font-medium ">
          <a href="#" className="hover:text-white transition">
            My Story
          </a>
          <a href="#" className="hover:text-white transition">
            How I Work
          </a>
          <a href="#" className="hover:text-white transition">
            Expertise
          </a>
          <a href="#" className="hover:text-white transition">
            Posts
          </a>

          <div className="flex items-center gap-4 ml-7">
            <button className="bg-zinc-900 px-4 py-1.5 rounded-full font-bold text-sm flex items-center gap-2">
              <span className="inline-block w-2 h-2 bg-gray-200 rounded-full"></span>
              AWAY 
            </button>
            <button className="bg-cyan-400 text-white px-4 py-1.5 text-wh rounded-full font-bold text-sm hover:bg-cyan-300 transition ">
              Let's Talk
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
