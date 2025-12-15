import { Router, Request, Response } from 'express';
import { checkoutService, CheckoutSessionRequest } from './checkout-service';
import logger from '../../utils/logger';

const CheckoutRouter = Router();

/**
 * POST /api/v1/checkout/sessions
 * Create a new checkout session
 */
CheckoutRouter.post('/sessions', async (req: Request, res: Response) => {
  try {
    const { cartId, applicationKey, futureOrderNumber } =
      req.body as CheckoutSessionRequest;

    // Validate required fields
    if (!cartId) {
      return res.status(400).json({
        error: 'cartId is required',
      });
    }

    logger.info('Creating checkout session', { cartId, applicationKey });

    const session = await checkoutService.createCheckoutSession({
      cartId,
      applicationKey,
      futureOrderNumber,
    });

    res.status(201).json({
      success: true,
      data: session,
    });
  } catch (error) {
    logger.error('Error in checkout session creation endpoint', {
      error: error.message,
    });

    res.status(500).json({
      error: 'Failed to create checkout session',
      message: error.message,
    });
  }
});

export default CheckoutRouter;
