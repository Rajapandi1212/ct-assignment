import { ctClientConfig } from '../../config/ct';
import logger from '../../utils/logger';

export interface CheckoutSessionRequest {
  cartId: string;
  applicationKey?: string;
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

export class CheckoutService {
  private readonly sessionApiUrl: string;
  private readonly projectKey: string;

  constructor() {
    // Extract region from auth URL (e.g., https://auth.europe-west1.gcp.commercetools.com)
    const region = this.extractRegionFromUrl(ctClientConfig.authUrl);
    this.sessionApiUrl = `https://session.${region}.commercetools.com`;
    this.projectKey = ctClientConfig.projectKey;
  }

  private extractRegionFromUrl(url: string): string {
    // Extract region from URLs like https://auth.europe-west1.gcp.commercetools.com
    const match = url.match(/auth\.([^.]+\.gcp)\.commercetools\.com/);
    if (match) {
      return match[1];
    }
    // Fallback for other URL patterns
    return 'europe-west1.gcp';
  }

  private async getAccessToken(): Promise<string> {
    const authUrl = `${ctClientConfig.authUrl}/oauth/token`;

    const response = await fetch(authUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded',
        Authorization: `Basic ${Buffer.from(`${ctClientConfig.clientId}:${ctClientConfig.clientSecret}`).toString('base64')}`,
      },
      body: new URLSearchParams({
        grant_type: 'client_credentials',
        // scope: `manage_sessions:${this.projectKey}`
      }),
    });

    if (!response.ok) {
      const error = await response.text();
      logger.error('Failed to get access token for checkout session', {
        error,
      });
      throw new Error('Failed to authenticate for checkout session');
    }

    const data = await response.json();
    return data.access_token;
  }

  async createCheckoutSession(
    request: CheckoutSessionRequest
  ): Promise<CheckoutSessionResponse> {
    try {
      const accessToken = await this.getAccessToken();
      const sessionUrl = `${this.sessionApiUrl}/${this.projectKey}/sessions`;

      // Use the application key from request or fall back to config
      const applicationKey =
        request.applicationKey || ctClientConfig.checkoutApplicationKey;

      const sessionPayload = {
        cart: {
          cartRef: {
            id: request.cartId,
          },
        },
        metadata: {
          applicationKey,
          ...(request.futureOrderNumber && {
            futureOrderNumber: request.futureOrderNumber,
          }),
        },
      };

      logger.info('Creating checkout session', {
        cartId: request.cartId,
        applicationKey,
        sessionUrl,
      });

      const response = await fetch(sessionUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${accessToken}`,
        },
        body: JSON.stringify(sessionPayload),
      });

      if (!response.ok) {
        const error = await response.text();
        logger.error('Failed to create checkout session', {
          status: response.status,
          error,
          cartId: request.cartId,
        });
        throw new Error(
          `Failed to create checkout session: ${response.status} ${error}`
        );
      }

      const sessionData = await response.json();
      logger.info('Checkout session created successfully', {
        sessionId: sessionData.id,
      });

      return sessionData;
    } catch (error) {
      logger.error('Error creating checkout session', { error: error.message });
      throw error;
    }
  }
}

export const checkoutService = new CheckoutService();
