import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import CustomCursor from '../components/CustomCursor';
import ParticleNetwork from '../components/ParticleNetwork';
import Navbar from '../components/Navbar';

const PathChallenge = () => {
    const [challengeActive, setChallengeActive] = useState(false);
    const [urlInput, setUrlInput] = useState('product1.jpg');
    const [output, setOutput] = useState('Welcome to the Path Traversal Challenge!\n\nTry loading different files by modifying the filename parameter above.\nYour goal is to retrieve the contents of /etc/passwd file.\n\nAvailable test files:\n- product1.jpg\n- product2.jpg  \n- product3.jpg\n\nCurrent request: Loading product1.jpg...');
    const [attempts, setAttempts] = useState(0);
    const [hintsShown, setHintsShown] = useState(0);
    const [solved, setSolved] = useState(false);
    const resultAreaRef = useRef(null);

    const fileSystem = {
        'product1.jpg': 'Binary image data for Product 1...',
        'product2.jpg': 'Binary image data for Product 2...',
        'product3.jpg': 'Binary image data for Product 3...',
        '../readme.txt': 'This is a readme file in the parent directory.',
        '../../etc/passwd': `root:x:0:0:root:/root:/bin/bash
daemon:x:1:1:daemon:/usr/sbin:/usr/sbin/nologin
bin:x:2:2:bin:/bin:/usr/sbin/nologin
sys:x:3:3:sys:/dev:/usr/sbin/nologin
sync:x:4:65534:sync:/bin:/bin/sync
games:x:5:60:games:/usr/games:/usr/sbin/nologin
man:x:6:12:man:/var/cache/man:/usr/sbin/nologin
lp:x:7:7:lp:/var/spool/lpd:/usr/sbin/nologin
www-data:x:33:33:www-data:/var/www:/usr/sbin/nologin
backup:x:34:34:backup:/var/backups:/usr/sbin/nologin
list:x:38:38:Mailing List Manager:/var/list:/usr/sbin/nologin
nobody:x:65534:65534:nobody:/nonexistent:/usr/sbin/nologin
FLAG{PATH_TRAVERSAL_MASTER_2024}`,
        '../../../etc/shadow': 'Permission denied: Access restricted',
        '../../../../etc/hosts': '127.0.0.1 localhost',
        '../config.php': '[Configuration File]\nDatabase: localhost\nUsername: webapp\nDebug: enabled\nSecret_key: config_file_accessed_successfully'
    };

    const handleLoadImage = () => {
        let currentAttempts = attempts + 1;
        setAttempts(currentAttempts);

        let newOutput = `Attempt #${currentAttempts}: Loading "${urlInput}"\nRequest: GET /image?filename=${urlInput}\n\n`;

        if (urlInput.includes('../')) {
            newOutput += `🚨 Path traversal detected in request!\nNormalized path: ${urlInput}\n\n`;
        }

        if (fileSystem[urlInput]) {
            const content = fileSystem[urlInput];
            newOutput += `✅ File found! Content:\n${'='.repeat(50)}\n${content}\n${'='.repeat(50)}\n`;

            if (urlInput.includes('etc/passwd') && !solved) {
                setSolved(true);
                setTimeout(() => {
                    setOutput(prev => prev + `\n\n🎉 CONGRATULATIONS! 🎉\nYou successfully exploited the path traversal vulnerability!\nFLAG CAPTURED: PATH_TRAVERSAL_MASTER_2024\n\nChallenge completed in ${currentAttempts} attempts!`);
                }, 1000);
            }
        } else {
            newOutput += `❌ File not found: "${urlInput}"\nError: The system cannot find the specified file.\n`;
            
            if (currentAttempts > 3 && !urlInput.includes('../')) {
                newOutput += `\n💡 Tip: Try using "../" to navigate to parent directories`;
            }
        }

        setOutput(newOutput);
    };

    useEffect(() => {
        if (resultAreaRef.current) {
            resultAreaRef.current.scrollTop = resultAreaRef.current.scrollHeight;
        }
    }, [output]);

    const handleShowHint = () => {
        const hints = [
            "Try using '../' to go up one directory level",
            "The passwd file is typically located at '/etc/passwd'",
            "You need to go up several directories to reach the root. Try '../../etc/passwd'",
            "Path: ../../etc/passwd - This should get you to the system root"
        ];

        if (hintsShown < hints.length) {
            alert(`💡 Hint ${hintsShown + 1}: ${hints[hintsShown]}`);
            setHintsShown(hintsShown + 1);
        } else {
            alert('🚫 No more hints available!');
        }
    };

    const handleReset = () => {
        setUrlInput('product1.jpg');
        setOutput('Challenge reset! Try again to find the /etc/passwd file.');
        setAttempts(0);
        setHintsShown(0);
        setSolved(false);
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
                className="relative z-10 pt-24 pb-12"
            >
                <div className="text-center py-8 pb-12 bg-black/30 backdrop-blur-md border-b-2 border-[#878e8b] relative">
                    <h1 className="text-5xl text-[#bad7ca] drop-shadow-[0_0_20px_rgba(0,255,136,0.8)] mb-2">CYBERDOX CTF</h1>
                    <p className="text-lg text-[#cccccc] opacity-90">Test your hacking skills by capture the flag challenges</p>
                </div>

                <div className="max-w-6xl mx-auto p-8">
                    <div className="bg-[#0d192b]/80 border border-[#e0eae5] rounded-xl p-8 mb-12 backdrop-blur-md shadow-[0_0_30px_rgba(0,255,136,0.2)]">
                        <h2 className="text-3xl text-[#cdded6] mb-4 text-center">Welcome, Bounty hunter!</h2>

                        <div className="mt-12">
                            <h2 className="text-3xl text-[#4da6ff] text-center mb-8 drop-shadow-[0_0_10px_rgba(77,166,255,0.5)]">Available Challenge</h2>
                            
                            {!challengeActive ? (
                                <div className="max-w-3xl mx-auto grid grid-cols-1 gap-8">
                                    <div className="bg-[#0d192b]/90 border border-[#b1c1ba] rounded-xl p-8 text-center transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_10px_30px_rgba(0,255,136,0.3)] hover:border-[#4da6ff]">
                                        <h3 className="text-2xl text-[#00ff88] mb-4">Path Traversal</h3>
                                        <p className="text-[#cccccc] mb-8 leading-relaxed">
                                            Exploit local file inclusion vulnerabilities to access sensitive files on the server.
                                        </p>
                                        <button 
                                            className="bg-gradient-to-br from-[#00ff88] to-[#00cc6a] text-black border-none py-3 px-8 rounded font-bold cursor-pointer transition-all duration-300 uppercase tracking-widest hover:-translate-y-0.5 hover:shadow-[0_8px_25px_rgba(0,255,136,0.4)]"
                                            onClick={() => setChallengeActive(true)}
                                        >
                                            Enter
                                        </button>
                                    </div>
                                </div>
                            ) : (
                                <div className="bg-[#0d192b]/95 border-2 border-[#adc2b8] rounded-xl p-8 mt-8 animate-[slideIn_0.5s_ease]">
                                    <h3 className="text-[#b9c1bd] mb-4 text-xl"> Path Traversal</h3>
                                    
                                    <div className="bg-[#ffc107]/10 border border-[#b6b3a8] rounded p-4 my-4 text-[#eae4d3]">
                                        <strong>Hint:</strong> The application loads images using a filename parameter. Use "../" to traverse up directories.
                                    </div>

                                    <div>
                                        <label className="text-[#d9dad9] block mb-2"> Image URL:</label>
                                        <input 
                                            type="text" 
                                            className="w-full p-3 bg-black/80 border-2 border-[#00ff88] rounded text-[#00ff88] font-mono text-base my-4 focus:outline-none focus:shadow-[0_0_15px_rgba(0,255,136,0.5)]" 
                                            placeholder="image.jpg" 
                                            value={urlInput}
                                            onChange={(e) => setUrlInput(e.target.value)}
                                        />
                                    </div>

                                    <div className="my-4 flex gap-2">
                                        <button className="bg-gradient-to-br from-[#4da6ff] to-[#0066cc] text-white py-3 px-6 rounded cursor-pointer transition-all hover:-translate-y-0.5 hover:shadow-[0_8px_25px_rgba(77,166,255,0.4)]" onClick={handleLoadImage}>Load Image</button>
                                        <button className="bg-gradient-to-br from-[#4da6ff] to-[#0066cc] text-white py-3 px-6 rounded cursor-pointer transition-all hover:-translate-y-0.5 hover:shadow-[0_8px_25px_rgba(77,166,255,0.4)]" onClick={handleShowHint}>Get Hint</button>
                                        <button className="bg-gradient-to-br from-[#4da6ff] to-[#0066cc] text-white py-3 px-6 rounded cursor-pointer transition-all hover:-translate-y-0.5 hover:shadow-[0_8px_25px_rgba(77,166,255,0.4)]" onClick={handleReset}>Reset</button>
                                    </div>

                                    <div className="bg-black border-2 border-[#00ff88] rounded p-4 mt-4 min-h-[200px] font-mono text-[#00ff88] whitespace-pre-wrap overflow-y-auto max-h-[400px]" ref={resultAreaRef}>
                                        {output}
                                    </div>

                                    {solved && (
                                        <div className="bg-[#28a745]/20 border-2 border-[#96b09c] rounded p-4 my-4 text-[#b0cdb7] text-center animate-pulse">
                                            🏆 CTF Challenge Solved! 🏆
                                        </div>
                                    )}
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </motion.div>
        </div>
    );
};

export default PathChallenge;
