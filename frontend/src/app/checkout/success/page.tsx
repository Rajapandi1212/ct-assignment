'use client';

import { useRouter } from 'next/navigation';
import { useEffect } from 'react';

export default function CheckoutSuccessPage() {
  const router = useRouter();

  useEffect(() => {
    // You might want to clear the cart here or perform other cleanup
    // clearCart();
  }, []);

  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <div className="text-center max-w-md">
        <div className="mx-auto flex items-center justify-center h-16 w-16 rounded-full bg-green-100 mb-6">
          <svg
            className="h-8 w-8 text-green-600"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M5 13l4 4L19 7"
            />
          </svg>
        </div>

        <h1 className="text-3xl font-display font-bold text-neutral-900 mb-4">
          Order Successful!
        </h1>

        <p className="text-neutral-600 mb-8">
          Thank you for your purchase. Your order has been successfully
          processed and you will receive a confirmation email shortly.
        </p>

        <div className="space-y-4">
          <button
            onClick={() => router.push('/orders')}
            className="w-full inline-flex items-center justify-center px-6 py-3 bg-primary-600 text-white font-medium rounded-lg hover:bg-primary-700 transition-colors"
          >
            View My Orders
          </button>

          <button
            onClick={() => router.push('/')}
            className="w-full inline-flex items-center justify-center px-6 py-3 bg-neutral-100 text-neutral-700 font-medium rounded-lg hover:bg-neutral-200 transition-colors"
          >
            Continue Shopping
          </button>
        </div>
      </div>
    </div>
  );
}
