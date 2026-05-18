import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import SQLChallenge from './pages/SQLChallenge';
import XSSChallenge from './pages/XSSChallenge';
import PathChallenge from './pages/PathChallenge';
import './index.css';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        {/* Legacy routes for backward compatibility */}
        <Route path="/SQL.html" element={<SQLChallenge />} />
        <Route path="/XSS.html" element={<XSSChallenge />} />
        <Route path="/path.html" element={<PathChallenge />} />
        
        {/* Clean routes */}
        <Route path="/sql" element={<SQLChallenge />} />
        <Route path="/xss" element={<XSSChallenge />} />
        <Route path="/path" element={<PathChallenge />} />
      </Routes>
    </Router>
  );
}

export default App;
