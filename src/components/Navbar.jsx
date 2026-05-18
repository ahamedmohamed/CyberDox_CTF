import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Shield, Menu, X, Terminal, Trophy } from 'lucide-react';
import { Link } from 'react-router-dom';

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Challenges', icon: <Terminal size={18} />, path: '/' },
    { name: 'Leaderboard', icon: <Trophy size={18} />, path: '#' },
  ];

  return (
    <>
      <motion.nav 
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'glass-panel py-3 shadow-[0_4px_30px_rgba(0,240,255,0.1)]' : 'bg-transparent py-5'}`}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-2 group interactive">
              <div className="relative">
                <Shield className="text-cyber-cyan transition-transform duration-500 group-hover:rotate-180 group-hover:text-cyber-green" size={28} />
                <div className="absolute inset-0 bg-cyber-cyan blur-md opacity-50 group-hover:opacity-100 transition-opacity"></div>
              </div>
              <span className="text-2xl font-black tracking-widest text-transparent bg-clip-text bg-cyber-gradient ml-2">
                CYBERDOX
              </span>
            </Link>

            {/* Desktop Links */}
            <div className="hidden md:flex items-center space-x-8">
              {navLinks.map((link, idx) => (
                <Link key={idx} to={link.path} className="flex items-center gap-2 text-gray-300 hover:text-white transition-colors group interactive relative overflow-hidden px-2 py-1">
                  <span className="text-cyber-purple group-hover:text-cyber-cyan transition-colors">{link.icon}</span>
                  <span className="font-mono text-sm tracking-widest uppercase">{link.name}</span>
                  <span className="absolute bottom-0 left-0 w-full h-[1px] bg-cyber-cyan transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"></span>
                </Link>
              ))}
              
              <button className="interactive px-6 py-2 bg-transparent border border-cyber-cyan text-cyber-cyan font-mono text-sm tracking-wider clip-edges relative group overflow-hidden hover:text-black">
                <div className="absolute inset-0 bg-cyber-cyan transform -translate-x-full group-hover:translate-x-0 transition-transform duration-300 ease-in-out -z-10"></div>
                <span className="relative z-10 font-bold">LOGIN</span>
              </button>
            </div>

            {/* Mobile Menu Button */}
            <button 
              className="md:hidden text-cyber-cyan interactive"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 z-40 bg-cyber-dark/95 backdrop-blur-xl pt-24 px-6 md:hidden flex flex-col"
          >
            {navLinks.map((link, idx) => (
              <Link 
                key={idx} 
                to={link.path} 
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center gap-4 text-2xl font-mono text-gray-300 hover:text-cyber-cyan py-6 border-b border-white/5"
              >
                {link.icon} {link.name}
              </Link>
            ))}
            <button className="mt-8 px-6 py-4 bg-cyber-cyan text-black font-bold font-mono tracking-wider clip-edges text-xl">
              LOGIN_ACCESS
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
