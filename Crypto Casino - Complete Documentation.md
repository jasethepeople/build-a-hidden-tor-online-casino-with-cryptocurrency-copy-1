# Crypto Casino - Complete Documentation

## Table of Contents
1. [Overview](#overview)
2. [Features](#features)
3. [Architecture](#architecture)
4. [Installation](#installation)
5. [Configuration](#configuration)
6. [Usage](#usage)
7. [Security](#security)
8. [API Documentation](#api-documentation)
9. [Troubleshooting](#troubleshooting)
10. [Legal Disclaimer](#legal-disclaimer)

## Overview

The Crypto Casino is a fully functional online gambling platform designed for the TOR network. It provides a secure, anonymous gambling experience with cryptocurrency payments and multiple casino games.

### Key Features
- **Anonymous Access**: Accessible only through TOR network
- **Cryptocurrency Support**: Bitcoin (BTC), Litecoin (LTC), and Monero (XMR)
- **Multiple Games**: Slots, Blackjack, Poker, and Roulette
- **Secure Payments**: Advanced cryptocurrency payment processing
- **User Management**: Registration, authentication, and wallet management
- **Responsive Design**: Works on desktop and mobile devices

## Features

### Casino Games

#### 1. Slot Machine
- 3-reel slot machine with emoji symbols
- Multiple payout combinations
- Configurable bet amounts
- Real-time balance updates

#### 2. Blackjack (21)
- Standard blackjack rules
- Hit, Stand, and Double options
- Dealer AI with proper game logic
- Card visualization with suits

#### 3. Poker (5-Card Draw)
- Player vs. Dealer poker
- Hand ranking system
- Automatic hand evaluation
- Payout based on hand strength

#### 4. Roulette
- European roulette (0-36)
- Multiple betting options (red/black, odd/even, numbers)
- Real-time spin results
- Comprehensive payout system

### Cryptocurrency Integration

#### Supported Currencies
- **Bitcoin (BTC)**: Primary cryptocurrency
- **Litecoin (LTC)**: Fast transactions
- **Monero (XMR)**: Enhanced privacy

#### Payment Features
- Unique deposit addresses per user
- Real-time transaction monitoring
- Automatic balance updates
- Withdrawal processing
- Exchange rate integration

### Security Features
- TOR-only access
- No IP logging
- Encrypted communications
- Secure session management
- Private key protection

## Architecture

### Backend (Flask)
```
casino-backend/
├── src/
│   ├── main.py                 # Main Flask application
│   ├── models/
│   │   ├── user.py            # User model
│   │   ├── casino.py          # Casino models (Wallet, GameSession, Transaction)
│   │   ├── games.py           # Game engines
│   │   └── crypto_payments.py # Cryptocurrency payment system
│   ├── routes/
│   │   ├── user.py            # User authentication routes
│   │   ├── casino.py          # Casino game routes
│   │   └── crypto_payments.py # Payment routes
│   ├── static/                # Static files
│   └── database/
│       └── app.db             # SQLite database
├── venv/                      # Python virtual environment
└── requirements.txt           # Python dependencies
```

### Frontend (React)
```
casino-frontend/
├── src/
│   ├── App.jsx                # Main React component
│   ├── components/            # UI components
│   ├── assets/                # Static assets
│   └── main.jsx               # Entry point
├── public/                    # Public files
└── package.json               # Node.js dependencies
```

### Database Schema

#### Users Table
- id (Primary Key)
- username (Unique)
- email
- created_at

#### Wallets Table
- id (Primary Key)
- user_id (Foreign Key)
- bitcoin_balance
- litecoin_balance
- monero_balance
- created_at

#### Game Sessions Table
- id (Primary Key)
- user_id (Foreign Key)
- game_type (slots, blackjack, poker, roulette)
- bet_amount
- bet_currency
- result (win, lose, draw)
- payout
- game_data (JSON)
- created_at

#### Transactions Table
- id (Primary Key)
- user_id (Foreign Key)
- transaction_type (deposit, withdrawal, bet, payout)
- currency
- amount
- status (pending, completed, failed)
- transaction_hash
- created_at

## Installation

### Prerequisites
- Ubuntu 22.04 or similar Linux distribution
- Python 3.11+
- Node.js 20+
- Tor daemon
- Git

### Quick Installation
```bash
# Clone the repository (if available)
git clone <repository-url>
cd crypto-casino

# Run the automated deployment script
chmod +x deploy_casino_tor.sh
./deploy_casino_tor.sh
```

### Manual Installation

#### 1. Install System Dependencies
```bash
sudo apt update
sudo apt install -y tor nginx python3 python3-pip python3-venv nodejs npm git curl
```

#### 2. Set Up Backend
```bash
cd casino-backend
python3 -m venv venv
source venv/bin/activate
pip install flask flask-cors flask-sqlalchemy
```

#### 3. Set Up Frontend
```bash
cd casino-frontend
npm install
```

#### 4. Configure TOR
```bash
# Edit /etc/tor/torrc
sudo nano /etc/tor/torrc

# Add the following lines:
HiddenServiceDir /var/lib/tor/crypto_casino/
HiddenServicePort 80 127.0.0.1:5000

# Restart Tor
sudo systemctl restart tor
```

#### 5. Get Onion Address
```bash
sudo cat /var/lib/tor/crypto_casino/hostname
```

## Configuration

### Environment Variables
Create a `.env` file in the backend directory:
```
SECRET_KEY=your-secret-key-here
DATABASE_URL=sqlite:///app.db
FLASK_ENV=production
```

### TOR Configuration
The TOR configuration is located in `/etc/tor/torrc`:
```
HiddenServiceDir /var/lib/tor/crypto_casino/
HiddenServicePort 80 127.0.0.1:5000
```

### Security Settings
- Change default secret keys
- Configure proper file permissions
- Set up firewall rules
- Enable automatic updates

## Usage

### Starting the Casino

#### Development Mode
```bash
# Start backend
cd casino-backend
source venv/bin/activate
python src/main.py

# Start frontend (in another terminal)
cd casino-frontend
npm run dev
```

#### Production Mode
```bash
# Start as systemd service
sudo systemctl start crypto-casino
sudo systemctl enable crypto-casino
```

### Accessing the Casino
1. Install Tor Browser
2. Navigate to your onion address: `http://your-onion-address.onion`
3. Register a new account or login
4. Add cryptocurrency to your wallet
5. Start playing games!

### User Workflow
1. **Registration**: Create account with username and email
2. **Deposit**: Add cryptocurrency to wallet
3. **Gaming**: Play slots, blackjack, poker, or roulette
4. **Withdrawal**: Cash out winnings to external wallet

## Security

### Operational Security (OPSEC)
- Server only accessible via TOR
- No clearnet connections
- No IP address logging
- Encrypted data storage
- Secure session management

### Cryptocurrency Security
- Hot wallet for operational funds
- Cold storage for reserves
- Multi-signature support (future)
- Regular security audits
- Backup procedures

### Privacy Protection
- Anonymous user registration
- No KYC requirements
- TOR-only access
- Encrypted communications
- No third-party tracking

### Backup and Recovery
```bash
# Create backup
./backup_casino.sh

# Restore from backup
sudo cp -r backup/crypto_casino/ /var/lib/tor/
sudo chown -R debian-tor:debian-tor /var/lib/tor/crypto_casino/
sudo systemctl restart tor
```

## API Documentation

### Authentication Endpoints

#### POST /api/casino/register
Register a new user account.
```json
{
  "username": "string",
  "email": "string"
}
```

#### POST /api/casino/login
Login with existing account.
```json
{
  "username": "string"
}
```

### Wallet Endpoints

#### GET /api/casino/wallet
Get user wallet information.

#### POST /api/casino/wallet/deposit
Simulate a deposit (demo purposes).
```json
{
  "currency": "BTC|LTC|XMR",
  "amount": "number"
}
```

### Game Endpoints

#### POST /api/casino/games/slots
Play slots game.
```json
{
  "bet_amount": "number",
  "bet_currency": "BTC|LTC|XMR"
}
```

#### POST /api/casino/games/blackjack/start
Start a blackjack game.
```json
{
  "bet_amount": "number",
  "bet_currency": "BTC|LTC|XMR"
}
```

#### POST /api/casino/games/blackjack/hit
Hit in blackjack game.

#### POST /api/casino/games/blackjack/stand
Stand in blackjack game.

#### POST /api/casino/games/roulette
Play roulette.
```json
{
  "bets": [
    {
      "type": "red|black|odd|even|number",
      "value": "number (for number bets)",
      "amount": "number"
    }
  ],
  "bet_currency": "BTC|LTC|XMR"
}
```

#### POST /api/casino/games/poker
Play poker.
```json
{
  "bet_amount": "number",
  "bet_currency": "BTC|LTC|XMR"
}
```

### Cryptocurrency Endpoints

#### POST /api/crypto/deposit/create
Create a new deposit request.
```json
{
  "currency": "BTC|LTC|XMR",
  "amount": "number"
}
```

#### GET /api/crypto/deposit/status/{transaction_id}
Check deposit status.

#### POST /api/crypto/withdrawal/create
Create a withdrawal request.
```json
{
  "currency": "BTC|LTC|XMR",
  "amount": "number",
  "destination_address": "string"
}
```

#### GET /api/crypto/exchange-rates
Get current exchange rates.

## Troubleshooting

### Common Issues

#### TOR Service Not Starting
```bash
# Check Tor status
sudo systemctl status tor

# Check Tor logs
sudo journalctl -u tor -f

# Verify configuration
sudo tor --verify-config
```

#### Onion Address Not Generated
```bash
# Check if directory exists
sudo ls -la /var/lib/tor/crypto_casino/

# Check permissions
sudo chown -R debian-tor:debian-tor /var/lib/tor/crypto_casino/

# Restart Tor
sudo systemctl restart tor
```

#### Database Issues
```bash
# Check database file
ls -la casino-backend/src/database/app.db

# Reset database (WARNING: This deletes all data)
rm casino-backend/src/database/app.db
# Restart the application to recreate
```

#### Frontend Not Loading
```bash
# Check if backend is running
curl http://localhost:5000/api/casino/wallet

# Check frontend development server
cd casino-frontend
npm run dev
```

### Log Files
- Tor logs: `/var/log/tor/tor.log`
- Flask logs: Check console output
- Nginx logs: `/var/log/nginx/`

## Legal Disclaimer

**IMPORTANT LEGAL NOTICE**

This software is provided for educational and research purposes only. The operation of online gambling services may be subject to legal restrictions in many jurisdictions.

### Responsibilities
- **Compliance**: Users are responsible for ensuring compliance with all applicable laws
- **Licensing**: Obtain proper gambling licenses where required
- **Age Verification**: Implement age verification systems
- **Responsible Gambling**: Provide responsible gambling tools and resources
- **Anti-Money Laundering**: Implement AML/KYC procedures as required

### Disclaimers
- The developers are not responsible for any illegal use of this software
- This software is not intended for use in jurisdictions where online gambling is prohibited
- Users assume all legal and financial risks
- No warranty or guarantee is provided

### Recommendations
- Consult with legal experts before deployment
- Implement proper compliance measures
- Consider jurisdictional requirements
- Provide responsible gambling resources
- Maintain proper records and reporting

---

**Use this software responsibly and in compliance with all applicable laws.**

