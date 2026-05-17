'use client';

import { useState } from 'react';
import AlertFeed from '../AlertFeed';
import ReportModal from '../ReportModal';
import { Alert } from '@/types';
import { initialAlerts } from '@/data/mockData';

interface AlertsViewProps {
  isPremium: boolean;
  onOpenPremium: () => void;
}

export default function AlertsView({ isPremium, onOpenPremium }: AlertsViewProps) {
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

      {/* IA Predictiva Section - Premium Feature */}
      <div className="px-4 mt-6">
        <div className="relative">
          <div className="flex items-center justify-between mb-3">
            <h3 className="font-bold text-gray-800 text-lg flex items-center space-x-2">
              <svg className="w-5 h-5 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
              <span>Predicciones de Tránsito por IA</span>
            </h3>
            {!isPremium && (
              <button
                onClick={onOpenPremium}
                className="text-xs bg-amber-500 text-white px-3 py-1 rounded-full font-medium hover:bg-amber-600 transition-colors"
              >
                Desbloquear
              </button>
            )}
          </div>

          <div className={`relative overflow-hidden rounded-2xl ${isPremium ? 'bg-gradient-to-r from-purple-50 to-pink-50 border-purple-200' : 'bg-gray-50'}`}>
            {isPremium ? (
              /* Contenido desbloqueado para Premium */
              <div className="p-4 space-y-3">
                <div className="flex items-start space-x-3">
                  <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full flex items-center justify-center flex-shrink-0">
                    <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                    </svg>
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-bold text-gray-800 flex items-center space-x-2">
                      <span>🤖</span>
                      <span>IA Predictiva</span>
                    </p>
                    <p className="text-sm text-gray-700 mt-1">
                      Alta probabilidad de demoras en Línea 107 en los próximos 20 min debido al flujo vehicular en el Puente Chaco-Corrientes.
                    </p>
                    <div className="mt-2 flex items-center space-x-2">
                      <span className="text-xs bg-purple-100 text-purple-700 px-2 py-1 rounded-full font-medium">
                        87% precisión
                      </span>
                      <span className="text-xs bg-pink-100 text-pink-700 px-2 py-1 rounded-full font-medium">
                        Actualizado: hace 2 min
                      </span>
                    </div>
                  </div>
                </div>
                {/* Más predicciones */}
                <div className="border-t border-purple-200 pt-3">
                  <div className="flex items-start space-x-2 text-xs text-gray-600">
                    <span className="text-green-500">●</span>
                    <span>Línea 102: Tráfico normal previsto hasta 18:00hs</span>
                  </div>
                  <div className="flex items-start space-x-2 text-xs text-gray-600 mt-1">
                    <span className="text-yellow-500">●</span>
                    <span>Línea 110: Posible congestión en Av. 9 de Julio (17:30-18:30hs)</span>
                  </div>
                </div>
              </div>
            ) : (
              /* Contenido bloqueado con blur */
              <div className="p-6">
                <div className="relative">
                  {/* Contenido borroso */}
                  <div className="backdrop-blur-md bg-white/60 rounded-xl p-4 opacity-50">
                    <div className="flex items-start space-x-3">
                      <div className="w-10 h-10 bg-gray-300 rounded-full flex items-center justify-center" />
                      <div className="flex-1 space-y-2">
                        <div className="h-4 bg-gray-200 rounded w-3/4" />
                        <div className="h-3 bg-gray-200 rounded w-full" />
                        <div className="h-3 bg-gray-200 rounded w-5/6" />
                      </div>
                    </div>
                  </div>
                  {/* Overlay de bloqueo */}
                  <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/10 backdrop-blur-[2px] rounded-xl">
                    <div className="bg-white rounded-2xl p-6 text-center shadow-xl max-w-xs">
                      <div className="w-12 h-12 bg-amber-100 rounded-full flex items-center justify-center mx-auto mb-3">
                        <svg className="w-6 h-6 text-amber-600" fill="currentColor" viewBox="0 0 20 20">
                          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                        </svg>
                      </div>
                      <p className="text-sm font-bold text-gray-800 mb-1">
                        Exclusivo Premium
                      </p>
                      <p className="text-xs text-gray-600 mb-3">
                        Accedé a predicciones de tránsito impulsadas por IA
                      </p>
                      <button
                        onClick={onOpenPremium}
                        className="bg-gradient-to-r from-amber-400 to-orange-500 text-white text-xs font-bold px-4 py-2 rounded-full hover:from-amber-500 hover:to-orange-600 transition-all"
                      >
                        Activar Premium
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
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
