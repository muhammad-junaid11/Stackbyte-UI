import React from 'react';
import { Github, Linkedin, BookOpen, Mail, Code2, Sparkles } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#0b0f14] text-zinc-400 pt-16 pb-7 px-12 border-white/5">
      <div className="max-w-7xl mx-auto">
         {/* // */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-20">
          <div className="md:col-span-2 space-y-6">
            <div className="flex items-center gap-2">
              <div className="relative w-8 h-8">
                <div className="absolute inset-0 bg-cyan-400 rotate-45 rounded-sm"></div>
                <div className="absolute inset-0 bg-[#0a0a0a] rotate-45 scale-75 rounded-sm"></div>
                <div className="absolute inset-0 bg-cyan-400 rotate-45 scale-50 rounded-sm"></div>
              </div>
              <span className="text-white text-2xl font-black tracking-tighter">
                stackbyte<span className="text-cyan-400"><br/>.dev</span>
              </span>
            </div>
            <p className="max-w-xs leading-relaxed text-base">
              Crafting efficient, scalable, and elegant solutions in software & web. Based in Lucca, IT.
            </p>
            <div className="flex gap-5 text-zinc-500">
              <Github size={20} className="hover:text-white cursor-pointer transition-colors" />
              <Linkedin size={20} className="hover:text-white cursor-pointer transition-colors" />
              <BookOpen size={20} className="hover:text-white cursor-pointer transition-colors" />
              <Mail size={20} className="hover:text-white cursor-pointer transition-colors" />
            </div>
          </div>

          <div className="space-y-6">
            <h4 className="text-white font-extrabold text-sm tracking-widest uppercase">Explore</h4>
            <ul className="space-y-4 text-base font-medium">
              <li className="hover:text-white cursor-pointer transition-colors">My Story</li>
              <li className="hover:text-white cursor-pointer transition-colors">How I Work</li>
              <li className="hover:text-white cursor-pointer transition-colors">Expertise</li>
              <li className="hover:text-white cursor-pointer transition-colors">Posts</li>
              <li className="hover:text-white cursor-pointer transition-colors">Privacy Policy</li>
            </ul>
          </div>

          <div className="space-y-6">
            <h4 className="text-white font-extrabold text-sm tracking-widest uppercase">Connect</h4>
            <ul className="space-y-4 text-base font-medium">
              <li className="hover:text-white cursor-pointer transition-colors">Contact</li>
              <li className="hover:text-white cursor-pointer transition-colors">GitHub</li>
              <li className="hover:text-white cursor-pointer transition-colors">LinkedIn</li>
              <li className="hover:text-white cursor-pointer transition-colors">Dev.to</li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-sm font-medium">
            © {currentYear} Fabrizio La Rosa. All Rights Reserved.
          </p>

          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 px-4 py-2 bg-cyan-950/20 border border-cyan-500/20 rounded-full text-[15px] font-bold text-cyan-400">
              <Code2 size={14} />
              Open Source
            </div>


            <div className="flex items-center gap-2 px-4 py-2 bg-purple-950/20 border border-purple-500/20 rounded-full text-[15px] font-bold">
              <span className="text-zinc-400">100%</span>
              <span className="bg-linear-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
                Prompt Engineered
              </span>
              <Sparkles size={14} className="text-purple-400" />
            </div>
          </div>
        </div>

      </div>
    </footer>
  );
};

export default Footer;