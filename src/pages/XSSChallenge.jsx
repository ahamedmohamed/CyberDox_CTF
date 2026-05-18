import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import CustomCursor from '../components/CustomCursor';
import ParticleNetwork from '../components/ParticleNetwork';
import Navbar from '../components/Navbar';

const XSSChallenge = () => {
    const [searchTerm, setSearchTerm] = useState('');
    const [submittedTerm, setSubmittedTerm] = useState('');
    const [searchParams] = useSearchParams();

    useEffect(() => {
        const query = searchParams.get('search');
        if (query) {
            setSearchTerm(query);
            setSubmittedTerm(query);
        }
    }, [searchParams]);

    const handleSubmit = (e) => {
        e.preventDefault();
        setSubmittedTerm(searchTerm);
    };

    return (
        <div className="relative min-h-screen bg-cyber-bg overflow-hidden text-white font-sans selection:bg-cyber-cyan selection:text-black cursor-none">
            <CustomCursor />
            <ParticleNetwork />
            <Navbar />

            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                className="relative z-10 pt-24 pb-12 max-w-6xl mx-auto p-5"
            >
                <header className="bg-black text-[#7f957f] py-5 text-center mb-8 border-2 border-[#7d877d] rounded">
                    <nav className="flex justify-between items-center px-5">
                        <div className="text-2xl font-bold tracking-widest drop-shadow-[0_0_10px_#acb8ac]">CYBERDOX CTF Cross-Site Scripting</div>
                        <ul className="flex list-none m-0 p-0">
                            <li className="ml-5"><a href="/" className="text-[#b6c3b6] no-underline transition-colors duration-300 border border-transparent px-2.5 py-1 rounded hover:text-black hover:bg-[#e2e3e2] hover:shadow-[0_0_5px_#bdd2bd]">Home</a></li>
                            <li className="ml-5"><a href="#" className="text-[#b6c3b6] no-underline transition-colors duration-300 border border-transparent px-2.5 py-1 rounded hover:text-black hover:bg-[#e2e3e2] hover:shadow-[0_0_5px_#bdd2bd]">About</a></li>
                            <li className="ml-5"><a href="#" className="text-[#b6c3b6] no-underline transition-colors duration-300 border border-transparent px-2.5 py-1 rounded hover:text-black hover:bg-[#e2e3e2] hover:shadow-[0_0_5px_#bdd2bd]">Contact</a></li>
                        </ul>
                    </nav>
                </header>

                <div className="bg-[#001100] p-5 rounded border-2 border-[#c4dcc4] mb-8 text-center">
                    <h2 className="text-[#828b82] mb-4 drop-shadow-[0_0_5px_#849784]">Search the blog...</h2>
                    <form className="flex justify-center" onSubmit={handleSubmit}>
                        <input
                            type="text"
                            className="px-4 py-3 w-3/5 border-2 border-[#9ab49a] bg-black text-[#aac6aa] rounded-l text-base focus:outline-none focus:bg-[#001100] focus:shadow-[0_0_5px_#7f9a7f] placeholder-[#006600]"
                            placeholder="Enter your search term..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                        <button type="submit" className="px-5 py-3 bg-[#d9edd9] text-black border-2 border-[#9db89d] rounded-r font-bold text-base cursor-pointer transition-all duration-300 hover:bg-[#686f68] hover:shadow-[0_0_10px_#668266] hover:-translate-y-[1px]">Search</button>
                    </form>
                </div>

                <div className="bg-[#ffffee]/10 text-[#b5b5a3] p-4 rounded my-5 border-2 border-[#ffffee]">
                    <strong>Warning:</strong> This is a demonstration page for Reflected XSS vulnerability. Do not enter sensitive information.
                </div>

                <div className="bg-black p-8 rounded border-2 border-[#c4dec4] shadow-[0_2px_10px_rgba(0,255,0,0.3)]">
                    <div className="mb-8 pb-5 border-b border-[#99aa99]">
                        <h2 className="text-[#7b8a7b] mb-2.5 drop-shadow-[0_0_5px_#dbe2db]">Tracing</h2>
                        <p className="mb-4 text-[#a5b3a5]">It’s not just governments or corporations tracking us anymore — it’s our own families. Today’s kids are growing up in a fully connected world where their every move can be seen, logged, and even replayed. From smartwatches that track their location to apps that show when they were last online, this is the first generation raised with a digital shadow from birth.</p>
                        <a href="#" className="inline-block px-4 py-2 bg-[#d8efd8] text-black no-underline rounded border border-[#b8c9b8] font-bold transition-all duration-300 hover:bg-[#8fa48f] hover:shadow-[0_0_10px_#cce0cc] hover:-translate-y-[1px]">View post</a>
                    </div>

                    {submittedTerm && (
                        <div className="bg-[#00ff00]/10 p-5 rounded mt-5 border-2 border-[#b8d1b8]">
                            {/* VULNERABLE CODE: directly dangerously setting innerHTML without sanitization */}
                            <h3 dangerouslySetInnerHTML={{ __html: `Search Results for: ${submittedTerm}` }}></h3>
                            <p>No results found for your search query.</p>
                            <p>Try a different search term.</p>
                        </div>
                    )}

                    <div className="bg-[#00ff00]/5 p-5 rounded mt-8 border-2 border-dashed border-[#dee5de]">
                        <h3 className="text-red-600 mb-4 text-xl font-bold">Demonstrations</h3>
                        <p className="text-[#00ff00]">Try these payloads in the search box to see reflected XSS in action:</p>
                        <ul className="text-[#b3bdb3] ml-5 list-disc mt-2 space-y-2">
                            <li><code className="bg-[#003300] text-[#00ff00] px-1.5 py-0.5 border border-[#00ff00] rounded font-mono">&lt;img src=x onerror=alert('XSS')&gt;</code> - Image with error handler</li>
                            <li><code className="bg-[#003300] text-[#00ff00] px-1.5 py-0.5 border border-[#00ff00] rounded font-mono">&lt;svg onload=alert('XSS')&gt;</code> - SVG with onload event</li>
                        </ul>
                        <p className="text-[#00ff00] mt-4">After submitting, check how the search term is reflected in the page without encoding.</p>
                    </div>
                </div>
            </motion.div>
        </div>
    );
};

export default XSSChallenge;
