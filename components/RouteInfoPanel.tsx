import React from 'react';
import { Route } from '../types';
import { ClockIcon, RouteIcon, XIcon } from './Icons';

interface RouteInfoPanelProps {
  route: Route;
  onStart: () => void;
  onCancel: () => void;
}

const RouteInfoPanel: React.FC<RouteInfoPanelProps> = ({ route, onStart, onCancel }) => {
  return (
    <div className="bg-gray-800 bg-opacity-90 border border-gray-700 rounded-2xl shadow-2xl p-4 animate-slide-up">
      <div className="flex justify-between items-start">
        <div>
          <h2 className="text-lg font-bold text-white">{route.destinationName}</h2>
          <p className="text-sm text-gray-400">{route.destinationAddress}</p>
          <div className="flex items-center space-x-4 mt-2 text-gray-300">
            <div className="flex items-center space-x-1">
              <ClockIcon className="w-5 h-5 text-blue-400" />
              <span className="font-semibold">{route.eta}</span>
            </div>
            <div className="flex items-center space-x-1">
              <RouteIcon className="w-5 h-5 text-blue-400" />
              <span className="font-semibold">{route.distance}</span>
            </div>
          </div>
        </div>
        <button onClick={onCancel} className="p-1 text-gray-400 hover:text-white flex-shrink-0 ml-2">
          <XIcon className="w-6 h-6" />
        </button>
      </div>

      <button
        onClick={onStart}
        className="w-full mt-4 bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-4 rounded-full transition-colors duration-300 shadow-lg"
      >
        Iniciar Rota
      </button>
      <style>
        {`
          @keyframes slide-up {
            from { transform: translateY(100%); opacity: 0; }
            to { transform: translateY(0); opacity: 1; }
          }
          .animate-slide-up {
            animation: slide-up 0.5s cubic-bezier(0.25, 0.46, 0.45, 0.94) both;
          }
        `}
      </style>
    </div>
  );
};

export default RouteInfoPanel;
