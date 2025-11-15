import React, { useState, useEffect } from 'react';

const InfoIcon: React.FC = () => (
    <svg className="h-5 w-5" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
        <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
    </svg>
);

const TagIcon: React.FC = () => (
    <svg className="h-5 w-5" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
        <path d="M9 2a1 1 0 000 2h2a1 1 0 100-2H9z" />
        <path fillRule="evenodd" d="M4 5a2 2 0 012-2 3 3 0 003 3h2a3 3 0 003-3 2 2 0 012 2v11a2 2 0 01-2 2H6a2 2 0 01-2-2V5zm3 4a1 1 0 000 2h.01a1 1 0 100-2H7zm3 0a1 1 0 000 2h3a1 1 0 100-2h-3z" clipRule="evenodd" />
    </svg>
);

const CloseIcon: React.FC = () => (
    <svg className="h-5 w-5" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
    </svg>
);

interface CalloutBannerProps {
  id: string;
  message: string;
  icon: string;
  onDismiss: (id: string) => void;
}

const ICONS: { [key: string]: React.FC } = {
  info: InfoIcon,
  offer: TagIcon,
};

const CalloutBanner: React.FC<CalloutBannerProps> = ({ id, message, icon, onDismiss }) => {
  const [isVisible, setIsVisible] = useState(false);
  const [isDismissed, setIsDismissed] = useState(false);
  const IconComponent = ICONS[icon] || InfoIcon;
  
  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), 100);
    return () => clearTimeout(timer);
  }, []);

  const handleDismiss = () => {
    setIsDismissed(true);
    setTimeout(() => {
        onDismiss(id);
    }, 300);
  };

  return (
    <div className={`relative flex items-center justify-between gap-4 p-4 rounded-lg bg-purple-100 dark:bg-purple-900/40 text-purple-800 dark:text-purple-200 border border-purple-200 dark:border-purple-800/60 transition-all duration-300 ease-in-out ${isVisible && !isDismissed ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-2'}`}>
        <div className="flex items-center gap-3">
            <span className="flex-shrink-0">
                <IconComponent />
            </span>
            <p className="text-sm font-medium">{message}</p>
        </div>
      <button 
        onClick={handleDismiss} 
        aria-label="Dismiss"
        className="flex-shrink-0 p-1 rounded-full hover:bg-purple-200/50 dark:hover:bg-purple-800/50 transition-colors"
      >
        <CloseIcon />
      </button>
    </div>
  );
};

export default CalloutBanner;