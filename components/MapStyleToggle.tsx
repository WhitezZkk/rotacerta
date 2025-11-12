import React from 'react';
import { MapStyle } from '../types';

interface MapStyleToggleProps {
  styles: MapStyle[];
  activeStyle: MapStyle;
  onStyleChange: (style: MapStyle) => void;
}

const MapStyleToggle: React.FC<MapStyleToggleProps> = ({ styles, activeStyle, onStyleChange }) => {
  return (
    <div className="flex flex-col gap-2">
      {styles.map((style) => (
        <button
          key={style.name}
          onClick={() => onStyleChange(style)}
          className={`
            w-20 h-10 rounded-lg text-sm font-bold transition-all duration-200
            ${activeStyle.name === style.name
              ? 'bg-blue-500 text-white shadow-md scale-105'
              : 'bg-gray-800 bg-opacity-80 text-gray-300 hover:bg-gray-700'
            }
          `}
        >
          {style.name}
        </button>
      ))}
    </div>
  );
};

export default MapStyleToggle;
