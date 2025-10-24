import type { ActionFunction } from '@remix-run/node';
import { json } from '@remix-run/node';
import { processVirtualTryOn } from '../services/gemini.server';
import { getSubscription, checkUsageLimit } from '../services/billing.server';

export const action: ActionFunction = async ({ request }) => {
  try {
    const { userImage, productImage, productId, shopDomain } = await request.json();

    // Validate inputs
    if (!userImage || !productImage || !productId || !shopDomain) {
      return json({ error: 'Missing required parameters' }, { status: 400 });
    }

    // Check subscription & usage limits
    const subscription = await getSubscription(shopDomain);
    if (!subscription || subscription.status !== 'ACTIVE') {
      return json({ error: 'No active subscription' }, { status: 403 });
    }

    const usage = await checkUsageLimit(shopDomain, subscription.tier);
    if (usage.exceeded) {
      return json({
        error: 'Usage limit exceeded',
        details: {
          current: usage.current,
          limit: usage.limit
        }
      }, { status: 429 });
    }

    // Process virtual try-on
    const apiKey = process.env.GEMINI_API_KEY || process.env.API_KEY;
    if (!apiKey) {
      return json({ error: 'API key not configured' }, { status: 500 });
    }

    const result = await processVirtualTryOn({
      userImage,
      productImage,
      apiKey
    });

    return json({ resultImage: result });
  } catch (error) {
    console.error('Virtual try-on error:', error);
    return json({
      error: error instanceof Error ? error.message : 'Failed to process virtual try-on'
    }, { status: 500 });
  }
};
