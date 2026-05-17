'use client';

import { BusLine } from '../types';

interface FakeMapProps {
  busLines: BusLine[];
  selectedLine: BusLine | null;
  onSelectLine: (line: BusLine | null) => void;
}

export default function FakeMap({ busLines, selectedLine, onSelectLine }: FakeMapProps) {
  return (
    <div className="relative w-full h-full bg-slate-100 overflow-hidden">
      {/* Grid pattern simulating map */}
      <div 
        className="absolute inset-0 opacity-30"
        style={{
          backgroundImage: `
            linear-gradient(to right, #cbd5e1 1px, transparent 1px),
            linear-gradient(to bottom, #cbd5e1 1px, transparent 1px)
          `,
          backgroundSize: '40px 40px'
        }}
      />
      
      {/* Water bodies simulation */}
      <div className="absolute top-1/4 left-0 w-1/3 h-1/4 bg-sky-200/40 rounded-full blur-xl" />
      <div className="absolute bottom-1/3 right-0 w-1/4 h-1/3 bg-sky-300/30 rounded-full blur-xl" />
      
      {/* Main roads */}
      <div className="absolute top-1/2 left-0 right-0 h-3 bg-gray-300 transform -rotate-6" />
      <div className="absolute top-0 bottom-0 left-1/3 w-2 bg-gray-300 transform rotate-12" />
      <div className="absolute top-0 bottom-0 right-1/4 w-2 bg-gray-300" />
      
      {/* User location marker */}
      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-10">
        <div className="relative">
          <div className="absolute -inset-4 bg-blue-500/30 rounded-full animate-ping" />
          <div className="w-4 h-4 bg-blue-600 rounded-full border-2 border-white shadow-lg relative z-10" />
        </div>
        <div className="absolute top-6 left-1/2 transform -translate-x-1/2 whitespace-nowrap">
          <span className="bg-white/90 backdrop-blur-sm px-2 py-1 rounded text-xs font-medium text-gray-700 shadow">
            Tu ubicación
          </span>
          <span className="block text-xs text-gray-500 mt-0.5">Barranqueras</span>
        </div>
      </div>
      
      {/* Bus markers */}
      {busLines.map((line, index) => {
        const angle = (index / busLines.length) * 360;
        const distance = 120;
        const x = Math.cos((angle * Math.PI) / 180) * distance;
        const y = Math.sin((angle * Math.PI) / 180) * distance;
        
        return (
          <button
            key={line.id}
            onClick={() => onSelectLine(selectedLine?.id === line.id ? null : line)}
            className={`absolute transform -translate-x-1/2 -translate-y-1/2 transition-all duration-300 hover:scale-110 focus:outline-none focus:ring-2 focus:ring-sky-400 focus:ring-offset-2 rounded-full ${
              selectedLine?.id === line.id ? 'scale-125 z-20' : 'z-10'
            }`}
            style={{
              left: `calc(50% + ${x}px)`,
              top: `calc(50% + ${y}px)`
            }}
          >
            <div className="relative">
              <div className={`w-12 h-12 ${line.color} rounded-full flex items-center justify-center shadow-lg border-2 border-white`}>
                <span className="text-white font-bold text-sm">{line.id}</span>
              </div>
              {line.status === 'Demorado' && (
                <div className="absolute -top-1 -right-1 w-4 h-4 bg-orange-500 rounded-full border-2 border-white" />
              )}
              {line.status === 'Normal' && (
                <div className="absolute -top-1 -right-1 w-4 h-4 bg-green-500 rounded-full border-2 border-white" />
              )}
            </div>
          </button>
        );
      })}
      
      {/* Map controls */}
      <div className="absolute bottom-4 right-4 flex flex-col space-y-2">
        <button className="w-10 h-10 bg-white rounded-lg shadow-lg flex items-center justify-center text-gray-600 hover:bg-gray-50 transition-colors">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
          </svg>
        </button>
        <button className="w-10 h-10 bg-white rounded-lg shadow-lg flex items-center justify-center text-gray-600 hover:bg-gray-50 transition-colors">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 12H4" />
          </svg>
        </button>
      </div>
      
      {/* Map info */}
      <div className="absolute bottom-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-2 rounded-lg shadow">
        <p className="text-xs text-gray-500">Gran Resistencia, Chaco</p>
        <p className="text-xs text-gray-400">Vista simulada</p>
      </div>
    </div>
  );
}
