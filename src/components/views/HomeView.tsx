'use client';

interface HomeViewProps {
  onNavigateToMap: () => void;
  onNavigateToAlerts: () => void;
  onOpenPremium: () => void;
  onSelectFavorite: (lineId: string) => void;
  isPremium: boolean;
}

export default function HomeView({ onNavigateToMap, onNavigateToAlerts, onOpenPremium, onSelectFavorite, isPremium }: HomeViewProps) {
  const serviceStatus = [
    {
      id: 1,
      line: 'Línea 102',
      status: 'critical' as const,
      message: 'Alerta crítica - Demoras importantes',
      color: 'bg-red-500',
      lightColor: 'bg-red-50',
      textColor: 'text-red-700'
    },
    {
      id: 2,
      line: 'Línea 107',
      status: 'warning' as const,
      message: 'Demoras moderadas por tránsito',
      color: 'bg-yellow-500',
      lightColor: 'bg-yellow-50',
      textColor: 'text-yellow-700'
    },
    {
      id: 3,
      line: 'Línea 105',
      status: 'normal' as const,
      message: 'Servicio normal',
      color: 'bg-green-500',
      lightColor: 'bg-green-50',
      textColor: 'text-green-700'
    },
    {
      id: 4,
      line: 'Línea 110',
      status: 'normal' as const,
      message: 'Servicio normal',
      color: 'bg-green-500',
      lightColor: 'bg-green-50',
      textColor: 'text-green-700'
    }
  ];

  const quickAccessCards = [
    {
      id: 1,
      title: 'Ver Mapa',
      description: 'Seguí los colectivos en tiempo real',
      icon: 'map',
      gradient: 'from-sky-400 to-blue-500',
      action: onNavigateToMap
    },
    {
      id: 2,
      title: 'Centro de Alertas',
      description: 'Consultá incidencias y reportá',
      icon: 'bell',
      gradient: 'from-orange-400 to-red-500',
      action: onNavigateToAlerts
    },
    {
      id: 3,
      title: 'Líneas Favoritas',
      description: 'Acceso rápido a tus líneas',
      icon: 'star',
      gradient: 'from-purple-400 to-pink-500',
      action: onNavigateToMap
    }
  ];

  const favoriteLines = [
    {
      id: '102',
      name: '102',
      route: 'Ida a Instituto Barranqueras',
      company: 'Chaco Corrientes',
      eta: '4 min',
      status: 'normal' as const,
      color: 'bg-sky-500'
    },
    {
      id: '107',
      name: '107',
      route: 'Regreso a Resistencia Centro',
      company: 'El Chaqueño',
      eta: '14 min',
      status: 'warning' as const,
      color: 'bg-blue-500'
    },
    {
      id: '110',
      name: '110',
      route: 'Shopping del Sol',
      company: 'Chaco Corrientes',
      eta: '8 min',
      status: 'normal' as const,
      color: 'bg-indigo-500'
    }
  ];

  const renderIcon = (iconName: string, className: string) => {
    switch (iconName) {
      case 'map':
        return (
          <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" />
          </svg>
        );
      case 'bell':
        return (
          <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
          </svg>
        );
      case 'star':
        return (
          <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.882a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.882a1 1 0 00-1.176 0l-3.976 2.882c-.783.57-1.838-.197-1.539-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.882c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
          </svg>
        );
      default:
        return null;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'normal':
        return 'bg-green-100 text-green-700';
      case 'warning':
        return 'bg-orange-100 text-orange-700';
      case 'critical':
        return 'bg-red-100 text-red-700';
      default:
        return 'bg-gray-100 text-gray-700';
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 pb-20">
      {/* Banner Principal */}
      <div className="bg-gradient-to-r from-sky-400 to-blue-600 px-4 pt-16 pb-8">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center">
                <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <div>
                <h1 className="text-white font-bold text-2xl">InfoTransport</h1>
                <p className="text-sky-100 text-sm">Gran Resistencia</p>
              </div>
            </div>
            {isPremium ? (
              <div className="bg-gradient-to-r from-amber-400 to-orange-500 px-4 py-2 rounded-full flex items-center space-x-2 shadow-lg">
                <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
                <span className="text-white font-semibold text-sm">Miembro Premium</span>
              </div>
            ) : (
              <button
                onClick={onOpenPremium}
                className="bg-amber-400 hover:bg-amber-300 transition-colors px-4 py-2 rounded-full flex items-center space-x-2 shadow-lg"
              >
                <svg className="w-5 h-5 text-slate-900" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
                <span className="text-slate-900 font-semibold text-sm">Premium</span>
              </button>
            )}
          </div>
          <h2 className="text-white text-xl font-semibold mt-4">
            ¡Hola! ¿Hacia dónde viajamos hoy?
          </h2>
          <p className="text-sky-100 text-sm mt-1">
            Tu aplicación de transporte público interurbano
          </p>
        </div>
      </div>

      {/* Banner condicional Free/Premium */}
      {!isPremium ? (
        <div className="px-4 mt-4">
          <div className="bg-gradient-to-r from-amber-400 to-orange-500 rounded-2xl shadow-lg p-4 flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 20 20">
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
              </svg>
              <div>
                <p className="text-white font-bold text-sm">
                  ⭐ Pásate a Premium por el costo de 3 boletos
                </p>
                <p className="text-amber-100 text-xs">y recibí Alertas Push automáticas</p>
              </div>
            </div>
            <button
              onClick={onOpenPremium}
              className="bg-white text-amber-600 font-bold px-4 py-2 rounded-full hover:bg-amber-50 transition-colors text-sm"
            >
              Ver más
            </button>
          </div>
        </div>
      ) : (
        <div className="px-4 mt-4">
          <div className="bg-gradient-to-r from-amber-50 to-orange-50 border-2 border-amber-300 rounded-2xl shadow-md p-4">
            <div className="flex items-start space-x-3">
              <div className="w-10 h-10 bg-amber-100 rounded-full flex items-center justify-center flex-shrink-0">
                <svg className="w-6 h-6 text-amber-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
                </svg>
              </div>
              <div>
                <p className="text-amber-800 font-bold text-sm flex items-center space-x-2">
                  <span>🔔</span>
                  <span>Alertas Predictivas Activas</span>
                </p>
                <p className="text-amber-700 text-xs mt-1">
                  Te notificaremos 5 min antes de que llegue la Línea 102 al Instituto Barranqueras
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Widget de Estado del Servicio */}
      <div className="px-4 -mt-2">
        <div className="bg-white rounded-2xl shadow-lg p-4">
          <div className="flex items-center justify-between mb-3">
            <h3 className="font-bold text-gray-800 flex items-center space-x-2">
              <svg className="w-5 h-5 text-sky-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
              </svg>
              <span>Estado del Servicio</span>
            </h3>
            <span className="text-xs text-gray-500">Actualizado: Ahora</span>
          </div>
          
          <div className="space-y-2">
            {serviceStatus.map((item) => (
              <div
                key={item.id}
                className={`${item.lightColor} rounded-xl p-3 flex items-center justify-between transition-all hover:shadow-md`}
              >
                <div className="flex items-center space-x-3">
                  <div className={`w-3 h-3 ${item.color} rounded-full`} />
                  <div>
                    <p className="font-semibold text-gray-800">{item.line}</p>
                    <p className={`text-xs ${item.textColor}`}>{item.message}</p>
                  </div>
                </div>
                <div className={`w-2 h-2 ${item.color} rounded-full`} />
              </div>
            ))}
          </div>

          {/* Leyenda del semáforo */}
          <div className="flex items-center justify-center space-x-4 mt-4 pt-3 border-t border-gray-100">
            <div className="flex items-center space-x-1.5">
              <div className="w-2.5 h-2.5 bg-green-500 rounded-full" />
              <span className="text-xs text-gray-600">Normal</span>
            </div>
            <div className="flex items-center space-x-1.5">
              <div className="w-2.5 h-2.5 bg-yellow-500 rounded-full" />
              <span className="text-xs text-gray-600">Demoras</span>
            </div>
            <div className="flex items-center space-x-1.5">
              <div className="w-2.5 h-2.5 bg-red-500 rounded-full" />
              <span className="text-xs text-gray-600">Crítico</span>
            </div>
          </div>
        </div>
      </div>

      {/* Líneas Favoritas */}
      <div className="px-4 mt-6">
        <div className="flex items-center justify-between mb-3">
          <h3 className="font-bold text-gray-800 text-lg flex items-center space-x-2">
            <svg className="w-5 h-5 text-amber-500" fill="currentColor" viewBox="0 0 20 20">
              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.882a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.882a1 1 0 00-1.176 0l-3.976 2.882c-.783.57-1.838-.197-1.539-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.882c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
            </svg>
            <span>Mis Accesos Frecuentes</span>
          </h3>
          <button className="text-sky-600 text-sm font-medium hover:text-sky-700">
            Ver todas
          </button>
        </div>
        
        <div className="grid grid-cols-1 gap-3">
          {favoriteLines.map((fav) => (
            <button
              key={fav.id}
              onClick={() => onSelectFavorite(fav.id)}
              className="bg-white rounded-xl shadow-md p-4 text-left transition-all duration-300 hover:shadow-xl hover:scale-[1.01] active:scale-[0.99] border-l-4 border-sky-500"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className={`w-12 h-12 ${fav.color} rounded-full flex items-center justify-center shadow-md`}>
                    <span className="text-white font-bold text-lg">{fav.id}</span>
                  </div>
                  <div>
                    <div className="flex items-center space-x-2">
                      <p className="font-bold text-gray-800">{fav.route}</p>
                      <span className="text-amber-500">
                        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.882a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.882a1 1 0 00-1.176 0l-3.976 2.882c-.783.57-1.838-.197-1.539-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.882c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
                        </svg>
                      </span>
                    </div>
                    <p className="text-sm text-gray-500">{fav.company}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-2xl font-bold text-sky-600">{fav.eta}</p>
                  <p className={`text-xs px-2 py-1 rounded-full ${getStatusColor(fav.status)}`}>
                    {fav.status === 'normal' ? 'Normal' : 'Demorado'}
                  </p>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Accesos Rápidos */}
      <div className="px-4 mt-6">
        <h3 className="font-bold text-gray-800 mb-3 text-lg">Accesos Rápidos</h3>
        <div className="grid grid-cols-1 gap-4">
          {quickAccessCards.map((card) => (
            <button
              key={card.id}
              onClick={card.action}
              className="group bg-white rounded-2xl shadow-md p-4 text-left transition-all duration-300 hover:shadow-xl hover:scale-[1.02] active:scale-[0.98]"
            >
              <div className="flex items-center space-x-4">
                <div className={`w-14 h-14 bg-gradient-to-br ${card.gradient} rounded-xl flex items-center justify-center shadow-lg group-hover:shadow-xl transition-shadow`}>
                  {renderIcon(card.icon, 'w-7 h-7 text-white')}
                </div>
                <div className="flex-1">
                  <h4 className="font-bold text-gray-800 group-hover:text-sky-600 transition-colors">
                    {card.title}
                  </h4>
                  <p className="text-sm text-gray-500 mt-0.5">{card.description}</p>
                </div>
                <svg className="w-6 h-6 text-gray-300 group-hover:text-sky-600 group-hover:translate-x-1 transition-all" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Estadísticas rápidas */}
      <div className="px-4 mt-6">
        <div className="bg-gradient-to-r from-sky-500 to-blue-600 rounded-2xl shadow-lg p-5 text-white">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sky-100 text-sm">Unidades en circulación</p>
              <p className="text-3xl font-bold mt-1">47</p>
              <p className="text-sky-100 text-xs mt-2">En todo el Gran Resistencia</p>
            </div>
            <div className="w-20 h-20 bg-white/20 rounded-full flex items-center justify-center">
              <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </div>
          </div>
        </div>
      </div>

      {/* Espacio para el bottom navigation */}
      <div className="h-4" />
    </div>
  );
}
