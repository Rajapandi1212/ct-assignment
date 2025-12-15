'use client';

import { useEffect, useRef, useState, useCallback } from 'react';
import { checkoutFlow, close } from '@commercetools/checkout-browser-sdk';
import { checkoutService } from '@/services/checkout.service';

interface CommercetoolsCheckoutProps {
  cartId: string;
  projectKey: string;
  region: string;
  applicationKey: string;
  locale?: string;
  onSuccess?: () => void;
  onError?: (error: string) => void;
  onClose?: () => void;
  inline?: boolean;
}

export default function CommercetoolsCheckout({
  cartId,
  projectKey,
  region,
  applicationKey,
  locale = 'en-US',
  onSuccess,
  onError,
  onClose,
  inline = false,
}: CommercetoolsCheckoutProps) {
  const [sessionId, setSessionId] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const checkoutRef = useRef<HTMLDivElement>(null);
  const isInitialized = useRef(false);
  const sessionCreated = useRef(false);

  // Stable error handler
  const handleError = useCallback(
    (errorMessage: string) => {
      setError(errorMessage);
      onError?.(errorMessage);
    },
    [onError]
  );

  // Create checkout session
  useEffect(() => {
    // Prevent duplicate session creation
    if (sessionCreated.current || !cartId || !applicationKey) {
      return;
    }

    const createSession = async () => {
      try {
        sessionCreated.current = true;
        setIsLoading(true);
        setError(null);

        console.log('Creating checkout session for cart:', cartId);

        const session = await checkoutService.createCheckoutSession({
          cartId,
          applicationKey,
        });

        console.log('Checkout session created:', session.id);
        setSessionId(session.id);
      } catch (err) {
        const errorMessage =
          err instanceof Error
            ? err.message
            : 'Failed to create checkout session';
        console.error('Session creation failed:', errorMessage);
        handleError(errorMessage);
        sessionCreated.current = false; // Allow retry
      } finally {
        setIsLoading(false);
      }
    };

    createSession();
  }, [cartId, applicationKey, handleError]);

  // Initialize checkout flow
  useEffect(() => {
    if (sessionId && !isInitialized.current) {
      isInitialized.current = true;

      try {
        console.log('Initializing checkout flow with session:', sessionId);

        checkoutFlow({
          projectKey,
          region,
          sessionId,
          locale,
          logInfo: true,
          logWarn: true,
          logError: true,
          skipPaymentSuccessPage: false,
          skipPaymentErrorPage: false,
        });

        console.log('Checkout flow initialized successfully');
      } catch (err) {
        const errorMessage =
          err instanceof Error ? err.message : 'Failed to initialize checkout';
        console.error('Checkout initialization failed:', errorMessage);
        handleError(errorMessage);
      }
    }

    // Cleanup function
    return () => {
      if (isInitialized.current) {
        try {
          close();
        } catch (err) {
          console.warn('Error closing checkout:', err);
        }
      }
    };
  }, [sessionId, projectKey, region, locale, handleError]);

  const handleRetry = () => {
    console.log('Retrying checkout session creation');
    setError(null);
    setSessionId(null);
    isInitialized.current = false;
    sessionCreated.current = false; // Reset the session creation flag
    setIsLoading(true);
  };

  const handleClose = () => {
    try {
      close();
      onClose?.();
    } catch (err) {
      console.warn('Error closing checkout:', err);
    }
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center p-8">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-600"></div>
        <span className="ml-3 text-neutral-600">Initializing checkout...</span>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-red-50 border border-red-200 rounded-lg p-6">
        <div className="flex items-center">
          <svg
            className="h-5 w-5 text-red-400"
            viewBox="0 0 20 20"
            fill="currentColor"
          >
            <path
              fillRule="evenodd"
              d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z"
              clipRule="evenodd"
            />
          </svg>
          <h3 className="ml-3 text-sm font-medium text-red-800">
            Checkout Error
          </h3>
        </div>
        <div className="mt-2 text-sm text-red-700">{error}</div>
        <div className="mt-4">
          <button
            onClick={handleRetry}
            className="bg-red-100 hover:bg-red-200 text-red-800 px-4 py-2 rounded-md text-sm font-medium transition-colors"
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  if (inline) {
    return (
      <div className="w-full">
        <div className="mb-4 flex justify-between items-center">
          <h3 className="text-lg font-medium text-neutral-900">
            Complete Your Order
          </h3>
          <button
            onClick={handleClose}
            className="text-neutral-400 hover:text-neutral-600 transition-colors"
          >
            <svg
              className="h-6 w-6"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>
        </div>
        {/* This div will contain the inline checkout */}
        <div data-ctc ref={checkoutRef} className="min-h-[400px]" />
      </div>
    );
  }

  // For fullscreen mode, the checkout will render automatically
  return null;
}
