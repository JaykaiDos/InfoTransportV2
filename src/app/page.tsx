'use client';

import { useState } from 'react';
import BottomNavigation from '@/components/BottomNavigation';
import HomeView from '@/components/views/HomeView';
import MapView from '@/components/views/MapView';
import AlertsView from '@/components/views/AlertsView';
import PremiumModal from '@/components/PremiumModal';

export default function Home() {
  const [currentTab, setCurrentTab] = useState('home');
  const [showPremiumModal, setShowPremiumModal] = useState(false);
  const [selectedLineId, setSelectedLineId] = useState<string | null>(null);

  const handleOpenPremium = () => {
    setShowPremiumModal(true);
  };

  const handleSelectFavorite = (lineId: string) => {
    setSelectedLineId(lineId);
    setCurrentTab('map');
  };

  const renderView = () => {
    switch (currentTab) {
      case 'home':
        return (
          <HomeView
            onNavigateToMap={() => setCurrentTab('map')}
            onNavigateToAlerts={() => setCurrentTab('alerts')}
            onOpenPremium={handleOpenPremium}
            onSelectFavorite={handleSelectFavorite}
          />
        );
      case 'map':
        return <MapView initialSelectedLineId={selectedLineId} />;
      case 'alerts':
        return <AlertsView />;
      default:
        return (
          <HomeView
            onNavigateToMap={() => setCurrentTab('map')}
            onNavigateToAlerts={() => setCurrentTab('alerts')}
            onOpenPremium={handleOpenPremium}
            onSelectFavorite={handleSelectFavorite}
          />
        );
    }
  };

  return (
    <>
      <div className="min-h-screen bg-slate-50">
        {/* Main content */}
        {renderView()}

        {/* Bottom Navigation */}
        <BottomNavigation currentTab={currentTab} onTabChange={setCurrentTab} />
      </div>

      {/* Premium Modal */}
      <PremiumModal
        isOpen={showPremiumModal}
        onClose={() => setShowPremiumModal(false)}
        onSubscribe={() => {
          setShowPremiumModal(false);
          alert('✨ ¡Gracias por tu interés en Premium! Esta funcionalidad estará disponible pronto.');
        }}
      />
    </>
  );
}
