'use client';

import { useState, useRef, useEffect } from 'react';
import FakeMap from '../FakeMap';
import BusLineDetail from '../BusLineDetail';
import { BusLine } from '@/types';
import { busLines } from '@/data/mockData';

interface MapViewProps {
  initialSelectedLineId?: string | null;
  isPremium: boolean;
  onOpenPremium: () => void;
}

export default function MapView({ initialSelectedLineId, isPremium, onOpenPremium }: MapViewProps) {
  const [selectedLine, setSelectedLine] = useState<BusLine | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [showReportModal, setShowReportModal] = useState(false);
  const [showDropdown, setShowDropdown] = useState(false);
  const [highlightedIndex, setHighlightedIndex] = useState(-1);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const searchSuggestions = [
    { id: '102', label: 'Línea 102 - Chaco Corrientes', company: 'Chaco Corrientes' },
    { id: '107', label: 'Línea 107 - B° San Pedro Pescador', company: 'El Chaqueño' },
    { id: '104', label: 'Línea 104 - Barberán', company: 'Nuestra Señora de la Nube' },
    { id: '105', label: 'Línea 105 - Plaza 25 de Mayo', company: 'Nuestra Señora de la Nube' },
    { id: '110', label: 'Línea 110 - Shopping del Sol', company: 'Chaco Corrientes' },
  ];

  // Filtrar sugerencias según el input
  const filteredSuggestions = searchQuery
    ? searchSuggestions.filter(s => 
        s.label.toLowerCase().includes(searchQuery.toLowerCase()) ||
        s.company.toLowerCase().includes(searchQuery.toLowerCase())
      )
    : searchSuggestions;

  // Cerrar dropdown al hacer click fuera
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setShowDropdown(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Seleccionar línea inicial si se proporciona
  useEffect(() => {
    if (initialSelectedLineId) {
      const line = busLines.find(l => l.id === initialSelectedLineId);
      if (line) {
        setSelectedLine(line);
      }
    }
  }, [initialSelectedLineId]);

  const handleSearchClick = () => {
    setShowDropdown(true);
  };

  const handleSuggestionClick = (suggestionId: string) => {
    const line = busLines.find(l => l.id === suggestionId);
    if (line) {
      setSelectedLine(line);
      setSearchQuery('');
      setShowDropdown(false);
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchQuery(e.target.value);
    setShowDropdown(true);
  };

  const handleOpenReport = () => {
    setShowReportModal(true);
  };

  const handleSubmitReport = (type: string, description: string) => {
    setShowReportModal(false);
    alert(`✅ Reporte enviado: ${description} (${type})`);
  };

  return (
    <div className="h-screen flex flex-col bg-slate-50">
      {/* Search Bar con Dropdown */}
      <div className="px-4 py-3 bg-white shadow-sm z-20 relative">
        <div className="relative">
          <div 
            onClick={handleSearchClick}
            className="bg-slate-100 rounded-full px-4 py-3 flex items-center space-x-3 cursor-pointer hover:bg-slate-200 transition-colors"
          >
            <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            <input
              ref={inputRef}
              type="text"
              value={searchQuery}
              onChange={handleInputChange}
              onFocus={handleSearchClick}
              placeholder="Buscar línea, parada o destino..."
              className="flex-1 outline-none text-gray-700 placeholder-gray-400 bg-transparent"
            />
            {searchQuery && (
              <button
                onClick={() => {
                  setSearchQuery('');
                  inputRef.current?.focus();
                }}
                className="text-gray-400 hover:text-gray-600"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            )}
          </div>

          {/* Dropdown de sugerencias */}
          {showDropdown && (
            <div 
              ref={dropdownRef}
              className="absolute top-full left-0 right-0 mt-2 bg-white rounded-xl shadow-xl border border-gray-200 overflow-hidden z-30"
            >
              <div className="py-2">
                <p className="px-4 py-2 text-xs font-medium text-gray-500 border-b border-gray-100">
                  Sugerencias
                </p>
                {filteredSuggestions.map((suggestion, index) => (
                  <button
                    key={suggestion.id}
                    onClick={() => handleSuggestionClick(suggestion.id)}
                    className={`w-full px-4 py-3 text-left hover:bg-sky-50 transition-colors flex items-center justify-between ${
                      index !== filteredSuggestions.length - 1 ? 'border-b border-gray-100' : ''
                    }`}
                  >
                    <div>
                      <p className="font-medium text-gray-800">{suggestion.label}</p>
                      <p className="text-xs text-gray-500">{suggestion.company}</p>
                    </div>
                    <svg className="w-5 h-5 text-sky-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Map Container - Full screen */}
      <div className="flex-1 relative overflow-hidden">
        <div className="absolute inset-0">
          <FakeMap
            busLines={busLines}
            selectedLine={selectedLine}
            onSelectLine={setSelectedLine}
          />
        </div>

        {/* Selected Line Detail Overlay */}
        {selectedLine && (
          <div className="absolute bottom-4 left-4 right-4 md:right-auto md:w-96 z-20">
            <BusLineDetail
              line={selectedLine}
              onReport={handleOpenReport}
              onClose={() => setSelectedLine(null)}
              isPremium={isPremium}
              onOpenPremium={onOpenPremium}
            />
          </div>
        )}

        {/* Quick info badge */}
        <div className="absolute top-4 left-4 bg-white/95 backdrop-blur-sm px-4 py-2 rounded-xl shadow-lg z-10">
          <div className="flex items-center space-x-2">
            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
            <span className="text-sm font-medium text-gray-700">5 líneas activas</span>
          </div>
        </div>

        {/* Zoom controls */}
        <div className="absolute bottom-20 right-4 flex flex-col space-y-2 z-10">
          <button className="w-11 h-11 bg-white rounded-xl shadow-lg flex items-center justify-center text-gray-600 hover:bg-sky-50 transition-colors border border-gray-200">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
            </svg>
          </button>
          <button className="w-11 h-11 bg-white rounded-xl shadow-lg flex items-center justify-center text-gray-600 hover:bg-sky-50 transition-colors border border-gray-200">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 12H4" />
            </svg>
          </button>
        </div>
      </div>

      {/* Report Modal */}
      {showReportModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50">
          <div className="bg-white rounded-3xl shadow-2xl max-w-md w-full p-6 animate-in fade-in zoom-in duration-300">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-bold text-gray-800">Reportar Incidencia</h3>
              <button
                onClick={() => setShowReportModal(false)}
                className="text-gray-400 hover:text-gray-600"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
            <p className="text-gray-600 text-sm mb-4">
              Tu reporte ayuda a mejorar el servicio para todos.
            </p>
            <div className="grid grid-cols-2 gap-3 mb-4">
              {['inundacion', 'paro', 'desvio', 'accidente'].map((type) => (
                <button
                  key={type}
                  onClick={() => handleSubmitReport(type, `Reporte de ${type}`)}
                  className="p-3 bg-slate-50 hover:bg-sky-50 border-2 border-gray-200 hover:border-sky-500 rounded-xl transition-all capitalize text-sm font-medium text-gray-700"
                >
                  {type}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
