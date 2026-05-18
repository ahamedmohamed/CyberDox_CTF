import React from 'react';
import { motion } from 'framer-motion';
import { Trophy, ChevronRight } from 'lucide-react';

const LeaderboardPreview = () => {
  const topHackers = [
    { rank: 1, name: "ZeroDayNinja", score: 9540, badge: "Elite" },
    { rank: 2, name: "ByteBandit", score: 8720, badge: "Master" },
    { rank: 3, name: "CyberPhantom", score: 8100, badge: "Master" },
    { rank: 4, name: "RootAccess", score: 7950, badge: "Pro" },
    { rank: 5, name: "GlitchHunter", score: 7200, badge: "Pro" },
  ];

  return (
    <section className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 bg-cyber-purple/5 blur-[100px] rounded-full w-[500px] h-[500px] -right-[200px] top-1/2 -translate-y-1/2"></div>
      
      <div className="max-w-5xl mx-auto px-6 relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="flex items-center justify-between mb-12"
        >
          <div>
            <h2 className="text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-cyber-purple to-cyber-cyan font-mono tracking-tighter uppercase flex items-center gap-4">
              <Trophy className="text-cyber-purple" size={36} />
              Global Rankings
            </h2>
            <p className="text-gray-400 mt-2 font-mono text-sm tracking-widest uppercase">The elites of the grid</p>
          </div>
          
          <button className="hidden md:flex items-center gap-2 text-cyber-cyan hover:text-white transition-colors group font-mono text-sm tracking-widest interactive">
            VIEW_ALL <ChevronRight size={16} className="group-hover:translate-x-2 transition-transform" />
          </button>
        </motion.div>

        <div className="glass-panel rounded-xl overflow-hidden border border-cyber-purple/30 box-glow-purple">
          <div className="grid grid-cols-12 gap-4 p-4 border-b border-white/10 bg-black/50 font-mono text-xs tracking-widest text-cyber-purple uppercase">
            <div className="col-span-2 text-center">Rank</div>
            <div className="col-span-5">Hacker_ID</div>
            <div className="col-span-2 text-center">Badge</div>
            <div className="col-span-3 text-right pr-4">Score</div>
          </div>
          
          <div className="divide-y divide-white/5">
            {topHackers.map((hacker, index) => (
              <motion.div 
                key={hacker.name}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ backgroundColor: "rgba(191, 0, 255, 0.1)", scale: 1.01 }}
                className="grid grid-cols-12 gap-4 p-4 items-center transition-all cursor-pointer group interactive"
              >
                <div className="col-span-2 text-center font-bold font-mono text-xl">
                  <span className={
                    index === 0 ? "text-yellow-400 text-glow-cyan" : 
                    index === 1 ? "text-gray-300" : 
                    index === 2 ? "text-amber-600" : "text-gray-500"
                  }>
                    #{hacker.rank}
                  </span>
                </div>
                <div className="col-span-5 font-bold tracking-wide group-hover:text-cyber-cyan transition-colors flex items-center gap-3">
                  <div className="w-8 h-8 rounded bg-cyber-dark border border-white/10 flex items-center justify-center font-mono text-xs overflow-hidden relative">
                    <div className="absolute inset-0 bg-cyber-gradient opacity-20"></div>
                    {hacker.name.substring(0, 2).toUpperCase()}
                  </div>
                  {hacker.name}
                </div>
                <div className="col-span-2 text-center">
                  <span className={`text-xs px-2 py-1 rounded font-mono tracking-wider border ${
                    hacker.badge === 'Elite' ? 'text-cyber-pink border-cyber-pink bg-cyber-pink/10' :
                    hacker.badge === 'Master' ? 'text-cyber-cyan border-cyber-cyan bg-cyber-cyan/10' :
                    'text-cyber-green border-cyber-green bg-cyber-green/10'
                  }`}>
                    {hacker.badge}
                  </span>
                </div>
                <div className="col-span-3 text-right pr-4 font-mono text-cyber-cyan group-hover:text-glow-cyan transition-all">
                  {hacker.score.toLocaleString()}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
        
        <button className="md:hidden w-full mt-8 flex items-center justify-center gap-2 text-cyber-cyan hover:text-white transition-colors group font-mono text-sm tracking-widest interactive py-4 border border-cyber-cyan/30 rounded">
          VIEW_ALL <ChevronRight size={16} className="group-hover:translate-x-2 transition-transform" />
        </button>
      </div>
    </section>
  );
};

export default LeaderboardPreview;
