import { PRICING_TIERS, PricingTier } from '../config/pricing';

interface UsageData {
  shopDomain: string;
  productId: string;
  tier: PricingTier;
  timestamp: Date;
}

interface Subscription {
  tier: PricingTier;
  tryOnsIncluded: number;
  status: string;
}

// This will be replaced with actual Prisma calls
export async function getSubscription(shopDomain: string): Promise<Subscription | null> {
  // TODO: Implement with Prisma
  // const subscription = await prisma.subscription.findFirst({
  //   where: { shop: { shopDomain } }
  // });
  // return subscription;
  return null;
}

export async function checkUsageLimit(shopDomain: string, tier: PricingTier): Promise<{ exceeded: boolean; current: number; limit: number }> {
  // TODO: Implement with Prisma
  // const currentMonth = new Date();
  // currentMonth.setDate(1);
  // currentMonth.setHours(0, 0, 0, 0);

  // const usageCount = await prisma.usage.count({
  //   where: {
  //     shop: { shopDomain },
  //     timestamp: { gte: currentMonth }
  //   }
  // });

  const limit = PRICING_TIERS[tier].tryOnsIncluded;
  const current = 0; // Replace with actual count

  return {
    exceeded: current >= limit,
    current,
    limit
  };
}

export async function trackUsage(data: UsageData): Promise<void> {
  // TODO: Implement with Prisma
  // await prisma.usage.create({
  //   data: {
  //     shop: { connect: { shopDomain: data.shopDomain } },
  //     productId: data.productId,
  //     timestamp: data.timestamp
  //   }
  // });

  // Check if overage charges needed
  const monthlyUsage = await getMonthlyUsage(data.shopDomain);
  const subscription = await getSubscription(data.shopDomain);

  if (subscription && monthlyUsage > subscription.tryOnsIncluded) {
    await chargeOverage(data.shopDomain, monthlyUsage - subscription.tryOnsIncluded);
  }
}

async function getMonthlyUsage(shopDomain: string): Promise<number> {
  // TODO: Implement with Prisma
  // const currentMonth = new Date();
  // currentMonth.setDate(1);
  // currentMonth.setHours(0, 0, 0, 0);

  // return await prisma.usage.count({
  //   where: {
  //     shop: { shopDomain },
  //     timestamp: { gte: currentMonth }
  //   }
  // });
  return 0;
}

async function chargeOverage(shopDomain: string, overageCount: number): Promise<void> {
  // TODO: Implement Shopify usage charges
  // const subscription = await getSubscription(shopDomain);
  // if (!subscription) return;

  // const tier = subscription.tier as PricingTier;
  // const overageFee = PRICING_TIERS[tier].overageFee;
  // const totalOverageCharge = overageCount * overageFee;

  // Use Shopify's usage charge API here
  console.log(`Overage charge for ${shopDomain}: ${overageCount} try-ons`);
}

export async function createSubscription(
  shopDomain: string,
  tier: PricingTier
): Promise<{ confirmationUrl: string }> {
  // TODO: Implement with Shopify API
  // const client = new shopifyApi.clients.Graphql({ session });

  // const response = await client.query({
  //   data: {
  //     query: `
  //       mutation CreateSubscription($name: String!, $price: Decimal!) {
  //         appSubscriptionCreate(
  //           name: $name
  //           lineItems: [{
  //             plan: {
  //               appRecurringPricingDetails: {
  //                 price: { amount: $price, currencyCode: GBP }
  //                 interval: EVERY_30_DAYS
  //               }
  //             }
  //           }]
  //           returnUrl: "${process.env.APP_URL}/billing/confirm"
  //         ) {
  //           appSubscription {
  //             id
  //           }
  //           confirmationUrl
  //           userErrors {
  //             field
  //             message
  //           }
  //         }
  //       }
  //     `,
  //     variables: {
  //       name: PRICING_TIERS[tier].name,
  //       price: PRICING_TIERS[tier].price / 100
  //     }
  //   }
  // });

  // return response.body.data.appSubscriptionCreate;

  return { confirmationUrl: '#' };
}
