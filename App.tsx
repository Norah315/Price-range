import React, { useState, useEffect } from 'react';
import PricingToggle from './components/PricingToggle';
import PricingCard from './components/PricingCard';
import FeatureTable from './components/FeatureTable';
import ThemeToggle from './components/ThemeToggle';
import CalloutBanner from './components/CalloutBanner';
import { PLANS, FEATURES, CALLOUTS } from './constants';
import type { Callout } from './types';

const App: React.FC = () => {
  const [isYearly, setIsYearly] = useState(false);
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    if (typeof window !== 'undefined') {
      const savedTheme = localStorage.getItem('theme');
      if (savedTheme) {
        return savedTheme as 'light' | 'dark';
      }
      return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    }
    return 'light';
  });
  const [visibleBanners, setVisibleBanners] = useState<Callout[]>([]);

  useEffect(() => {
    const root = window.document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    localStorage.setItem('theme', theme);
  }, [theme]);

  useEffect(() => {
    try {
      const dismissedBanners = JSON.parse(sessionStorage.getItem('dismissedBanners') || '[]');
      const bannersToShow = CALLOUTS.filter(banner => !dismissedBanners.includes(banner.id));
      setVisibleBanners(bannersToShow);
    } catch (error) {
      console.error("Could not parse dismissed banners from sessionStorage", error);
      setVisibleBanners(CALLOUTS);
    }
  }, []);

  const toggleTheme = () => {
    setTheme(prevTheme => prevTheme === 'light' ? 'dark' : 'light');
  };

  const toggleBilling = () => {
    setIsYearly(prevState => !prevState);
  };

  const handleDismissBanner = (bannerId: string) => {
    try {
      const dismissedBanners = JSON.parse(sessionStorage.getItem('dismissedBanners') || '[]');
      if (!dismissedBanners.includes(bannerId)) {
        const newDismissedBanners = [...dismissedBanners, bannerId];
        sessionStorage.setItem('dismissedBanners', JSON.stringify(newDismissedBanners));
      }
      setVisibleBanners(currentBanners => currentBanners.filter(banner => banner.id !== bannerId));
    } catch (error) {
      console.error("Could not update sessionStorage", error);
      setVisibleBanners(currentBanners => currentBanners.filter(banner => banner.id !== bannerId));
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-black text-gray-800 dark:text-white font-sans antialiased">
      <div className="relative container mx-auto px-4 py-12 md:py-20">
        
        <ThemeToggle theme={theme} onToggle={toggleTheme} />

        <header className="text-center max-w-3xl mx-auto mb-12">
          <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight text-gray-900 dark:bg-clip-text dark:text-transparent dark:bg-gradient-to-r dark:from-purple-400 dark:to-indigo-600">
            Find the perfect plan
          </h1>
          <p className="mt-4 text-lg md:text-xl text-gray-600 dark:text-gray-400">
            Start for free, then grow with us. Our pricing is flexible and designed to scale with your business.
          </p>
        </header>

        <main>
          <div className="max-w-4xl mx-auto space-y-3 mb-10">
            {visibleBanners.map((banner) => (
              <CalloutBanner
                key={banner.id}
                id={banner.id}
                message={banner.message}
                icon={banner.icon}
                onDismiss={handleDismissBanner}
              />
            ))}
          </div>
          
          <div className="flex justify-center items-center mb-12 space-x-4">
            <span className={`text-lg font-medium ${!isYearly ? 'text-gray-900 dark:text-white' : 'text-gray-500 dark:text-gray-400'}`}>Monthly</span>
            <PricingToggle isYearly={isYearly} onToggle={toggleBilling} />
            <span className={`text-lg font-medium ${isYearly ? 'text-gray-900 dark:text-white' : 'text-gray-500 dark:text-gray-400'}`}>
              Yearly <span className="text-sm text-purple-500 dark:text-purple-400 font-bold ml-1">2 months free</span>
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {PLANS.map((plan, index) => (
              <PricingCard key={plan.name} plan={plan} isYearly={isYearly} index={index} />
            ))}
          </div>

          <div className="mt-20">
             <h2 className="text-3xl md:text-4xl font-bold text-center mb-10 text-gray-900 dark:text-white">Compare all features</h2>
            <FeatureTable plans={PLANS} features={FEATURES} />
          </div>

        </main>
        
        <footer className="text-center mt-20 text-gray-500">
          <p>&copy; {new Date().getFullYear()} Acme Corp. All rights reserved.</p>
        </footer>
      </div>
    </div>
  );
};

export default App;