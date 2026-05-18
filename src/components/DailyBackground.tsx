import React from 'react';
import { getSeasonForMonth, generateGradientColors } from '../utils/colorUtils';

interface DailyBackgroundProps {
  date: string;
  photoUrl: string;
  children: React.ReactNode;
}

const DailyBackground: React.FC<DailyBackgroundProps> = ({ date, photoUrl, children }) => {
  const month = parseInt(date.split('-')[1]);
  const season = getSeasonForMonth(month);
  const gradientColors = generateGradientColors(date, season);

  return (
    <div
      className="daily-background-container"
      style={{
        position: 'relative',
        minHeight: '100vh',
        backgroundImage: `url(${photoUrl})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundAttachment: 'fixed', // Ensure background is fixed
        color: '#000000', // Default text color
        fontFamily: '"KaiTi", "楷体", serif',
        padding: '20px',
        overflow: 'auto',
        zIndex: 0 // Ensure container has proper z-index
      }}
    >
      {/* Debug: Show if photo is loading */}
      <div style={{ position: 'absolute', top: 10, left: 10, color: 'white', zIndex: 3, fontSize: '12px' }}>
        Photo: {photoUrl}
      </div>

      {/* Overlay for softening the background image and ensuring text readability */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          background: `linear-gradient(135deg, ${gradientColors.primary} 0%, ${gradientColors.secondary} 100%)`,
          opacity: 0.5, // Adjust transparency to ensure text is readable while keeping the photo visible
          zIndex: 1,
          pointerEvents: 'none' // Allow clicks to pass through overlay
        }}
      ></div>

      {/* Content container */}
      <div style={{ position: 'relative', zIndex: 2 }}>
        {children}
      </div>
    </div>
  );
};

export default DailyBackground;