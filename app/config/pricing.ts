export const PRICING_TIERS = {
  STARTER: {
    name: 'Starter',
    price: 900, // £900/month in pence
    interval: 'EVERY_30_DAYS',
    tryOnsIncluded: 3000,
    overageFee: 0.08,
    features: [
      '3,000 try-ons/month',
      'Brand dashboard',
      'Basic analytics',
      'Email support'
    ]
  },
  GROWTH: {
    name: 'Growth',
    price: 2000,
    interval: 'EVERY_30_DAYS',
    tryOnsIncluded: 10000,
    overageFee: 0.08,
    features: [
      '10,000 try-ons/month',
      'Advanced analytics',
      'Priority support',
      'Custom branding'
    ]
  },
  PREMIUM: {
    name: 'Premium',
    price: 4200,
    interval: 'EVERY_30_DAYS',
    tryOnsIncluded: 25000,
    overageFee: 0.08,
    features: [
      '25,000 try-ons/month',
      'Full API access',
      'Dedicated support',
      'White-label option'
    ]
  },
  ENTERPRISE: {
    name: 'Enterprise',
    price: 7500,
    interval: 'EVERY_30_DAYS',
    tryOnsIncluded: 50000,
    overageFee: 0.08,
    features: [
      '50,000+ try-ons/month',
      'Custom integration',
      'SLA guarantee',
      'Phone support'
    ]
  }
} as const;

export type PricingTier = keyof typeof PRICING_TIERS;
