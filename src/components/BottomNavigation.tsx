'use client';

interface BottomNavigationProps {
  currentTab: string;
  onTabChange: (tab: string) => void;
}

type Tab = 'home' | 'map' | 'alerts';

export default function BottomNavigation({ currentTab, onTabChange }: BottomNavigationProps) {
  const tabs: { id: Tab; label: string; icon: string }[] = [
    { id: 'home', label: 'Inicio', icon: 'home' },
    { id: 'map', label: 'Mapa', icon: 'map' },
    { id: 'alerts', label: 'Alertas', icon: 'bell' },
  ];

  const renderIcon = (iconName: string, isActive: boolean) => {
    const iconClass = `w-6 h-6 ${isActive ? 'text-sky-600' : 'text-gray-400'}`;
    
    switch (iconName) {
      case 'home':
        return (
          <svg className={iconClass} fill={isActive ? 'currentColor' : 'none'} stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
          </svg>
        );
      case 'map':
        return (
          <svg className={iconClass} fill={isActive ? 'currentColor' : 'none'} stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" />
          </svg>
        );
      case 'bell':
        return (
          <svg className={iconClass} fill={isActive ? 'currentColor' : 'none'} stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
          </svg>
        );
      default:
        return null;
    }
  };

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 bg-white border-t border-gray-200 shadow-lg">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-around py-2">
          {tabs.map((tab) => {
            const isActive = currentTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => onTabChange(tab.id)}
                className={`flex flex-col items-center justify-center w-full py-2 transition-all duration-200 focus:outline-none ${
                  isActive ? 'scale-105' : 'hover:bg-gray-50'
                }`}
              >
                <div className={`mb-1 ${isActive ? 'transform -translate-y-0.5' : ''} transition-transform`}>
                  {renderIcon(tab.icon, isActive)}
                </div>
                <span
                  className={`text-xs font-medium transition-colors ${
                    isActive ? 'text-sky-600' : 'text-gray-500'
                  }`}
                >
                  {tab.label}
                </span>
                {isActive && (
                  <div className="absolute bottom-0 w-8 h-0.5 bg-sky-600 rounded-full" />
                )}
              </button>
            );
          })}
        </div>
      </div>
      
      {/* Safe area for devices with notches */}
      <div className="h-safe-area-inset-bottom bg-white" />
    </nav>
  );
}
