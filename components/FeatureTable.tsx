import React, { useRef } from 'react';
import type { Plan, Feature } from '../types';
import useIntersectionObserver from '../hooks/useIntersectionObserver';

interface FeatureTableProps {
  plans: Plan[];
  features: Feature[];
}

const CheckIcon: React.FC = () => (
  <svg className="h-6 w-6 text-purple-500 dark:text-purple-400 mx-auto" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
  </svg>
);

const MinusIcon: React.FC = () => (
    <svg className="h-6 w-6 text-gray-400 dark:text-gray-500 mx-auto" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18 12H6" />
  </svg>
);

const AnimatedTableRow: React.FC<{ children: React.ReactNode; index: number; className?: string }> = ({ children, index, className }) => {
  const rowRef = useRef<HTMLTableRowElement>(null);
  const isVisible = useIntersectionObserver(rowRef, { threshold: 0.1, triggerOnce: true });

  return (
    <tr
      ref={rowRef}
      style={{ transitionDelay: `${index * 50}ms` }}
      className={`${className} transition-all duration-500 ease-out ${isVisible ? 'opacity-100' : 'opacity-0 translate-y-4'}`}
    >
      {children}
    </tr>
  );
};

const FeatureTable: React.FC<FeatureTableProps> = ({ plans, features }) => {
  return (
    <div className="overflow-x-auto rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800/50">
      <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
        <thead className="bg-gray-50 dark:bg-gray-800">
          <tr>
            <th scope="col" className="py-5 px-6 text-left text-sm font-semibold text-gray-600 dark:text-white w-1/3 sm:w-1/4">
              Feature
            </th>
            {plans.map((plan) => (
              <th key={plan.name} scope="col" className="py-5 px-6 text-center text-sm font-semibold text-gray-600 dark:text-white">
                {plan.name}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-200 dark:divide-gray-700 bg-white dark:bg-gray-900/50">
          {features.map((feature, featureIndex) => {
            const tooltipId = `tooltip-${feature.name.replace(/\s+/g, '-')}`;
            return (
              <AnimatedTableRow 
                key={feature.name} 
                index={featureIndex}
                className={featureIndex % 2 === 0 ? '' : 'bg-gray-50/50 dark:bg-gray-800/30'}
              >
                <td className="py-4 px-6 text-sm font-medium text-gray-900 dark:text-white">
                  <div className="relative group inline-block">
                    <button
                      aria-describedby={tooltipId}
                      className="cursor-help text-left p-0 m-0 bg-transparent border-none appearance-none font-medium text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-purple-500 rounded"
                    >
                      <span className="border-b border-dotted border-gray-400 dark:border-gray-500/50">{feature.name}</span>
                    </button>
                    <div
                      id={tooltipId}
                      role="tooltip"
                      className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-max max-w-xs p-2.5 text-xs font-normal text-white bg-gray-800 rounded-lg shadow-lg opacity-0 group-hover:opacity-100 group-focus-within:opacity-100 transition-opacity duration-300 pointer-events-none z-10"
                    >
                        {feature.description}
                        <div className="absolute top-full left-1/2 -translate-x-1/2 w-0 h-0 border-x-4 border-x-transparent border-t-[4px] border-t-gray-800"></div>
                    </div>
                  </div>
                </td>
                {plans.map((plan) => {
                  const tierFeature = feature.tiers[plan.name];
                  return (
                    <td key={`${plan.name}-${feature.name}`} className="py-4 px-6 text-center text-sm text-gray-600 dark:text-gray-300">
                      {typeof tierFeature === 'boolean' ? (
                        tierFeature ? <CheckIcon /> : <MinusIcon />
                      ) : (
                        <span className="block">{tierFeature}</span>
                      )}
                    </td>
                  );
                })}
              </AnimatedTableRow>
            )
          })}
        </tbody>
      </table>
    </div>
  );
};

export default FeatureTable;