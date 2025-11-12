import React from 'react';
import { Instruction } from '../types';
import {
  ArrowUpIcon, ArrowLeftIcon, ArrowRightIcon, TurnSlightLeftIcon,
  TurnSlightRightIcon, UTurnLeftIcon, DestinationIcon, XIcon
} from './Icons';

interface NavigationPanelProps {
  instruction: Instruction;
  onStop: () => void;
}

const instructionIcons: { [key in Instruction['icon']]: React.ReactNode } = {
  'straight': <ArrowUpIcon className="w-10 h-10" />,
  'left': <ArrowLeftIcon className="w-10 h-10" />,
  'right': <ArrowRightIcon className="w-10 h-10" />,
  'slight-left': <TurnSlightLeftIcon className="w-10 h-10" />,
  'slight-right': <TurnSlightRightIcon className="w-10 h-10" />,
  'uturn': <UTurnLeftIcon className="w-10 h-10" />,
  'destination': <DestinationIcon className="w-10 h-10" />
};

const NavigationPanel: React.FC<NavigationPanelProps> = ({ instruction, onStop }) => {
  return (
    <div className="bg-blue-600 text-white rounded-2xl shadow-2xl overflow-hidden animate-fade-in">
      <div className="p-4 flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <div className="flex-shrink-0">
            {instructionIcons[instruction.icon]}
          </div>
          <div>
            <p className="text-2xl font-bold">{instruction.text}</p>
            <p className="text-lg font-semibold text-blue-200">{instruction.distance}</p>
          </div>
        </div>
         <button onClick={onStop} className="bg-red-500 hover:bg-red-600 text-white font-bold py-2 px-2 rounded-full transition-colors duration-300">
           <XIcon className="w-6 h-6" />
        </button>
      </div>
       <style>
        {`
          @keyframes fade-in {
            from { opacity: 0; }
            to { opacity: 1; }
          }
          .animate-fade-in {
            animation: fade-in 0.5s ease-in-out;
          }
        `}
      </style>
    </div>
  );
};

export default NavigationPanel;
