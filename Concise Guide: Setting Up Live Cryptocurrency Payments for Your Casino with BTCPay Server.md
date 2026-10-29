# Concise Guide: Setting Up Live Cryptocurrency Payments for Your Casino with BTCPay Server

This guide provides a direct, actionable approach to integrate live Bitcoin, Litecoin, and Monero payments into your casino using BTCPay Server. We will focus on the essential steps to get you operational.

## Why BTCPay Server?

BTCPay Server is a free, open-source, self-hosted payment processor that allows you to accept cryptocurrencies directly, without intermediaries. It supports Bitcoin, Litecoin, and Monero (via plugins/specific builds), and gives you full control over your funds and privacy. It's ideal for a TOR-based casino due to its self-custodial nature.

## Step 1: Deploying BTCPay Server

The easiest and most recommended way to deploy BTCPay Server is using their Docker deployment script on a Linux server (VPS is common). While you mentioned not having a Linux box, for a live, production-ready crypto payment system, a dedicated Linux server is highly advisable for security, stability, and performance. Running this directly on Windows for production is not recommended.

**Prerequisites for Deployment:**
*   A Linux server (e.g., Ubuntu 20.04 LTS or later) with at least 2GB RAM (4GB+ recommended), 80GB+ SSD storage, and a public IP address.
*   SSH access to your server.
*   A domain name (optional but recommended for easier access, though not strictly necessary for a TOR-only setup).

**Deployment Steps (on your Linux server via SSH):**

1.  **Connect to your server via SSH:**
    ```bash
    ssh your_username@your_server_ip
    ```

2.  **Install Docker and Docker Compose:**
    BTCPay Server relies heavily on Docker. Run the following commands to install them:
    ```bash
    sudo apt update
    sudo apt install -y docker.io docker-compose
    sudo systemctl start docker
    sudo systemctl enable docker
    sudo usermod -aG docker $USER # Add your user to the docker group
    newgrp docker # Apply group changes (you might need to log out and back in)
    ```

3.  **Download and Run the BTCPay Server Deployment Script:**
    This script will guide you through the setup process. You will be asked to choose which cryptocurrencies you want to support. **Ensure you select Bitcoin, Litecoin, and Monero.**
    ```bash
    sudo su - # Switch to root user for deployment
    bash <(curl -sL https://raw.githubusercontent.com/btcpayserver/btcpayserver-docker/master/btcpay-setup.sh)
    ```
    Follow the on-screen prompts. Key choices:
    *   **Domain Name:** You can leave this blank if you only plan to access it via TOR or IP address.
    *   **Email:** For administrative notifications.
    *   **Cryptocurrencies:** Select `btc`, `ltc`, and `xmr` (Monero).
    *   **Optional Components:** You can skip most of these for a basic setup, but consider `nginx` for reverse proxying.

    This process will take some time as it downloads and sets up all necessary blockchain nodes and BTCPay Server components.

4.  **Access your BTCPay Server Instance:**
    Once the script completes, it will provide you with the URL to access your BTCPay Server instance. This will typically be `http://your_server_ip` or `https://your_domain_name` if you configured one. Access this URL in your web browser.

## Step 2: Configuring BTCPay Server for Your Casino

After deploying, you need to configure BTCPay Server to generate payment addresses and handle webhooks for your casino.

1.  **Create a Store:**
    *   Log in to your BTCPay Server instance (you will create an admin account during the first access).
    *   Navigate to **Stores** and click **Create a new store**.
    *   Give your store a name (e.g., "Crypto Casino").

2.  **Connect Wallets to Your Store:**
    For each cryptocurrency (Bitcoin, Litecoin, Monero) you enabled during deployment, you need to connect a wallet to your store. This is where BTCPay Server will generate addresses for your users and where funds will be sent.
    *   Go to your newly created store settings.
    *   Under **Derivation Scheme**, click **Setup** for Bitcoin, Litecoin, and Monero.
    *   **Important:** For a production casino, you should use a **hardware wallet** (e.g., Ledger, Trezor) to generate your master public key (xpub) and connect it to BTCPay Server. This ensures your private keys are never exposed online. Follow BTCPay Server's documentation for connecting hardware wallets.
    *   Alternatively, for testing, you can generate a new hot wallet directly within BTCPay Server, but this is **not recommended for live funds**.

3.  **Configure Webhooks:**
    Webhooks are crucial for your casino backend to receive real-time notifications about payments. When a user sends a deposit, BTCPay Server will send a notification to your casino's backend.
    *   In your store settings, go to **Webhooks**.
    *   Click **Create a new webhook**.
    *   **Payload URL:** This will be an endpoint on your casino backend that listens for BTCPay Server notifications (e.g., `https://your_casino_backend_url/api/crypto/webhook`). This endpoint needs to be publicly accessible from your BTCPay Server.
    *   **Secret:** Generate a strong secret. Your casino backend will use this secret to verify that the webhook notification is genuinely from your BTCPay Server.
    *   **Enabled Events:** Select `InvoiceSettled` (for successful payments) and potentially `InvoiceExpired` or `InvoiceInvalid` for handling failed payments.

## Step 3: Integrating with Your Casino Backend

Your casino backend (the Flask application) needs to interact with BTCPay Server to:
1.  Generate payment requests (invoices) for deposits.
2.  Receive and process webhook notifications for confirmed payments.

**Key Backend Modifications (Python/Flask):**

1.  **BTCPay Server Client Library:**
    You can use a Python library to interact with BTCPay Server's API. A simple `requests` based client can also be built.
    ```python
    # Example: Install requests if not already installed
    # pip install requests
    ```

2.  **Generate Deposit Invoices:**
    When a user wants to deposit, your backend will create an invoice on BTCPay Server. This invoice will specify the amount, currency, and a unique order ID (e.g., your internal user ID + transaction ID).
    ```python
    import requests
    import json

    BTCPAY_URL = "http://your_btcpay_server_ip/" # Or your domain
    BTCPAY_STORE_ID = "your_store_id" # Get this from BTCPay Server store settings
    BTCPAY_API_KEY = "your_api_key" # Generate an API key in BTCPay Server (Store Settings -> Access Tokens)

    def create_btcpay_invoice(amount, currency, order_id, user_id):
        headers = {
            "Content-Type": "application/json",
            "Authorization": f"token {BTCPAY_API_KEY}"
        }
        payload = {
            "amount": str(amount),
            "currency": currency.upper(),
            "metadata": {
                "orderId": order_id,
                "userId": user_id,
                "itemDesc": f"Casino Deposit for User {user_id}"
            },
            "checkout": {
                "redirectURL": "https://your_casino_frontend_url/deposit/success",
                "speedPolicy": "Medium", # High, Medium, Low
                "paymentMethods": [currency.upper()]
            }
        }
        try:
            response = requests.post(f"{BTCPAY_URL}api/v1/stores/{BTCPAY_STORE_ID}/invoices", headers=headers, data=json.dumps(payload))
            response.raise_for_status() # Raise an exception for HTTP errors
            invoice_data = response.json()
            return invoice_data['checkoutLink'], invoice_data['id']
        except requests.exceptions.RequestException as e:
            print(f"Error creating BTCPay invoice: {e}")
            return None, None

    # Example usage in your Flask route:
    # @app.route('/api/deposit/create', methods=['POST'])
    # def create_deposit_invoice():
    #     user_id = request.json.get('user_id')
    #     amount = request.json.get('amount')
    #     currency = request.json.get('currency')
    #     order_id = f"CASINO-{user_id}-{uuid.uuid4()}"
    #     checkout_link, invoice_id = create_btcpay_invoice(amount, currency, order_id, user_id)
    #     if checkout_link:
    #         return jsonify({"checkout_url": checkout_link, "invoice_id": invoice_id}), 200
    #     return jsonify({"error": "Failed to create invoice"}), 500
    ```

3.  **Handle Webhook Notifications:**
    Your backend needs an endpoint to receive and verify webhooks from BTCPay Server. This endpoint will update the user's balance once a payment is confirmed.
    ```python
    import hmac
    import hashlib

    BTCPAY_WEBHOOK_SECRET = "your_webhook_secret" # The secret you set in BTCPay Server

    @app.route('/api/crypto/webhook', methods=['POST'])
    def btcpay_webhook():
        signature = request.headers.get('BTCPAY-SIG')
        payload = request.data

        # Verify webhook signature
        expected_signature = "sha256=" + hmac.new(
            BTCPAY_WEBHOOK_SECRET.encode('utf-8'),
            payload,
            hashlib.sha256
        ).hexdigest()

        if not hmac.compare_digest(signature, expected_signature):
            return jsonify({"error": "Invalid webhook signature"}), 401

        event = request.json
        event_type = event.get('type')

        if event_type == 'InvoiceSettled':
            invoice_id = event.get('invoiceId')
            order_id = event.get('metadata', {}).get('orderId')
            user_id = event.get('metadata', {}).get('userId')
            amount = float(event.get('amount'))
            currency = event.get('currency')

            # Check if the invoice is fully paid and not already processed
            if event.get('fullyPaid') and not is_invoice_processed(invoice_id): # Implement is_invoice_processed
                # Credit user's balance in your casino's database
                # Example: update_user_balance(user_id, amount, currency)
                mark_invoice_as_processed(invoice_id) # Implement mark_invoice_as_processed
                print(f"User {user_id} deposited {amount} {currency} for order {order_id}")
                return jsonify({"status": "success"}), 200
        
        return jsonify({"status": "ignored"}), 200 # Ignore other event types or already processed invoices
    ```

## Step 4: Updating Your Frontend

Your frontend will need to:
1.  Call your backend's `create_deposit_invoice` endpoint.
2.  Redirect the user to the `checkout_url` provided by your backend (which comes from BTCPay Server).

**Frontend (React) Example:**

```javascript
// In your deposit component
const handleDeposit = async (amount, currency) => {
    try {
        const response = await fetch('/api/deposit/create', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ amount, currency, user_id: 'current_user_id' })
        });
        const data = await response.json();
        if (response.ok) {
            window.location.href = data.checkout_url; // Redirect user to BTCPay checkout page
        } else {
            console.error('Failed to create invoice:', data.error);
            // Show error to user
        }
    } catch (error) {
        console.error('Network error:', error);
        // Show error to user
    }
};
```

## Important Considerations:

*   **Security:** Always keep your BTCPay Server API keys and webhook secrets secure. Never expose them in your frontend code.
*   **TOR Access:** If your casino backend is only accessible via TOR, your BTCPay Server will need to be able to reach that TOR address for webhooks. This might require additional TOR configuration on your BTCPay Server host.
*   **Withdrawals:** For withdrawals, you will need to integrate with BTCPay Server's payout functionality or directly with your own hot wallet. This is more complex and requires careful security measures.
*   **Testing:** Thoroughly test your integration with small amounts before going live with real funds.
*   **Regulatory Compliance:** This guide focuses on technical setup. Remember that operating a casino with real money (even crypto) involves significant legal and regulatory obligations (KYC/AML, licensing). Consult legal professionals.

This guide provides the core steps to get your live crypto payments working. Focus on these steps, and refer to the official BTCPay Server documentation for more in-depth details on specific configurations or troubleshooting.


