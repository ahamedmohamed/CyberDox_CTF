import React, { useEffect, useState } from 'react';

const BinaryBackground = () => {
  const [lines, setLines] = useState([]);

  useEffect(() => {
    const generateBinaryStr = () => {
      let str = '';
      for (let i = 0; i < 100; i++) {
        str += Math.round(Math.random());
      }
      return str;
    };

    const newLines = Array(20).fill(0).map((_, i) => ({
      id: i,
      text: generateBinaryStr(),
      duration: Math.random() * 20 + 20, 
      delay: Math.random() * -20 
    }));
    
    setLines(newLines);
  }, []);

  return (
    <div className="absolute inset-0 z-0 overflow-hidden opacity-[0.15] pointer-events-none flex justify-around">
      {lines.map((line) => (
        <div 
          key={line.id} 
          className="text-[#4a5568] text-xl font-mono leading-none flex flex-col whitespace-nowrap animate-[matrix_20s_linear_infinite]"
          style={{
            animationDuration: `${line.duration}s`,
            animationDelay: `${line.delay}s`,
            writingMode: 'vertical-rl',
            textOrientation: 'upright',
          }}
        >
          {line.text}
        </div>
      ))}
    </div>
  );
};

export default BinaryBackground;
