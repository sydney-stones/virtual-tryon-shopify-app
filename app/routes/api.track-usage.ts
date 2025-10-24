import type { ActionFunction } from '@remix-run/node';
import { json } from '@remix-run/node';
import { trackUsage } from '../services/billing.server';
import { getSubscription } from '../services/billing.server';

export const action: ActionFunction = async ({ request }) => {
  try {
    const { shopDomain, productId } = await request.json();

    // Validate inputs
    if (!shopDomain || !productId) {
      return json({ error: 'Missing required parameters' }, { status: 400 });
    }

    // Get subscription to know the tier
    const subscription = await getSubscription(shopDomain);
    if (!subscription) {
      return json({ error: 'No subscription found' }, { status: 404 });
    }

    // Track usage
    await trackUsage({
      shopDomain,
      productId,
      tier: subscription.tier,
      timestamp: new Date()
    });

    return json({ success: true });
  } catch (error) {
    console.error('Usage tracking error:', error);
    return json({
      error: error instanceof Error ? error.message : 'Failed to track usage'
    }, { status: 500 });
  }
};
