import { stripe } from '@/lib/stripe/server';
import { createClient } from '@/lib/supabase/server';
import { NextRequest, NextResponse } from 'next/server';

export async function POST(req: NextRequest) {
  try {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();

    if (!user) {
      return new NextResponse('Unauthorized', { status: 401 });
    }

    const { priceId, isSubscription } = await req.json();

    // In a real app, you would query Supabase for the missing stripe_customer_id
    // const { data: profile } = await supabase.from('users').select('stripe_customer_id').eq('id', user.id).single();
    const stripeCustomerId = null; // replace with profile?.stripe_customer_id

    if (stripeCustomerId) {
      // If user already has a Stripe Customer ID, redirect them to the Billing Portal to manage settings
      const stripeSession = await stripe.billingPortal.sessions.create({
        customer: stripeCustomerId,
        return_url: `${process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'}/dashboard/settings`,
      });
      return NextResponse.json({ url: stripeSession.url });
    }

    // Otherwise, create a new Stripe Checkout Session
    const checkoutSession = await stripe.checkout.sessions.create({
      mode: isSubscription ? 'subscription' : 'payment',
      payment_method_types: ['card'],
      line_items: [
        {
          price: priceId || 'price_test_placeholder', // Should come from req.json()
          quantity: 1,
        },
      ],
      success_url: `${process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'}/dashboard?success=true`,
      cancel_url: `${process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'}/#pricing`,
      metadata: {
        userId: user.id, // Store Supabase user ID inside checkout metadata to link upon payment
      },
      customer_email: user.email,
    });

    return NextResponse.json({ url: checkoutSession.url });
  } catch (error) {
    console.error('Stripe Checkout Error:', error);
    return new NextResponse('Internal Error', { status: 500 });
  }
}
