import React from 'react';

export const Logo: React.FC<{ className?: string }> = ({ className = "w-8 h-8" }) => {
  // Geometric parameters for the Moon White Studio Logo
  const center = 50;
  const petalCount = 8;
  const rOuter = 48; // Tip of petal
  const rValley = 38; // Valley of petal
  
  // Starburst logic
  // The user's image has a point at the petal tip and a point at the petal valley.
  // 8 petals * 2 points per petal = 16 points.
  const starPoints = 16; 
  const rStarOuter = 28; // Tips of the star
  const rStarInner = 18; // Valleys of the star
  
  const rCenterCircle = 12;

  // Function to generate the flower petal path (Rounded 8 petals)
  const createFlowerPath = () => {
    let d = "";
    const angleStep = (Math.PI * 2) / petalCount;

    for (let i = 0; i < petalCount; i++) {
      const theta = i * angleStep;
      const thetaNext = (i + 1) * angleStep;
      const thetaMid = theta + angleStep / 2;

      // Petal Valley Start
      const xValley1 = center + rValley * Math.cos(theta);
      const yValley1 = center + rValley * Math.sin(theta);
      
      // Petal Tip
      const xTip = center + rOuter * Math.cos(thetaMid);
      const yTip = center + rOuter * Math.sin(thetaMid);
      
      // Control points for rounded petals
      const cpOffset = 0.25; 
      const xCp1 = center + rOuter * Math.cos(theta + angleStep * cpOffset);
      const yCp1 = center + rOuter * Math.sin(theta + angleStep * cpOffset);
      
      const xCp2 = center + rOuter * Math.cos(thetaNext - angleStep * cpOffset);
      const yCp2 = center + rOuter * Math.sin(thetaNext - angleStep * cpOffset);

      if (i === 0) {
        d += `M ${xValley1} ${yValley1}`;
      }
      
      d += ` Q ${xCp1} ${yCp1} ${xTip} ${yTip}`;
      d += ` Q ${xCp2} ${yCp2} ${center + rValley * Math.cos(thetaNext)} ${center + rValley * Math.sin(thetaNext)}`;
    }
    d += " Z";
    return d;
  };

  // Function to generate the inner 16-point star path (cutout)
  const createStarPath = () => {
    let d = "";
    const angleStep = (Math.PI * 2) / starPoints;
    
    // We want the star points to align with the flower logic.
    // Flower valley is at angle 0. Flower tip is at angle (2PI/16).
    // So star tips should be at k * (2PI/16).
    
    for (let i = 0; i < starPoints; i++) {
      const theta = i * angleStep;
      const thetaNext = (i + 1) * angleStep;
      const thetaMid = theta + angleStep / 2;

      // Tip
      const xTip = center + rStarOuter * Math.cos(theta);
      const yTip = center + rStarOuter * Math.sin(theta);

      // Valley
      const xValley = center + rStarInner * Math.cos(thetaMid);
      const yValley = center + rStarInner * Math.sin(thetaMid);

      if (i === 0) {
         d += `M ${xTip} ${yTip}`;
      } else {
         d += ` L ${xTip} ${yTip}`;
      }
      d += ` L ${xValley} ${yValley}`;
    }
    d += " Z";
    return d;
  };

  return (
    <svg 
      viewBox="0 0 100 100" 
      className={className} 
      fill="currentColor" 
      xmlns="http://www.w3.org/2000/svg"
      aria-label="Proselife Logo"
    >
      <mask id="logo-mask">
        {/* White base = Show everything */}
        <rect x="0" y="0" width="100" height="100" fill="white" />
        
        {/* Black Star = Hide (Cutout) */}
        <path d={createStarPath()} fill="black" />
        
        {/* White Circle = Show (Restore center) */}
        <circle cx="50" cy="50" r={rCenterCircle} fill="white" />
      </mask>
      
      {/* 
        Draw the main flower shape, apply mask to create the star hole and center dot.
      */}
      <path d={createFlowerPath()} mask="url(#logo-mask)" />
    </svg>
  );
};