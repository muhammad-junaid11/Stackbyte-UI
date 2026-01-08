import React from 'react';
import { Calendar, ExternalLink, MessageSquare } from 'lucide-react';

const MyPosts = () => {
  const posts = [
    {
      title: "Stop Buying Macs Just to Fix CSS",
      excerpt: "The \"Hacker\" Way to Debug Safari on Windows & Linux. Let's be honest: Safari is the new IE...",
      date: "December 15, 2025",
      readTime: "3 min read",
      tags: ["webdev", "programming", "safari"],
      image: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?q=80&w=500&auto=format&fit=crop",
      platform: "dev.to"
    },
    {
      title: "I Built My Entire Website in 4 Hours Using AI",
      excerpt: "Let's address the elephant in the room: I didn't write a single line of code for this project...",
      date: "November 29, 2025",
      readTime: "3 min read",
      tags: ["webdev", "ai", "programming"],
      image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?q=80&w=500&auto=format&fit=crop",
      platform: "dev.to"
    },
    {
      title: "Headless CMS: Directus and Payload Walk Into a Bar ",
      excerpt: "If you're building a serious application with Next.js, you know the backend choice isn't just about...",
      date: "November 23, 2025",
      readTime: "3 min read",
      tags: ["nextjs", "payloadcms", "directus"],
      image: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?q=80&w=500&auto=format&fit=crop",
      platform: "dev.to"
    }
  ];

  return (
    <section className="bg-[#0b0f14] text-white py-24 px-40">
      <div className="max-w-7xl mx-auto text-center">
        
        <div className="mb-16">
          <h2 className="text-6xl md:text-7xl font-black mb-6 bg-linear-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent drop-shadow-[0_0_25px_rgba(34,211,238,0.4)]">
            My Posts
          </h2>
          <p className="text-zinc-400 text-lg">
            Tutorials, tips, and insights on tech and productivity
          </p>
        </div>

 {/* // */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 cursor-pointer">
          {posts.map((post, index) => (
            <div 
              key={index} 
              className="group bg-[#11161d]/40 border border-white/5 rounded-4xl overflow-hidden text-left backdrop-blur-md hover:bg-[#11161d]/60 transition-all duration-500 flex flex-col"
            >
              <div className="relative h-64 overflow-hidden">
                <div className="absolute top-4 left-4 z-20 bg-black/70 backdrop-blur-md px-3 py-1 rounded-full border border-white/10 flex items-center gap-1.5 text-[10px] font-bold tracking-widest uppercase">
                  <MessageSquare size={12} fill="white" className="text-white" />
                  {post.platform}
                </div>
                
                <img 
                  src={post.image} 
                  alt={post.title} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 opacity-80"
                />
                <div className="absolute inset-0 bg-linear-to-t from-[#11161d] via-transparent to-transparent opacity-60"></div>
              </div>

              <div className="p-8 flex flex-col grow">
                <h3 className="text-2xl font-black mb-4 leading-tight group-hover:text-cyan-400 transition-colors">
                  {post.title}
                </h3>
                
                <p className="text-zinc-500 text-base leading-relaxed mb-2 ">
                  {post.excerpt}
                </p>

                <div className="mt-auto">
                  <div className="flex items-center gap-2 text-zinc-500 text-xs mb-2">
                    <Calendar size={14} strokeWidth={2.5} />
                    <span>{post.date}</span>
                    <span className="mx-1">•</span>
                    <span>{post.readTime}</span>
                  </div>

                  <div className="flex flex-wrap gap-2 mb-8">
                    {post.tags.map((tag, tIdx) => (
                      <span key={tIdx} className="bg-zinc-800/50 text-zinc-400 px-3 py-1 rounded-full text-[10px] font-bold">
                        {tag}
                      </span>
                    ))}
                  </div>

                  <a href="#" className="inline-flex items-center gap-2 text-cyan-400 font-bold text-sm group/link">
                    Read Article 
                    <ExternalLink size={16} strokeWidth={2.5} className="transition-transform group-hover/link:translate-x-1 group-hover/link:-translate-y-0.5" />
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default MyPosts;