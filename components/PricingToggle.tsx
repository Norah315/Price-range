import React from 'react';

interface PricingToggleProps {
  isYearly: boolean;
  onToggle: () => void;
}

const PricingToggle: React.FC<PricingToggleProps> = ({ isYearly, onToggle }) => {
  return (
    <button
      onClick={onToggle}
      aria-label="Toggle billing period"
      role="switch"
      aria-checked={isYearly}
      className={`relative inline-flex h-8 w-16 items-center rounded-full transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:ring-offset-2 focus:ring-offset-gray-50 dark:focus:ring-offset-gray-900 ${
        isYearly ? 'bg-purple-600' : 'bg-gray-300 dark:bg-gray-700'
      }`}
    >
      <span
        className={`inline-block h-6 w-6 transform rounded-full bg-white transition-transform duration-300 ease-in-out ${
          isYearly ? 'translate-x-9' : 'translate-x-1'
        }`}
      />
    </button>
  );
};

export default PricingToggle;