'use client';

import { useCart } from '@/services/cart.service';
import { useRouter } from 'next/navigation';
import CommercetoolsCheckout from '@/components/checkout/CommercetoolsCheckout';
import { useState } from 'react';

export default function CheckoutPage() {
  const { cart, isLoading } = useCart();
  const router = useRouter();
  const [useCommercetoolsCheckout, setUseCommercetoolsCheckout] =
    useState(true);

  // Get environment variables
  const projectKey = process.env.NEXT_PUBLIC_CTP_PROJECT_KEY;
  const region = process.env.NEXT_PUBLIC_CTP_REGION || 'europe-west1.gcp';
  const applicationKey = process.env.NEXT_PUBLIC_CTP_CHECKOUT_APPLICATION_KEY;

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  if (!cart || cart.lineItems.length === 0) {
    return (
      <div className="min-h-screen flex items-center justify-center px-4">
        <div className="text-center">
          <svg
            className="mx-auto h-24 w-24 text-neutral-400"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={1.5}
              d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"
            />
          </svg>
          <h2 className="mt-6 text-2xl font-display font-semibold text-neutral-900">
            Your cart is empty
          </h2>
          <p className="mt-2 text-neutral-600">
            Add some products to your cart to continue shopping
          </p>
          <button
            onClick={() => router.push('/')}
            className="mt-6 inline-flex items-center px-6 py-3 bg-primary-600 text-white font-medium rounded-lg hover:bg-primary-700 transition-colors"
          >
            Continue Shopping
          </button>
        </div>
      </div>
    );
  }

  // Check if commercetools configuration is available
  const hasCommercetoolsConfig = projectKey && applicationKey;

  if (!hasCommercetoolsConfig) {
    return (
      <div className="min-h-screen flex items-center justify-center px-4">
        <div className="text-center">
          <svg
            className="mx-auto h-24 w-24 text-red-400"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={1.5}
              d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L4.082 16.5c-.77.833.192 2.5 1.732 2.5z"
            />
          </svg>
          <h2 className="mt-6 text-2xl font-display font-semibold text-neutral-900">
            Checkout Configuration Missing
          </h2>
          <p className="mt-2 text-neutral-600">
            Please configure your commercetools Checkout environment variables:
          </p>
          <ul className="mt-4 text-sm text-neutral-600 space-y-1">
            <li>• NEXT_PUBLIC_CTP_PROJECT_KEY</li>
            <li>• NEXT_PUBLIC_CTP_CHECKOUT_APPLICATION_KEY</li>
            <li>• NEXT_PUBLIC_CTP_REGION (optional)</li>
          </ul>
        </div>
      </div>
    );
  }

  const handleCheckoutSuccess = () => {
    // Redirect to success page or show success message
    router.push('/checkout/success');
  };

  const handleCheckoutError = (error: string) => {
    console.error('Checkout error:', error);
    // You can show a toast notification or error message here
  };

  const handleCheckoutClose = () => {
    // Handle when user closes the checkout
    // You might want to redirect back to cart or show a confirmation
  };

  return (
    <div className="py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-display font-bold text-neutral-900">
            Checkout
          </h1>
          <p className="mt-2 text-neutral-600">
            Complete your purchase securely with commercetools Checkout
          </p>
        </div>

        {/* Toggle between checkout modes (for development/testing) */}
        <div className="mb-6 p-4 bg-neutral-50 rounded-lg">
          <div className="flex items-center space-x-4">
            <span className="text-sm font-medium text-neutral-700">
              Checkout Mode:
            </span>
            <label className="flex items-center">
              <input
                type="radio"
                name="checkoutMode"
                checked={useCommercetoolsCheckout}
                onChange={() => setUseCommercetoolsCheckout(true)}
                className="mr-2"
              />
              <span className="text-sm text-neutral-600">
                Commercetools Checkout (Recommended)
              </span>
            </label>
            <label className="flex items-center">
              <input
                type="radio"
                name="checkoutMode"
                checked={!useCommercetoolsCheckout}
                onChange={() => setUseCommercetoolsCheckout(false)}
                className="mr-2"
              />
              <span className="text-sm text-neutral-600">Custom Checkout</span>
            </label>
          </div>
        </div>

        {useCommercetoolsCheckout ? (
          <div className="bg-white rounded-lg shadow-sm border border-neutral-200 p-6">
            <CommercetoolsCheckout
              cartId={cart.id}
              projectKey={projectKey!}
              region={region}
              applicationKey={applicationKey!}
              locale="en-US"
              onSuccess={handleCheckoutSuccess}
              onError={handleCheckoutError}
              onClose={handleCheckoutClose}
              inline={true}
            />
          </div>
        ) : (
          <div className="bg-white rounded-lg shadow-sm border border-neutral-200 p-6">
            <div className="text-center py-12">
              <h3 className="text-lg font-medium text-neutral-900 mb-2">
                Custom Checkout
              </h3>
              <p className="text-neutral-600 mb-4">
                Your custom checkout implementation would go here.
              </p>
              <button
                onClick={() => setUseCommercetoolsCheckout(true)}
                className="inline-flex items-center px-4 py-2 bg-primary-600 text-white font-medium rounded-lg hover:bg-primary-700 transition-colors"
              >
                Switch to Commercetools Checkout
              </button>
            </div>
          </div>
        )}

        {/* Cart Summary */}
        <div className="mt-8 bg-white rounded-lg shadow-sm border border-neutral-200 p-6">
          <h3 className="text-lg font-medium text-neutral-900 mb-4">
            Order Summary
          </h3>
          <div className="space-y-3">
            {cart.lineItems.map((item) => (
              <div key={item.id} className="flex justify-between items-center">
                <div className="flex-1">
                  <p className="text-sm font-medium text-neutral-900">
                    {item.name?.['en-US'] || item.name?.en || 'Product'}
                  </p>
                  <p className="text-sm text-neutral-600">
                    Qty: {item.quantity}
                  </p>
                </div>
                <p className="text-sm font-medium text-neutral-900">
                  $
                  {(
                    (item.price.value.centAmount * item.quantity) /
                    100
                  ).toFixed(2)}
                </p>
              </div>
            ))}
            <div className="border-t border-neutral-200 pt-3">
              <div className="flex justify-between items-center">
                <p className="text-base font-medium text-neutral-900">Total</p>
                <p className="text-base font-medium text-neutral-900">
                  ${(cart.totalPrice.centAmount / 100).toFixed(2)}{' '}
                  {cart.totalPrice.currencyCode}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
