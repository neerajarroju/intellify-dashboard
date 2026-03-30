import React, { useState, useEffect } from 'react';

// --- BACKGROUND PATTERN COMPONENT ---
const maskStyles = {
  'fade-edges': { WebkitMaskImage: 'radial-gradient(ellipse at center, black, transparent)', maskImage: 'radial-gradient(ellipse at center, black, transparent)' },
  'fade-center': { WebkitMaskImage: 'radial-gradient(ellipse at center, transparent, black 80%)', maskImage: 'radial-gradient(ellipse at center, transparent, black 80%)' },
  'fade-top': { WebkitMaskImage: 'linear-gradient(to bottom, transparent, black)', maskImage: 'linear-gradient(to bottom, transparent, black)' },
  'fade-bottom': { WebkitMaskImage: 'linear-gradient(to bottom, black, transparent)', maskImage: 'linear-gradient(to bottom, black, transparent)' },
  'none': {}
};

function getBgImage(variant, fill, size) {
  switch (variant) {
    case 'dots': return `radial-gradient(${fill} 1px, transparent 1px)`;
    case 'grid': return `linear-gradient(to right, ${fill} 1px, transparent 1px), linear-gradient(to bottom, ${fill} 1px, transparent 1px)`;
    case 'diagonal-stripes': return `repeating-linear-gradient(45deg, ${fill}, ${fill} 1px, transparent 1px, transparent ${size}px)`;
    case 'horizontal-lines': return `linear-gradient(to bottom, ${fill} 1px, transparent 1px)`;
    case 'vertical-lines': return `linear-gradient(to right, ${fill} 1px, transparent 1px)`;
    case 'checkerboard': return `linear-gradient(45deg, ${fill} 25%, transparent 25%), linear-gradient(-45deg, ${fill} 25%, transparent 25%), linear-gradient(45deg, transparent 75%, ${fill} 75%), linear-gradient(-45deg, transparent 75%, ${fill} 75%)`;
    default: return undefined;
  }
}

const BGPattern = ({ variant = 'grid', mask = 'none', size = 32, fill = '#e5e7eb', className = '', style = {}, ...props }) => {
  const bgSize = `${size}px ${size}px`;
  const backgroundImage = getBgImage(variant, fill, size);
  const currentMaskStyle = maskStyles[mask] || {};

  return (
    <div
      className={`absolute inset-0 z-0 size-full ${className}`}
      style={{
        backgroundImage,
        backgroundSize: bgSize,
        ...currentMaskStyle,
        ...style,
      }}
      {...props}
    />
  );
};

// --- STYLES ---
const fontStyles = `
  @import url('https://fonts.googleapis.com/css2?family=Caveat:wght@400;600;700&family=Titan+One&family=Inter:wght@400;500;600&display=swap');
  
  /* Applying the requested custom fonts with standard web fallbacks */
  .thesead-font { font-family: 'Thesead', 'Titan One', cursive; }
  .midable-font { font-family: 'Midable', 'Caveat', cursive; }
  .hand-drawn-font { font-family: 'Caveat', cursive; }
  .scribble-show-font { font-family: 'Scribble Show', 'Caveat', cursive; }
  .body-font { font-family: 'Inter', sans-serif; }
  
  .sketch-box {
    background: white;
    border: 3px solid #1f2937;
    border-radius: 12px 255px 15px 225px / 255px 15px 225px 15px;
    box-shadow: 6px 6px 0px #1f2937;
    transition: all 0.2s ease-in-out;
  }
  
  .sketch-box:hover {
    transform: translateY(-4px) rotate(-1deg);
    box-shadow: 10px 10px 0px #1f2937;
  }
`;

// --- MAIN APP COMPONENTS ---

export default function Intellify() {
  const [showSplash, setShowSplash] = useState(true);

  // Splash Screen Timer
  useEffect(() => {
    const timer = setTimeout(() => {
      setShowSplash(false);
    }, 2000);
    return () => clearTimeout(timer);
  }, []);

  // Initial Views (Splash & Dashboard)
  return (
    <div className="min-h-screen bg-white text-gray-900 relative overflow-hidden flex flex-col items-center">
      <style>{fontStyles}</style>
      
      {/* Background Pattern implementation */}
      <BGPattern variant="grid" mask="fade-center" fill="#e5e7eb" size={32} className="opacity-80 fixed" />

      {/* Splash Screen Overlay - Changed to fixed so it centers relative to the window viewport */}
      <div 
        className={`fixed inset-0 z-50 flex flex-col items-center justify-center transition-opacity duration-1000 ease-in-out bg-white ${
          showSplash ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
      >
        <BGPattern variant="grid" mask="fade-center" fill="#e5e7eb" size={32} className="opacity-80 z-0" />
        <h1 className="thesead-font text-6xl md:text-8xl tracking-widest text-gray-900 mb-6 z-10">
          INTELLIFY
        </h1>
        <p className="midable-font text-4xl text-gray-700 font-medium z-10">
          Empowering Students With Smart Learning Tools
        </p>
      </div>

      {/* Main Dashboard */}
      <div className={`w-full max-w-5xl px-8 py-16 flex flex-col items-center transition-opacity duration-1000 delay-500 z-10 ${showSplash ? 'opacity-0' : 'opacity-100'}`}>
        
        <h1 className="thesead-font text-5xl tracking-widest mb-20 text-center text-gray-900">
          INTELLIFY
        </h1>

        <div className="w-full flex flex-col space-y-24 pb-16">
          
          {/* Feature 1: Digitize Text (Placeholder link for now) */}
          <div className="flex items-center justify-between w-full group">
            <a 
              href="https://text-humanizer-and-digitizer.vercel.app/" 
              target="_blank" 
              rel="noopener noreferrer"
              className="sketch-box w-72 h-48 bg-white flex items-center justify-center p-6 cursor-pointer z-10 no-underline text-inherit"
            >
              <span className="scribble-show-font text-3xl font-bold text-center leading-tight text-gray-800">
                DIGITIZE AND<br/>HUMANIZE TEXT
              </span>
            </a>
            
            <div className="flex-1 relative h-24 mx-4">
              {/* Smooth wavy arrow */}
              <svg className="absolute inset-0 w-full h-full" preserveAspectRatio="none" viewBox="0 0 200 100">
                <path d="M 10 50 Q 50 20, 95 50 T 180 50 M 180 50 L 165 40 M 180 50 L 165 60" fill="none" stroke="#f59e0b" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"
                      className="opacity-70 group-hover:opacity-100 transition-opacity duration-300"/>
              </svg>
            </div>
            
            <div className="w-72 hand-drawn-font text-2xl group-hover:text-amber-600 transition-colors duration-300">
              <h3 className="font-bold text-3xl uppercase underline decoration-2 underline-offset-4 mb-3">About the project</h3>
              <ul className="list-disc pl-6 space-y-2 text-[1.4rem] leading-tight text-gray-700 group-hover:text-amber-700">
                <li>OCR Text Extraction</li>
                <li>Realistic Handwriting Generation</li>
                <li>Document Pre-processing</li>
                <li>Stochastic Rendering Engine</li>
              </ul>
            </div>
          </div>

          {/* Feature 2: AI Resume */}
          <div className="flex items-center justify-between w-full group flex-row-reverse">
            <a 
              href="https://ai-resume-analyser-sooty.vercel.app/" 
              target="_blank" 
              rel="noopener noreferrer"
              className="sketch-box w-72 h-48 bg-white flex items-center justify-center p-6 cursor-pointer z-10 no-underline text-inherit"
            >
              <span className="scribble-show-font text-3xl font-bold text-center leading-tight text-gray-800">
                AI RESUME<br/>AND PORTFOLIO<br/>BUILDER
              </span>
            </a>
            
            <div className="flex-1 relative h-24 mx-4">
              <svg className="absolute inset-0 w-full h-full transform scale-x-[-1]" preserveAspectRatio="none" viewBox="0 0 200 100">
                <path d="M 10 50 Q 50 20, 95 50 T 180 50 M 180 50 L 165 40 M 180 50 L 165 60" fill="none" stroke="#3b82f6" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" 
                      className="opacity-70 group-hover:opacity-100 transition-opacity duration-300"/>
              </svg>
            </div>
            
            <div className="w-72 hand-drawn-font text-2xl group-hover:text-blue-600 transition-colors duration-300 pr-2">
              <h3 className="font-bold text-3xl uppercase underline decoration-2 underline-offset-4 mb-3 text-right">About the project</h3>
              <ul className="list-disc pl-6 space-y-2 text-[1.4rem] leading-tight text-gray-700 group-hover:text-blue-700" dir="rtl">
                <li className="text-right">ATS score estimation</li>
                <li className="text-right">Dynamic portfolio sites</li>
                <li className="text-right">Tailored cover letters</li>
                <li className="text-right">Behavioral interview prep</li>
              </ul>
            </div>
          </div>

          {/* Feature 3: Mini Board */}
          <div className="flex items-center justify-between w-full group">
            <a 
              href="https://intellify-board.vercel.app/" 
              target="_blank" 
              rel="noopener noreferrer"
              className="sketch-box w-72 h-48 bg-white flex items-center justify-center p-6 cursor-pointer z-10 no-underline text-inherit"
            >
              <span className="scribble-show-font text-3xl font-bold text-center leading-tight text-gray-800">
                MINI BOARD
              </span>
            </a>
            
            <div className="flex-1 relative h-24 mx-4">
              <svg className="absolute inset-0 w-full h-full" preserveAspectRatio="none" viewBox="0 0 200 100">
                <path d="M 10 50 Q 50 20, 95 50 T 180 50 M 180 50 L 165 40 M 180 50 L 165 60" fill="none" stroke="#8b5cf6" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"
                      className="opacity-70 group-hover:opacity-100 transition-opacity duration-300"/>
              </svg>
            </div>
            
            <div className="w-72 hand-drawn-font text-2xl group-hover:text-purple-600 transition-colors duration-300">
              <h3 className="font-bold text-3xl uppercase underline decoration-2 underline-offset-4 mb-3">About Mini Board</h3>
              <ul className="list-disc pl-6 space-y-2 text-[1.4rem] leading-tight text-gray-700 group-hover:text-purple-700">
                <li>Infinite Zoom Canvas</li>
                <li>Floating Window Mode</li>
                <li>Interactive Sticky Notes</li>
                <li>Seamless PDF Export</li>
              </ul>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}