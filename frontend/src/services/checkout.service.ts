import axios from 'axios';

const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8080/api';

export interface CheckoutSessionRequest {
  cartId: string;
  applicationKey: string;
  futureOrderNumber?: string;
}

export interface CheckoutSessionResponse {
  id: string;
  expiryAt: string;
  lastModifiedAt: string;
  createdAt: string;
  metadata: {
    applicationKey: string;
    futureOrderNumber?: string;
  };
  activeCart: {
    cartRef: {
      id: string;
    };
  };
  state: string;
}

export interface CheckoutSessionApiResponse {
  success: boolean;
  data: CheckoutSessionResponse;
}

export const checkoutService = {
  async createCheckoutSession(
    request: CheckoutSessionRequest
  ): Promise<CheckoutSessionResponse> {
    try {
      const response = await axios.post<CheckoutSessionApiResponse>(
        `${API_BASE_URL}/v1/checkout/sessions`,
        request
      );

      return response.data.data;
    } catch (error) {
      console.error('Failed to create checkout session:', error);
      throw new Error('Failed to create checkout session');
    }
  },
};
