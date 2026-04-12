import { stripe } from '@/lib/stripe/server';
import { headers } from 'next/headers';
import { NextRequest, NextResponse } from 'next/server';
import Stripe from 'stripe';
import { createClient } from '@/lib/supabase/server'; // Admin client in production ideally

export async function POST(req: NextRequest) {
  const body = await req.text();
  // Ensure headers are awaited in Next.js 15+
  const reqHeaders = await headers();
  const signature = reqHeaders.get('Stripe-Signature') as string;

  let event: Stripe.Event;

  try {
    event = stripe.webhooks.constructEvent(
      body,
      signature,
      process.env.STRIPE_WEBHOOK_SECRET || ''
    );
  } catch (error: any) {
    console.error('Webhook signature verification failed.', error.message);
    return new NextResponse(`Webhook Error: ${error.message}`, { status: 400 });
  }

  // Handle the event
  const supabase = await createClient(); // Use service role for webhooks

  try {
    switch (event.type) {
      case 'checkout.session.completed':
        const checkoutSession = event.data.object as Stripe.Checkout.Session;
        if (checkoutSession.metadata?.userId) {
          // Update the user's stripe_customer_id in Supabase
          // await supabase.from('users').update({
          //   stripe_customer_id: checkoutSession.customer,
          //   stripe_subscription_status: 'active'
          // }).eq('id', checkoutSession.metadata.userId);
        }
        break;
      case 'customer.subscription.deleted':
      case 'customer.subscription.updated':
        const subscription = event.data.object as Stripe.Subscription;
        // await supabase.from('users').update({
        //   stripe_subscription_status: subscription.status,
        // }).eq('stripe_customer_id', subscription.customer);
        break;
      default:
        console.log(`Unhandled event type ${event.type}`);
    }

    return new NextResponse('Webhook fully processed', { status: 200 });
  } catch (error) {
    console.error('Error handling webhook update.', error);
    return new NextResponse('Webhook processing error', { status: 500 });
  }
}
