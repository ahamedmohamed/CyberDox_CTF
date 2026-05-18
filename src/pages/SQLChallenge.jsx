import React, { useState } from 'react';
import { motion } from 'framer-motion';
import CustomCursor from '../components/CustomCursor';
import ParticleNetwork from '../components/ParticleNetwork';
import Navbar from '../components/Navbar';
import './SQLChallenge.css';

const SQLChallenge = () => {
    const [username, setUsername] = useState('admin');
    const [password, setPassword] = useState('');
    const [showHint, setShowHint] = useState(false);
    const [activeTab, setActiveTab] = useState('result');
    const [resultData, setResultData] = useState(null);

    const users = [
        {id: 1, username: 'admin45', password: 'admin45', email: 'admin45@gmail.com'},
        {id: 2, username: 'james', password: 'password', email: 'james@gamil.com'},
        {id: 3, username: 'steve', password: 'password123', email: 'steve@gmail.com'},
        {id: 4, username: 'micheal', password: 'michael123', email: 'micheal@gmail.com'}
    ];

    const handleReset = () => {
        setUsername('admin');
        setPassword('');
        setResultData(null);
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        
        let query = `SELECT * FROM users WHERE username = '${username}' AND password = '${password}'`;
        
        const injectionPatterns = [
            {pattern: /OR '1'='1/i, explanation: "The condition '1'='1' is always true, bypassing authentication"},
            {pattern: /OR 1=1/i, explanation: "The condition 1=1 is always true, bypassing authentication"},
            {pattern: /' OR '/i, explanation: "The OR operator allows bypassing the original condition"},
            {pattern: /--/, explanation: "The double hyphen comments out the rest of the query"},
            {pattern: /UNION SELECT/i, explanation: "UNION allows combining results from multiple queries"},
            {pattern: /';? SELECT/i, explanation: "Terminating the original query and adding a new one"}
        ];
        
        let detectedInjection = null;
        let isInjection = injectionPatterns.some(injection => {
            if (injection.pattern.test(username) || injection.pattern.test(password)) {
                detectedInjection = injection;
                return true;
            }
            return false;
        });

        setActiveTab('result');
        setResultData({
            query,
            isInjection,
            detectedInjection,
            username,
            password
        });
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
                className="relative z-10 pt-24 pb-12 sql-page"
            >
            <div className="container">
                <div className="header">
                    <h1>CYBERDOX CTF: SQL Injection Challenge</h1>
                    <div className="learning-objectives">
                        <p><strong>Learning Objectives:</strong></p>
                        <ul>
                            <li>Understand how SQL injection attacks work</li>
                            <li>Identify vulnerable code patterns</li>
                            <li>Learn prevention techniques</li>
                            <li>Practice ethical hacking in a safe environment</li>
                        </ul>
                    </div>
                </div>
                
                <div className="content">
                    <div className="login-form">
                        <h2>User Login</h2>
                        <p>Enter your credentials:</p>
                        
                        <form onSubmit={handleSubmit}>
                            <div className="form-group">
                                <label>Username:</label>
                                <input 
                                    type="text" 
                                    placeholder="Enter username" 
                                    required 
                                    value={username}
                                    onChange={e => setUsername(e.target.value)}
                                />
                            </div>
                            
                            <div className="form-group">
                                <label>Password:</label>
                                <input 
                                    type="password" 
                                    placeholder="Enter password" 
                                    value={password}
                                    onChange={e => setPassword(e.target.value)}
                                />
                            </div>
                            
                            <button type="submit">Submit</button>
                            <button type="button" className="reset-btn" onClick={handleReset}>Cancel</button>
                        </form>
                        
                        <div className="hint">
                            <h3>Need a Hint?</h3>
                            <p>Try entering: <code>admin' OR '1'='1</code> as the username and anything as the password</p>
                            <span className="hint-toggle" onClick={() => setShowHint(!showHint)}>
                                {showHint ? 'Hide Examples' : 'Show More Examples'}
                            </span>
                            {showHint && (
                                <div className="hint-content">
                                    <p>Other SQL injection examples:</p>
                                    <ul>
                                        <li><code>' OR 1=1 --</code> (with empty password)</li>
                                        <li><code>admin' --</code> (with empty password)</li>
                                        <li><code>' UNION SELECT username, password FROM users --</code></li>
                                        <li><code>' OR 'a'='a</code></li>
                                        <li><code>'; DROP TABLE users; --</code> (would be dangerous in a real system)</li>
                                    </ul>
                                </div>
                            )}
                        </div>
                    </div>
                    
                    <div className="result">
                        <h2>Login Result</h2>
                        <p>Submit the form to see the simulated SQL injection result</p>
                        
                        <div className="tabs">
                            <div className={`tab ${activeTab === 'result' ? 'active' : ''}`} onClick={() => setActiveTab('result')}>Result</div>
                            <div className={`tab ${activeTab === 'sql' ? 'active' : ''}`} onClick={() => setActiveTab('sql')}>SQL Query</div>
                            <div className={`tab ${activeTab === 'backend' ? 'active' : ''}`} onClick={() => setActiveTab('backend')}>Backend Code</div>
                            <div className={`tab ${activeTab === 'prevention' ? 'active' : ''}`} onClick={() => setActiveTab('prevention')}>Prevention</div>
                        </div>
                        
                        {activeTab === 'result' && (
                            <div className="result-content">
                                {!resultData ? (
                                    <p>No submission yet. Try entering credentials and clicking Submit.</p>
                                ) : (
                                    resultData.isInjection ? (
                                        <>
                                            <div className="response">
                                                <p className="vulnerable">SQL Injection Detected!</p>
                                                <p>Your input: <strong>{resultData.username}</strong> / <strong>{resultData.password}</strong></p>
                                                <p>The application is vulnerable to SQL injection attacks.</p>
                                            </div>
                                            <div className="injection-explanation">
                                                <h4>How This Injection Works:</h4>
                                                <p>{resultData.detectedInjection.explanation}</p>
                                            </div>
                                            <p className="success">Simulated login successful (bypassed authentication)</p>
                                            <p>The malicious input altered the SQL query to bypass authentication.</p>
                                            <div className="flag">CTF Flag: SQLi_ByP4ss_Succ3ss</div>
                                            <h3>All Users from Database:</h3>
                                            <table className="user-table">
                                                <thead>
                                                    <tr>
                                                        <th>ID</th>
                                                        <th>Username</th>
                                                        <th>Password</th>
                                                        <th>Email</th>
                                                    </tr>
                                                </thead>
                                                <tbody>
                                                    {users.map(user => (
                                                        <tr key={user.id}>
                                                            <td>{user.id}</td>
                                                            <td>{user.username}</td>
                                                            <td>{user.password}</td>
                                                            <td>{user.email}</td>
                                                        </tr>
                                                    ))}
                                                </tbody>
                                            </table>
                                        </>
                                    ) : (
                                        (resultData.username === 'admin45' && resultData.password === 'admin45') ||
                                        (resultData.username === 'james' && resultData.password === 'password') ||
                                        (resultData.username === 'steve' && resultData.password === 'password123') ? (
                                            <>
                                                <div className="response">
                                                    <p className="success">Login successful!</p>
                                                    <p>Valid credentials provided.</p>
                                                </div>
                                                <p>Welcome back, {resultData.username}!</p>
                                            </>
                                        ) : (
                                            <>
                                                <div className="response">
                                                    <p className="vulnerable">Login failed!</p>
                                                    <p>Invalid credentials provided.</p>
                                                </div>
                                                <p>Try using SQL injection to bypass authentication.</p>
                                                <p>Hint: Use <code>admin' OR '1'='1</code> as the username and anything as the password</p>
                                            </>
                                        )
                                    )
                                )}
                            </div>
                        )}

                        {activeTab === 'sql' && (
                            <div className="result-content">
                                <p>The simulated SQL query would look like:</p>
                                <div className="sql-code">
                                    {resultData ? resultData.query : "SELECT * FROM users WHERE username = '[username]' AND password = '[password]'"}
                                </div>
                            </div>
                        )}

                        {activeTab === 'backend' && (
                            <div className="result-content">
                                <h3>Simulated Backend Code (Node.js)</h3>
                                <div className="code-block">
                                    <pre>{`// VULNERABLE CODE - DO NOT USE IN PRODUCTION
app.post('/login', (req, res) => {
  const username = req.body.username;
  const password = req.body.password;

  // UNSAFE: Directly concatenating user input into SQL query
  const query = \`SELECT * FROM users WHERE username = '\${username}' AND password = '\${password}'\`;

  db.query(query, (err, results) => {
    if (err) throw err;
    
    if (results.length > 0) {
      // Login successful
      res.send('Welcome ' + results[0].username);
    } else {
      // Login failed
      res.status(401).send('Invalid credentials');
    }
  });
});`}</pre>
                                </div>
                                
                                <h3>Secure Alternative (Using Parameterized Queries)</h3>
                                <div className="code-block">
                                    <pre>{`// SECURE CODE - USE THIS APPROACH
app.post('/login', (req, res) => {
  const username = req.body.username;
  const password = req.body.password;

  // SAFE: Using parameterized queries
  const query = 'SELECT * FROM users WHERE username = ? AND password = ?';

  db.query(query, [username, password], (err, results) => {
    if (err) throw err;
    
    if (results.length > 0) {
      // Login successful
      res.send('Welcome ' + results[0].username);
    } else {
      // Login failed
      res.status(401).send('Invalid credentials');
    }
  });
});`}</pre>
                                </div>
                            </div>
                        )}

                        {activeTab === 'prevention' && (
                            <div className="result-content">
                                <h3>How to Prevent SQL Injection</h3>
                                
                                <div className="prevention-card">
                                    <h4>Use Prepared Statements</h4>
                                    <p>Parameterized queries ensure that user input is treated as data, not executable code.</p>
                                </div>
                                
                                <div className="prevention-card">
                                    <h4>Input Validation</h4>
                                    <p>Validate all user inputs against a whitelist of acceptable values.</p>
                                </div>
                                
                                <div className="prevention-card">
                                    <h4>Principle of Least Privilege</h4>
                                    <p>Database users should have the minimum permissions needed.</p>
                                </div>
                                
                                <div className="prevention-card">
                                    <h4>Stored Procedures</h4>
                                    <p>Use stored procedures with validation to encapsulate database operations.</p>
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </div>
            </motion.div>
        </div>
    );
};

export default SQLChallenge;
