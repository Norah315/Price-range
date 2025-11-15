import React, { useRef } from 'react';
import type { Plan } from '../types';
import useIntersectionObserver from '../hooks/useIntersectionObserver';

interface PricingCardProps {
  plan: Plan;
  isYearly: boolean;
  index: number;
}

const CheckIcon: React.FC = () => (
  <svg className="h-6 w-6 text-purple-500 dark:text-purple-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
  </svg>
);

const PricingCard: React.FC<PricingCardProps> = ({ plan, isYearly, index }) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const isVisible = useIntersectionObserver(cardRef, { threshold: 0.1, triggerOnce: true });

  const price = isYearly ? plan.yearlyPrice : plan.monthlyPrice;
  const period = isYearly ? '/year' : '/month';

  const handleCtaClick = () => {
    if (plan.cta === 'Contact Sales') {
      window.location.href = 'mailto:sales@example.com?subject=Enterprise Plan Inquiry';
    } else {
      alert(`Redirecting to sign up for the ${plan.name} plan!`);
    }
  };

  return (
    <div 
      ref={cardRef}
      style={{ transitionDelay: `${index * 100}ms` }}
      className={`relative p-8 rounded-2xl bg-white dark:bg-gray-800/50 border border-gray-200 dark:border-gray-700 transition-all duration-500 ease-out hover:border-purple-500 hover:shadow-2xl hover:shadow-purple-500/10 hover:-translate-y-2 group ${plan.isPopular ? 'border-purple-500' : ''} ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'}`}
    >
      {plan.isPopular && (
        <div className="absolute top-0 -translate-y-1/2 left-1/2 -translate-x-1/2">
          <span className="inline-flex items-center px-4 py-1.5 text-sm font-semibold text-white bg-gradient-to-r from-purple-500 to-indigo-600 rounded-full">
            Most Popular
          </span>
        </div>
      )}
      
      <div className="text-center">
        <h3 className="text-2xl font-semibold text-gray-900 dark:text-white">{plan.name}</h3>
        <p className="mt-2 text-gray-600 dark:text-gray-400">{plan.description}</p>
        <div className="mt-6 flex items-baseline justify-center">
          <span className="text-5xl font-extrabold tracking-tight text-gray-900 dark:text-white">${price}</span>
          {price > 0 && <span className="ml-1 text-xl font-semibold text-gray-500 dark:text-gray-400">{period}</span>}
        </div>
      </div>
      
      <ul className="mt-8 space-y-4">
        {plan.features.map((feature) => (
          <li key={feature} className="flex items-start">
            <CheckIcon />
            <span className="ml-3 text-gray-700 dark:text-gray-300">{feature}</span>
          </li>
        ))}
      </ul>
      
      <button 
        onClick={handleCtaClick}
        className={`w-full mt-8 py-3 px-6 text-lg font-semibold rounded-lg transition-all duration-300 ${
            plan.isPopular 
            ? 'bg-gradient-to-r from-purple-500 to-indigo-600 text-white hover:opacity-90' 
            : 'bg-gray-200 text-gray-800 hover:bg-gray-300 dark:bg-gray-700 dark:text-white dark:hover:bg-gray-600'
        }`}>
        {plan.cta}
      </button>
    </div>
  );
};

export default PricingCard;