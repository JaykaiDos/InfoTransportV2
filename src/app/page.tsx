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
  const [isPremium, setIsPremium] = useState(false);
  const [selectedLineId, setSelectedLineId] = useState<string | null>(null);

  const handleOpenPremium = () => {
    setShowPremiumModal(true);
  };

  const handleSubscribe = () => {
    setIsPremium(true);
    setShowPremiumModal(false);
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
            isPremium={isPremium}
          />
        );
      case 'map':
        return (
          <MapView
            initialSelectedLineId={selectedLineId}
            isPremium={isPremium}
            onOpenPremium={handleOpenPremium}
          />
        );
      case 'alerts':
        return <AlertsView isPremium={isPremium} onOpenPremium={handleOpenPremium} />;
      default:
        return (
          <HomeView
            onNavigateToMap={() => setCurrentTab('map')}
            onNavigateToAlerts={() => setCurrentTab('alerts')}
            onOpenPremium={handleOpenPremium}
            onSelectFavorite={handleSelectFavorite}
            isPremium={isPremium}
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
        onSubscribe={handleSubscribe}
        isPremium={isPremium}
      />
    </>
  );
}
