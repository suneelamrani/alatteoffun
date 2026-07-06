import React from 'react';

const PriceBadge = ({ price, color }) => {
  return (
    <div className="absolute -top-14 left-1/2 transform -translate-x-1/2 w-[120px] h-[120px] flex items-center justify-center filter drop-shadow-sm">
      <svg viewBox="0 0 100 100" className="absolute inset-0 w-full h-full">
        <circle cx="50" cy="50" r="40" fill={color} />
        {Array.from({ length: 16 }).map((_, i) => {
          const angle = (i * 360) / 16;
          const rad = (angle * Math.PI) / 180;
          const x = 50 + 40 * Math.cos(rad);
          const y = 50 + 40 * Math.sin(rad);
          return <circle key={i} cx={x} cy={y} r="10" fill={color} />;
        })}
      </svg>
      <div className="relative z-10 flex flex-col items-center justify-center text-[#7BAE74] font-bold text-xl uppercase leading-tight text-center mt-1">
        <span>ONLY</span>
        <span>{price}</span>
      </div>
    </div>
  );
};

export default PriceBadge;
