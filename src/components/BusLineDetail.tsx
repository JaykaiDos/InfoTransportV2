'use client';

import { BusLine } from '../types';

interface BusLineDetailProps {
  line: BusLine;
  onReport: () => void;
  onClose: () => void;
  isPremium: boolean;
  onOpenPremium: () => void;
}

export default function BusLineDetail({ line, onReport, onClose, isPremium, onOpenPremium }: BusLineDetailProps) {
  const getStatusColor = (status: BusLine['status']) => {
    switch (status) {
      case 'Normal':
        return 'bg-green-100 text-green-700';
      case 'Demorado':
        return 'bg-orange-100 text-orange-700';
      case 'Parado':
        return 'bg-red-100 text-red-700';
    }
  };

  const getStatusIcon = (status: BusLine['status']) => {
    switch (status) {
      case 'Normal':
        return (
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
        );
      default:
        return (
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        );
    }
  };

  const handleAlarmClick = () => {
    if (!isPremium) {
      onOpenPremium();
    } else {
      alert('⏰ Alarma programada. Tu celular vibrará cuando el coche esté a 4 cuadras.');
    }
  };

  return (
    <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
      {/* Header */}
      <div className={`${line.color} p-4`}>
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center">
              <span className="text-white font-bold text-xl">{line.id}</span>
            </div>
            <div>
              <h3 className="text-white font-bold text-lg">{line.name}</h3>
              <p className="text-white/80 text-sm">{line.company}</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="text-white/80 hover:text-white transition-colors"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="p-4 space-y-4">
        {/* ETA */}
        <div className="bg-sky-50 rounded-xl p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sky-600 text-xs font-medium uppercase tracking-wide">Tiempo de llegada</p>
              <p className="text-3xl font-bold text-sky-700 mt-1">{line.eta}</p>
            </div>
            <div className={`${getStatusColor(line.status)} px-3 py-1.5 rounded-full flex items-center space-x-1.5`}>
              {getStatusIcon(line.status)}
              <span className="text-sm font-medium">{line.status}</span>
            </div>
          </div>
        </div>

        {/* Next stop */}
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center flex-shrink-0">
            <svg className="w-5 h-5 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
          </div>
          <div>
            <p className="text-xs text-gray-500 font-medium">Próxima parada</p>
            <p className="text-gray-800 font-medium">{line.nextStop}</p>
          </div>
        </div>

        {/* Premium Alarm Button */}
        <button
          onClick={handleAlarmClick}
          className={`w-full font-semibold py-3 px-4 rounded-xl transition-all duration-300 flex items-center justify-center space-x-2 shadow-lg transform ${
            isPremium
              ? 'bg-gradient-to-r from-amber-400 to-orange-500 hover:from-amber-500 hover:to-orange-600 text-slate-900 hover:-translate-y-0.5 hover:shadow-xl'
              : 'bg-gray-100 text-gray-400 cursor-not-allowed'
          }`}
        >
          {isPremium ? (
            <>
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
              </svg>
              <span>Activar Alarma de Arribo</span>
            </>
          ) : (
            <>
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
              </svg>
              <span>Activar Alarma de Arribo (Solo Premium)</span>
            </>
          )}
        </button>

        {/* Report button */}
        <button
          onClick={onReport}
          className="w-full bg-gradient-to-r from-red-500 to-pink-500 hover:from-red-600 hover:to-pink-600 text-white font-semibold py-3 px-4 rounded-xl transition-all duration-300 flex items-center justify-center space-x-2 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
          </svg>
          <span>Reportar Contingencia</span>
        </button>

        {/* Quick actions */}
        <div className="grid grid-cols-2 gap-3">
          <button className="bg-gray-50 hover:bg-gray-100 transition-colors py-2 px-3 rounded-lg text-center">
            <span className="text-sm font-medium text-gray-700">Compartir</span>
          </button>
          <button className="bg-gray-50 hover:bg-gray-100 transition-colors py-2 px-3 rounded-lg text-center">
            <span className="text-sm font-medium text-gray-700">Favoritos</span>
          </button>
        </div>
      </div>
    </div>
  );
}
