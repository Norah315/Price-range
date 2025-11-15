import { Plan, Feature, Callout } from './types';

export const CALLOUTS: Callout[] = [
  {
    id: 'new-feature-ai',
    message: 'New Feature! Supercharge your workflow with our new AI Assistant.',
    icon: 'info',
  },
  {
    id: 'yearly-offer-2024',
    message: 'Limited Time Offer: Switch to a yearly plan and get 3 months free!',
    icon: 'offer',
  },
];

export const PLANS: Plan[] = [
  {
    name: 'Starter',
    monthlyPrice: 0,
    yearlyPrice: 0,
    description: 'For individuals and small teams getting started.',
    features: [
      '1 Project',
      'Basic Analytics',
      'Community Support',
      '100 MB Storage',
    ],
    cta: 'Start for Free',
    isPopular: false,
  },
  {
    name: 'Pro',
    monthlyPrice: 29,
    yearlyPrice: 290,
    description: 'For growing businesses that need more power.',
    features: [
      '10 Projects',
      'Advanced Analytics',
      'Priority Email Support',
      '10 GB Storage',
      'API Access',
    ],
    cta: 'Get Started',
    isPopular: true,
  },
  {
    name: 'Enterprise',
    monthlyPrice: 99,
    yearlyPrice: 990,
    description: 'For large organizations with advanced needs.',
    features: [
      'Unlimited Projects',
      'Custom Analytics',
      'Dedicated 24/7 Support',
      '1 TB Storage',
      'SSO & Security Audits',
    ],
    cta: 'Contact Sales',
    isPopular: false,
  },
];

export const FEATURES: Feature[] = [
  {
    name: 'Core Features',
    description: 'The essential tools to get your work done.',
    tiers: {
      Starter: true,
      Pro: true,
      Enterprise: true,
    },
  },
  {
    name: 'Number of Projects',
    description: 'The maximum number of projects you can create.',
    tiers: {
      Starter: '1 Project',
      Pro: '10 Projects',
      Enterprise: 'Unlimited',
    },
  },
  {
    name: 'Storage',
    description: 'Total storage available for your projects and assets.',
    tiers: {
      Starter: '100 MB',
      Pro: '10 GB',
      Enterprise: '1 TB',
    },
  },
  {
    name: 'Analytics',
    description: 'Gain insights into your project performance.',
    tiers: {
      Starter: 'Basic',
      Pro: 'Advanced',
      Enterprise: 'Custom & Sharable',
    },
  },
  {
    name: 'Support',
    description: 'Get help from our team when you need it.',
    tiers: {
      Starter: 'Community Forum',
      Pro: 'Priority Email',
      Enterprise: 'Dedicated 24/7 Phone',
    },
  },
  {
    name: 'API Access',
    description: 'Integrate our platform with your other tools.',
    tiers: {
      Starter: false,
      Pro: true,
      Enterprise: true,
    },
  },
  {
    name: 'SSO & Security',
    description: 'Advanced security and compliance features.',
    tiers: {
      Starter: false,
      Pro: false,
      Enterprise: true,
    },
  },
];