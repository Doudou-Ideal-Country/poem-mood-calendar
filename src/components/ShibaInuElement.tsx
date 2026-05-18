import React from 'react';

interface ShibaInuProps {
  size?: number;
  position?: 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right' | 'center';
  opacity?: number;
}

// SVG for a white Shiba Inu element
const ShibaInu: React.FC<ShibaInuProps> = ({ 
  size = 100, 
  position = 'top-right', 
  opacity = 0.1 
}) => {
  // Determine position based on prop
  const getPositionStyle = () => {
    switch(position) {
      case 'top-left':
        return { top: '20px', left: '20px' };
      case 'top-right':
        return { top: '20px', right: '20px' };
      case 'bottom-left':
        return { bottom: '20px', left: '20px' };
      case 'bottom-right':
        return { bottom: '20px', right: '20px' };
      case 'center':
        return { top: '50%', left: '50%', transform: 'translate(-50%, -50%)' };
      default:
        return { top: '20px', right: '20px' };
    }
  };

  return (
    <div 
      className="shiba-inu-element"
      style={{
        position: 'absolute',
        ...getPositionStyle(),
        opacity: opacity,
        zIndex: 1,
        pointerEvents: 'none' // Allow clicks to pass through
      }}
    >
      <svg 
        width={size} 
        height={size} 
        viewBox="0 0 100 100" 
        fill="none" 
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* White Shiba Inu outline */}
        <path 
          d="M50 15C55 10 65 10 70 15C75 20 75 30 70 35C65 40 55 40 50 35C45 40 35 40 30 35C25 30 25 20 30 15C35 10 45 10 50 15Z" 
          fill="white" 
          stroke="#ccc" 
          strokeWidth="1"
        />
        <path 
          d="M35 25C35 25 30 20 30 15C30 10 35 10 35 15" 
          fill="white" 
          stroke="#ccc" 
          strokeWidth="1"
        />
        <path 
          d="M65 25C65 25 70 20 70 15C70 10 65 10 65 15" 
          fill="white" 
          stroke="#ccc" 
          strokeWidth="1"
        />
        <path 
          d="M40 40C40 40 45 45 50 40C55 45 60 40 60 40" 
          fill="none" 
          stroke="#ccc" 
          strokeWidth="1"
        />
        <circle cx="43" cy="35" r="2" fill="#333" />
        <circle cx="57" cy="35" r="2" fill="#333" />
        <path 
          d="M45 50C45 50 50 55 55 50" 
          fill="none" 
          stroke="#ccc" 
          strokeWidth="1"
        />
      </svg>
    </div>
  );
};

export default ShibaInu;