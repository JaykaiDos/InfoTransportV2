'use client';

import { useState } from 'react';
import AlertFeed from '../AlertFeed';
import ReportModal from '../ReportModal';
import { Alert } from '@/types';
import { initialAlerts } from '@/data/mockData';

export default function AlertsView() {
  const [alerts, setAlerts] = useState<Alert[]>(initialAlerts);
  const [showReportModal, setShowReportModal] = useState(false);
  const [filter, setFilter] = useState<'all' | 'paros' | 'inundaciones' | 'transito'>('all');

  const filteredAlerts = alerts.filter((alert) => {
    if (filter === 'all') return true;
    if (filter === 'paros') return alert.title.toLowerCase().includes('paro');
    if (filter === 'inundaciones') return alert.title.toLowerCase().includes('inundación');
    if (filter === 'transito') return alert.title.toLowerCase().includes('tránsito') || alert.title.toLowerCase().includes('desvío');
    return true;
  });

  const handleDismissAlert = (id: string) => {
    setAlerts(alerts.filter((alert) => alert.id !== id));
  };

  const handleSubmitReport = (type: string, description: string) => {
    const newAlert: Alert = {
      id: `report-${Date.now()}`,
      type: type === 'paro' || type === 'accidente' ? 'danger' : 'warning',
      title: `Reporte: ${description}`,
      description: `Tipo: ${type}. Reportado por usuario.`,
      timestamp: new Date(),
    };

    setAlerts([newAlert, ...alerts]);
    setShowReportModal(false);
    alert('✅ Reporte enviado correctamente. ¡Gracias por tu contribución!');
  };

  const filters = [
    { id: 'all', label: 'Todos', count: alerts.length },
    { id: 'paros', label: 'Paros', count: alerts.filter(a => a.title.toLowerCase().includes('paro')).length },
    { id: 'inundaciones', label: 'Inundaciones', count: alerts.filter(a => a.title.toLowerCase().includes('inundación')).length },
    { id: 'transito', label: 'Tránsito', count: alerts.filter(a => a.title.toLowerCase().includes('tránsito') || a.title.toLowerCase().includes('desvío')).length },
  ];

  return (
    <div className="min-h-screen bg-slate-50 pb-20">
      {/* Header */}
      <div className="bg-gradient-to-r from-orange-400 to-red-500 px-4 pt-16 pb-6">
        <div className="flex items-center space-x-3 mb-2">
          <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center">
            <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
            </svg>
          </div>
          <div>
            <h1 className="text-white font-bold text-2xl">Centro de Alertas</h1>
            <p className="text-orange-100 text-sm">Información en tiempo real</p>
          </div>
        </div>

        {/* Botón Reportar */}
        <button
          onClick={() => setShowReportModal(true)}
          className="w-full mt-4 bg-white text-orange-600 font-bold py-3 px-4 rounded-xl flex items-center justify-center space-x-2 hover:bg-orange-50 transition-colors shadow-lg"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
          </svg>
          <span>Reportar Nueva Incidencia</span>
        </button>
      </div>

      {/* Filtros */}
      <div className="px-4 -mt-3">
        <div className="bg-white rounded-xl shadow-md p-3">
          <div className="flex space-x-2 overflow-x-auto pb-1">
            {filters.map((f) => (
              <button
                key={f.id}
                onClick={() => setFilter(f.id as typeof filter)}
                className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all ${
                  filter === f.id
                    ? 'bg-orange-500 text-white shadow-md'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                {f.label} ({f.count})
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="px-4 mt-4">
        <div className="grid grid-cols-3 gap-3">
          <div className="bg-red-50 rounded-xl p-3 text-center border border-red-100">
            <p className="text-2xl font-bold text-red-600">
              {alerts.filter(a => a.type === 'danger').length}
            </p>
            <p className="text-xs text-red-700 mt-1">Críticas</p>
          </div>
          <div className="bg-orange-50 rounded-xl p-3 text-center border border-orange-100">
            <p className="text-2xl font-bold text-orange-600">
              {alerts.filter(a => a.type === 'warning').length}
            </p>
            <p className="text-xs text-orange-700 mt-1">Advertencias</p>
          </div>
          <div className="bg-blue-50 rounded-xl p-3 text-center border border-blue-100">
            <p className="text-2xl font-bold text-blue-600">{alerts.length}</p>
            <p className="text-xs text-blue-700 mt-1">Total</p>
          </div>
        </div>
      </div>

      {/* Feed de Alertas */}
      <div className="px-4 mt-4">
        <div className="flex items-center justify-between mb-3">
          <h3 className="font-bold text-gray-800 text-lg">Últimas Incidencias</h3>
          <span className="text-xs text-gray-500">
            {filteredAlerts.length} activa{filteredAlerts.length !== 1 ? 's' : ''}
          </span>
        </div>
        
        {filteredAlerts.length > 0 ? (
          <AlertFeed alerts={filteredAlerts} onDismiss={handleDismissAlert} />
        ) : (
          <div className="bg-white rounded-xl p-8 text-center border border-gray-200">
            <svg className="w-16 h-16 text-gray-300 mx-auto mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <p className="text-gray-600 font-medium">No hay alertas en esta categoría</p>
            <p className="text-gray-400 text-sm mt-1">Seleccioná otro filtro o reportá una nueva incidencia</p>
          </div>
        )}
      </div>

      {/* Info box */}
      <div className="px-4 mt-6">
        <div className="bg-blue-50 border border-blue-200 rounded-xl p-4">
          <div className="flex items-start space-x-3">
            <svg className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <div>
              <p className="text-sm font-medium text-blue-800">
                ¿Qué es el crowdsourcing de alertas?
              </p>
              <p className="text-xs text-blue-600 mt-1">
                Los usuarios reportan incidencias en tiempo real. Tu reporte ayuda a toda la comunidad del Gran Resistencia a viajar mejor.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Report Modal */}
      <ReportModal
        isOpen={showReportModal}
        onClose={() => setShowReportModal(false)}
        onSubmit={handleSubmitReport}
      />
    </div>
  );
}
