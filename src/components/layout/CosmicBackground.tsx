import React from 'react';

export const CosmicBackground: React.FC = () => {
  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {/* Subtle fine editorial architectural dot grid */}
      <div className="absolute inset-0 cosmic-grid opacity-80" />
      {/* Soft gradient edge vignette */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_90%_90%_at_50%_10%,transparent_50%,rgba(0,0,0,0.02)_100%)]" />
    </div>
  );
};
