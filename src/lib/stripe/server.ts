import { Stripe } from 'stripe';

// Initialize server-side Stripe
export const stripe = new Stripe(process.env.STRIPE_SECRET_KEY || '', {
  // @ts-ignore
  apiVersion: '2026-03-25.dahlia',
  appInfo: {
    name: 'FitTrack Pro',
    version: '0.1.0'
  }
});
