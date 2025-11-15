
export interface Plan {
  name: string;
  monthlyPrice: number;
  yearlyPrice: number;
  description: string;
  features: string[];
  cta: string;
  isPopular: boolean;
}

export interface Feature {
  name: string;
  description: string;
  tiers: {
    [key: string]: boolean | string;
  };
}

export interface Callout {
  id: string;
  message: string;
  icon: string;
}