'use client'

import { Button } from '@/components/ui/button'
import { useState } from 'react'
import { toast } from 'sonner'

export function ManageBillingButton() {
  const [loading, setLoading] = useState(false);

  const handleManageBilling = async () => {
    try {
      setLoading(true);
      const response = await fetch('/api/stripe/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ isSubscription: true }),
      });
      const data = await response.json();
      if (data.url) {
        window.location.href = data.url;
      } else {
        toast.error('Could not initiate billing portal.');
      }
    } catch (err) {
      console.error('Billing portal error:', err);
      toast.error('An error occurred during billing setup.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <Button 
      size="sm" 
      variant="outline" 
      onClick={handleManageBilling}
      disabled={loading}
      className="w-full h-10 rounded-xl border-primary/30 hover:bg-primary/5 text-primary text-xs font-bold uppercase tracking-widest"
    >
      {loading ? 'Loading...' : 'Manage billing'}
    </Button>
  )
}
