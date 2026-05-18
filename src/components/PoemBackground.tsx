import React from 'react';

interface PoemBackgroundProps {
  text: string;
  opacity?: number;
}

const PoemBackground: React.FC<PoemBackgroundProps> = ({ 
  text, 
  opacity = 0.05 
}) => {
  return (
    <div 
      className="poem-background"
      style={{
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 0,
        pointerEvents: 'none', // Allow clicks to pass through
        overflow: 'hidden'
      }}
    >
      <div 
        style={{
          fontSize: '4rem',
          fontWeight: 'bold',
          color: 'white',
          opacity: opacity,
          textAlign: 'center',
          transform: 'rotate(-15deg)',
          fontFamily: 'serif'
        }}
      >
        {text}
      </div>
    </div>
  );
};

export default PoemBackground;