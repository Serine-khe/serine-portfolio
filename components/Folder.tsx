"use client";

import React from 'react';
import { motion } from 'framer-motion';

interface FolderProps {
  color?: string;
  size?: number;
  className?: string;
  onClick?: () => void;
  itemCount?: number;
}

const darkenColor = (hex: string, percent: number): string => {
  let color = hex.startsWith('#') ? hex.slice(1) : hex;
  if (color.length === 3) {
    color = color
      .split('')
      .map(c => c + c)
      .join('');
  }
  const num = parseInt(color, 16);
  let r = (num >> 16) & 0xff;
  let g = (num >> 8) & 0xff;
  let b = num & 0xff;
  r = Math.max(0, Math.min(255, Math.floor(r * (1 - percent))));
  g = Math.max(0, Math.min(255, Math.floor(g * (1 - percent))));
  b = Math.max(0, Math.min(255, Math.floor(b * (1 - percent))));
  return '#' + ((1 << 24) + (r << 16) + (g << 8) + b).toString(16).padStart(6, '0').toUpperCase();
};

const Folder: React.FC<FolderProps> = ({ color = '#3843D0', size = 1, className = '', onClick, itemCount = 4 }) => {
  const folderBackColor = darkenColor(color, 0.08);
  const paper1 = darkenColor('#ffffff', 0.1);
  const paper2 = darkenColor('#ffffff', 0.05);
  const paper3 = '#ffffff';

  const folderStyle: React.CSSProperties = {
    '--folder-color': color,
    '--folder-back-color': folderBackColor,
    '--paper-1': paper1,
    '--paper-2': paper2,
    '--paper-3': paper3
  } as React.CSSProperties;

  return (
    <div style={{ transform: `scale(${size})` }} className={className}>
      <div
        className="group relative transition-all duration-200 ease-in cursor-pointer hover:-translate-y-2"
        style={folderStyle}
        onClick={onClick}
      >
        <div
          className="relative w-[100px] h-[80px] rounded-tl-none rounded-tr-[10px] rounded-br-[10px] rounded-bl-[10px]"
          style={{ backgroundColor: folderBackColor }}
        >
          <div
            className="absolute z-0 top-[-12px] left-0 w-[45px] h-[12px] rounded-tl-[8px] rounded-tr-[12px] rounded-bl-none rounded-br-none"
            style={{ backgroundColor: folderBackColor }}
          ></div>
          
          {Array.from({ length: itemCount }).map((_, i) => {
            // Give each paper a distinctive pop-out trajectory on hover
            const hoverTranslateY = -25 - (i * 12);
            const hoverRotate = (i % 2 === 0 ? -1 : 1) * (i * 3 + 2);
            
            return (
              <motion.div
                key={i}
                layoutId={`project-${i}`}
                layout
                className="absolute z-20 bottom-[10%] left-1/2 group-hover:[transform:translate(-50%,var(--hover-y))_rotate(var(--hover-rot))_scale(1.05)] transform -translate-x-1/2 transition-all duration-500 ease-out"
                style={{
                  '--hover-y': `${hoverTranslateY}px`,
                  '--hover-rot': `${hoverRotate}deg`,
                  width: `${85 - i * 5}%`,
                  height: `${90 - i * 5}%`,
                  backgroundColor: i === 0 ? paper1 : i === 1 ? paper2 : paper3,
                  borderRadius: '10px',
                  boxShadow: '0 -2px 10px rgba(0,0,0,0.1)'
                } as React.CSSProperties}
              />
            );
          })}

          <div
            className="absolute z-30 w-full h-full origin-bottom transition-all duration-300 ease-in-out group-hover:[transform:skew(15deg)_scaleY(0.7)_translateY(5px)]"
            style={{
              backgroundColor: color,
              borderRadius: '5px 10px 10px 10px',
            }}
          ></div>
          <div
            className="absolute z-30 w-full h-full origin-bottom transition-all duration-300 ease-in-out group-hover:[transform:skew(-15deg)_scaleY(0.6)]"
            style={{
              backgroundColor: color,
              borderRadius: '5px 10px 10px 10px',
            }}
          ></div>
        </div>
      </div>
    </div>
  );
};

export default Folder;
