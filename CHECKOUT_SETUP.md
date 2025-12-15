# Commercetools Checkout Integration

This project now includes commercetools Checkout integration for a seamless, secure checkout experience.

## Setup Instructions

### 1. Backend Configuration

Update your `backend/.env` file with the following variables:

```env
# Commerce Tools (CTP) Configuration
CTP_CLIENT_ID=your_client_id_here
CTP_CLIENT_SECRET=your_client_secret_here
CTP_PROJECT_KEY=your_project_key_here
CTP_AUTH_URL=https://auth.europe-west1.gcp.commercetools.com
CTP_API_URL=https://api.europe-west1.gcp.commercetools.com
CTP_SCOPES=manage_project:your_project_key manage_sessions:your_project_key

# Checkout Configuration
CTP_CHECKOUT_APPLICATION_KEY=your_checkout_application_key_here
```

### 2. Frontend Configuration

Update your `frontend/.env.local` file with:

```env
# API Configuration
NEXT_PUBLIC_API_URL=http://localhost:8080/api

# Commercetools Configuration
NEXT_PUBLIC_CTP_PROJECT_KEY=your_project_key_here
NEXT_PUBLIC_CTP_REGION=europe-west1.gcp
NEXT_PUBLIC_CTP_CHECKOUT_APPLICATION_KEY=your_checkout_application_key_here
```

### 3. Commercetools Setup

Before using the checkout, ensure you have:

1. **API Client**: Create an API client in the Merchant Center with these scopes:
   - `manage_orders:{projectKey}`
   - `manage_sessions:{projectKey}`

2. **Checkout Application**: Configure a Checkout Application in the Merchant Center:
   - Go to Settings > Checkout
   - Create a new Application
   - Note the Application Key for your environment variables

3. **Payment Connectors**: Install and configure payment connectors for your desired payment methods

### 4. Installation

The commercetools Checkout Browser SDK is already installed. If you need to reinstall:

```bash
cd frontend
npm install @commercetools/checkout-browser-sdk
```

## Usage

### Basic Integration

The checkout page (`/checkout`) now includes:

- **Commercetools Checkout UI**: Full-featured checkout with payment processing
- **Fallback Mode**: Toggle to custom checkout implementation
- **Session Management**: Automatic creation of checkout sessions
- **Error Handling**: Comprehensive error handling and retry mechanisms

### API Endpoints

- `POST /api/v1/checkout/sessions`: Create a new checkout session

### Components

- `CommercetoolsCheckout`: Main checkout component
- `CheckoutSuccessPage`: Post-checkout success page

## Features

- ✅ Real commercetools Session API integration
- ✅ Secure payment processing
- ✅ Multiple payment methods support
- ✅ Responsive design
- ✅ Error handling and retry logic
- ✅ Session management
- ✅ Inline and fullscreen checkout modes
- ✅ Success/error page handling

## Development

### Testing the Integration

1. Start the backend server:
   ```bash
   cd backend
   npm run dev
   ```

2. Start the frontend:
   ```bash
   cd frontend
   npm run dev
   ```

3. Add items to cart and navigate to `/checkout`

### Troubleshooting

**Common Issues:**

1. **"Checkout Configuration Missing"**: Ensure all environment variables are set correctly
2. **"Authentication failed"**: Your API client needs `manage_sessions:{projectKey}` scope
3. **"Failed to create checkout session"**: Check your Application Key exists in Merchant Center
4. **Checkout UI not loading**: Verify your region and project key settings

**Debug Mode:**

The checkout component includes debug logging. Check browser console and backend logs for detailed error messages.

## Customization

### Checkout Modes

- **Complete Checkout**: Full checkout flow including shipping and billing
- **Payment Only**: Payment processing only (for pre-configured carts)

### Styling

The checkout UI uses commercetools' default styling but can be customized through:
- CSS overrides
- Theme configuration
- Custom wrapper components

### Event Handling

The `CommercetoolsCheckout` component supports:
- `onSuccess`: Called when checkout completes successfully
- `onError`: Called when errors occur
- `onClose`: Called when user closes checkout

## Next Steps

1. Configure your payment connectors in the Merchant Center
2. Test with different payment methods
3. Customize the success/error pages
4. Add order confirmation emails
5. Implement order tracking

For more information, see the [commercetools Checkout documentation](https://docs.commercetools.com/checkout/).