"use client";
import { useState, useEffect } from "react";

export default function Home() {
  const links = [
    {
      title: "Portfolio",
      url: "#",
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
        </svg>
      )
    },
    {
      title: "GitHub",
      url: "https://github.com",
      icon: (
        <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
          <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
        </svg>
      )
    },
    {
      title: "Twitter",
      url: "https://twitter.com",
      icon: (
        <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
          <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/>
        </svg>
      )
    },
    {
      title: "Writeups",
      url: "#",
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 9l3 3-3 3m5 0h3M5 20h14a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
        </svg>
      )
    },
    {
      title: "Email",
      url: "mailto:marungfikartsani@gmail.com",
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
        </svg>
      )
    }
  ];

  // State untuk efek ketikan (Typewriter)
  const [text, setText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const [loopNum, setLoopNum] = useState(0);
  const [typingSpeed, setTypingSpeed] = useState(150);
  const names = ["M. ARUNG FIKARTSANI", "aru-rajaiblis"];

  useEffect(() => {
    const timer = setTimeout(() => {
      const i = loopNum % names.length;
      const fullText = names[i];

      if (isDeleting) {
        setText(fullText.substring(0, text.length - 1));
        setTypingSpeed(50); // Kecepatan saat menghapus
      } else {
        setText(fullText.substring(0, text.length + 1));
        setTypingSpeed(150); // Kecepatan saat mengetik
      }

      if (!isDeleting && text === fullText) {
        setTimeout(() => setIsDeleting(true), 2500); // Jeda sebelum teks dihapus
      } else if (isDeleting && text === "") {
        setIsDeleting(false);
        setLoopNum(loopNum + 1);
      }
    }, typingSpeed);

    return () => clearTimeout(timer);
  }, [text, isDeleting, loopNum, typingSpeed]);

  // State untuk partikel background
  const [particles, setParticles] = useState<{id: number, size: number, left: number, top: number, duration: number, delay: number}[]>([]);
  useEffect(() => {
    setParticles(
      Array.from({ length: 40 }).map((_, i) => ({
        id: i,
        size: Math.random() * 3 + 1, // Ukuran random 1px - 4px
        left: Math.random() * 100,
        top: Math.random() * 100,
        duration: Math.random() * 15 + 10, // Durasi terbang random 10s - 25s
        delay: Math.random() * 5,
      }))
    );
  }, []);

  return (
    <div className="relative min-h-screen bg-[#0a0a0a] text-zinc-100 font-sans flex flex-col items-center py-16 px-4 selection:bg-[#38bdf8] selection:text-white overflow-hidden">
      {/* CSS untuk Stagger Animation Tanpa Ubah Config Tailwind */}
      <style dangerouslySetInnerHTML={{__html: `
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in-up {
          animation: fadeInUp 0.6s ease-out forwards;
          opacity: 0;
        }
        @keyframes floatParticle {
          0% { transform: translateY(0px) translateX(0px); opacity: 0; }
          20% { opacity: 0.8; }
          80% { opacity: 0.8; }
          100% { transform: translateY(-150px) translateX(30px); opacity: 0; }
        }
        @keyframes blink {
          0%, 100% { opacity: 1; }
          50% { opacity: 0; }
        }
      `}} />

      {/* Background Particles */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        {particles.map((p) => (
          <div key={p.id} className="absolute rounded-full bg-[#38bdf8] shadow-[0_0_8px_rgba(56,189,248,0.8)]" style={{
            width: p.size, height: p.size, left: p.left + '%', top: p.top + '%',
            animation: `floatParticle ${p.duration}s linear ${p.delay}s infinite`
          }} />
        ))}
      </div>

      <main className="relative z-10 w-full max-w-[480px] flex flex-col items-center gap-8">
        {/* Profile Section */}
        <div className="flex flex-col items-center gap-4 animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
          <div className="w-24 h-24 rounded-full bg-zinc-800 border-2 border-[#38bdf8] flex items-center justify-center overflow-hidden shadow-[0_0_15px_rgba(56,189,248,0.3)]">
            {/* Placeholder Circle Icon */}
            <svg className="w-12 h-12 text-zinc-500" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" />
            </svg>
          </div>
          <div className="text-center flex flex-col items-center">
            <h1 className="text-2xl font-bold tracking-tight mb-1 flex items-center justify-center gap-1 min-h-[32px]">
              <span>{text}</span>
              <span className="w-[3px] h-6 bg-[#38bdf8] inline-block rounded-sm" style={{ animation: 'blink 1s step-end infinite' }}></span>
            </h1>
            <p className="text-zinc-400 font-medium">Vibe Coder ✨ | Building cool stuff with AI & CTF Player</p>
          </div>
        </div>

        {/* Links Section */}
        <div className="w-full flex flex-col gap-4 mt-4">
          {links.map((link, index) => (
            <a
              key={link.title}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              className="animate-fade-in-up group flex items-center justify-between w-full p-4 rounded-xl bg-zinc-900/50 border border-zinc-800 hover:border-[#38bdf8] hover:bg-zinc-900 transition-all duration-300 hover:scale-[1.02] hover:shadow-[0_0_20px_rgba(56,189,248,0.15)]"
              style={{ animationDelay: `${0.2 + (index * 0.1)}s` }}
            >
              <div className="flex items-center gap-4 text-zinc-300 group-hover:text-[#38bdf8] transition-colors duration-300">
                {link.icon}
                <span className="font-semibold">{link.title}</span>
              </div>
              {/* Arrow Icon on Hover */}
              <svg className="w-5 h-5 text-zinc-600 group-hover:text-[#38bdf8] transition-all duration-300 group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
            </a>
          ))}
        </div>

        {/* Footer */}
        <footer className="mt-8 text-zinc-500 text-sm animate-fade-in-up" style={{ animationDelay: '0.8s' }}>
          Made with 🩵 and vibes
        </footer>
      </main>
    </div>
  );
}
