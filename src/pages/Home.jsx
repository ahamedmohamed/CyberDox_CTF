import React, { useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import Tilt from 'react-parallax-tilt';
import { Code, Terminal, Database, ShieldAlert } from 'lucide-react';

import CustomCursor from '../components/CustomCursor';
import ParticleNetwork from '../components/ParticleNetwork';
import Navbar from '../components/Navbar';
import LeaderboardPreview from '../components/LeaderboardPreview';

const Home = () => {
  const navigate = useNavigate();
  const heroRef = useRef(null);
  
  useGSAP(() => {
    // Parallax effect for hero elements
    gsap.to(".parallax-bg", {
      yPercent: 30,
      ease: "none",
      scrollTrigger: {
        trigger: heroRef.current,
        start: "top top", 
        end: "bottom top",
        scrub: true
      } 
    });
  }, { scope: heroRef });

  const challenges = [
    {
      id: 'sql',
      title: 'SQL Injection',
      desc: 'Exploit database vulnerabilities by manipulating SQL queries to access hidden information.',
      icon: <Database size={32} className="text-cyber-cyan" />,
      url: '/sql',
      difficulty: 'Medium',
      color: 'from-cyber-cyan/20 to-blue-900/40',
      border: 'border-cyber-cyan/50',
      glow: 'group-hover:box-glow-cyan text-cyber-cyan'
    },
    {
      id: 'xss',
      title: 'XSS',
      desc: 'Inject malicious scripts into web pages viewed by other users to bypass access controls.',
      icon: <Code size={32} className="text-cyber-purple" />,
      url: '/xss',
      difficulty: 'Hard',
      color: 'from-cyber-purple/20 to-fuchsia-900/40',
      border: 'border-cyber-purple/50',
      glow: 'group-hover:box-glow-purple text-cyber-purple'
    },
    {
      id: 'path',
      title: 'Path Traversal',
      desc: 'Execute arbitrary commands on the host operating system through vulnerable applications.',
      icon: <Terminal size={32} className="text-cyber-green" />,
      url: '/path',
      difficulty: 'Easy',
      color: 'from-cyber-green/20 to-emerald-900/40',
      border: 'border-cyber-green/50',
      glow: 'group-hover:shadow-[0_0_15px_rgba(0,255,102,0.3)] text-cyber-green'
    }
  ];

  return (
    <div className="relative min-h-screen bg-cyber-bg overflow-hidden text-white font-sans selection:bg-cyber-cyan selection:text-black cursor-none">
      <CustomCursor />
      <ParticleNetwork />
      <Navbar />

      {/* HERO SECTION */}
      <section ref={heroRef} className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
        <div className="parallax-bg absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-cyber-purple/10 via-cyber-bg to-cyber-bg -z-10"></div>
        
        <div className="max-w-7xl mx-auto px-6 relative z-10 text-center flex flex-col items-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="mb-6 relative inline-block"
          >
            <div className="absolute inset-0 blur-2xl bg-cyber-cyan opacity-20 rounded-full animate-pulse-glow"></div>
            <ShieldAlert size={80} className="text-cyber-cyan relative z-10 drop-shadow-[0_0_15px_rgba(0,240,255,0.8)]" />
          </motion.div>

          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-5xl md:text-8xl font-black tracking-tighter mb-6 uppercase"
          >
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-500">Hack The </span>
            <span className="text-transparent bg-clip-text bg-cyber-gradient text-glow-purple">System</span>
          </motion.h1>

          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.5 }}
            className="text-lg md:text-2xl text-gray-400 font-mono tracking-widest max-w-2xl mx-auto mb-12"
          >
            Advance your cybersecurity skills through hyper-realistic interactive challenges.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.8 }}
            className="flex gap-6 flex-wrap justify-center"
          >
            <button 
              onClick={() => document.getElementById('challenges').scrollIntoView({ behavior: 'smooth' })}
              className="interactive px-8 py-4 bg-cyber-cyan text-black font-bold font-mono tracking-widest uppercase text-lg clip-edges transition-all hover:bg-white hover:shadow-[0_0_20px_rgba(0,240,255,0.8)]"
            >
              Start_Hacking
            </button>
            <button className="interactive px-8 py-4 bg-transparent border-2 border-cyber-purple text-cyber-purple font-bold font-mono tracking-widest uppercase text-lg clip-edges-reverse transition-all hover:bg-cyber-purple/10 hover:box-glow-purple">
              View_Intel
            </button>
          </motion.div>
        </div>
        
        {/* Scroll Indicator */}
        <motion.div 
          className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
        >
          <span className="font-mono text-xs text-cyber-cyan tracking-widest uppercase">Scroll</span>
          <div className="w-px h-12 bg-gradient-to-b from-cyber-cyan to-transparent"></div>
        </motion.div>
      </section>

      {/* CHALLENGES SECTION */}
      <section id="challenges" className="py-32 relative z-10">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            className="mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-black text-white font-mono tracking-tighter uppercase mb-4">
              Active <span className="text-cyber-cyan">Targets</span>
            </h2>
            <div className="h-1 w-24 bg-cyber-gradient rounded-full"></div>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {challenges.map((challenge, index) => (
              <motion.div
                key={challenge.id}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                className="animate-float"
                style={{ animationDelay: `${index * 1.5}s` }}
              >
                <Tilt 
                  tiltMaxAngleX={10} 
                  tiltMaxAngleY={10} 
                  perspective={1000} 
                  scale={1.02} 
                  transitionSpeed={2000}
                  gyroscope={true}
                  className="h-full"
                >
                  <div className={`group h-full flex flex-col p-8 rounded-2xl glass-card border ${challenge.border} bg-gradient-to-br ${challenge.color} ${challenge.glow} interactive`}>
                    <div className="flex justify-between items-start mb-6">
                      <div className="p-3 bg-black/50 rounded-lg border border-white/10 group-hover:scale-110 transition-transform duration-300">
                        {challenge.icon}
                      </div>
                      <span className={`font-mono text-xs font-bold px-3 py-1 rounded-full border ${challenge.border} bg-black/40 text-white`}>
                        {challenge.difficulty}
                      </span>
                    </div>
                    
                    <h3 className="text-2xl font-bold mb-4 font-mono tracking-wide text-white">{challenge.title}</h3>
                    <p className="text-gray-300 mb-8 flex-grow leading-relaxed font-sans text-sm">
                      {challenge.desc}
                    </p>
                    
                    <button 
                      onClick={() => navigate(challenge.url)}
                      className={`w-full py-3 rounded font-mono tracking-widest font-bold uppercase transition-all duration-300 bg-black/60 border ${challenge.border} ${challenge.glow} group-hover:bg-black interactive`}
                    >
                      Initialize
                    </button>
                  </div>
                </Tilt>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* LEADERBOARD SECTION */}
      <LeaderboardPreview />

      {/* FOOTER */}
      <footer className="border-t border-white/10 bg-black py-12 relative z-10 mt-20">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-2">
            <ShieldAlert className="text-cyber-cyan" size={24} />
            <span className="font-black tracking-widest text-white text-xl">CYBERDOX</span>
          </div>
          <p className="text-gray-500 font-mono text-sm tracking-wider">
            © 2026 CYBERDOX CTF. ALL SYSTEMS OPERATIONAL.
          </p>
          <div className="flex gap-4">
            <div className="w-2 h-2 rounded-full bg-cyber-green animate-pulse"></div>
            <div className="w-2 h-2 rounded-full bg-cyber-cyan animate-pulse" style={{ animationDelay: '0.2s' }}></div>
            <div className="w-2 h-2 rounded-full bg-cyber-purple animate-pulse" style={{ animationDelay: '0.4s' }}></div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Home;
