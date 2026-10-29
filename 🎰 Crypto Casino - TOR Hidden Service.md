# 🎰 Crypto Casino - TOR Hidden Service

A fully functional cryptocurrency casino designed for the TOR network, featuring multiple games and secure anonymous gambling.

## 🚀 Quick Start

### Onion Address
```
xei5fbuwdzwmm7unmz5stckacspqiekfvllqlw3jiiucpuvbvcoq34qd.onion
```

### Access Instructions
1. Download and install [Tor Browser](https://www.torproject.org/download/)
2. Open Tor Browser
3. Navigate to: `http://xei5fbuwdzwmm7unmz5stckacspqiekfvllqlw3jiiucpuvbvcoq34qd.onion`
4. Register an account and start playing!

## 🎮 Features

### Casino Games
- **🎰 Slots**: 3-reel slot machine with emoji symbols
- **🃏 Blackjack**: Classic 21 with hit/stand options
- **🎲 Poker**: 5-card draw poker vs dealer
- **🎯 Roulette**: European roulette with multiple betting options

### Cryptocurrencies Supported
- **₿ Bitcoin (BTC)**: Primary cryptocurrency
- **Ł Litecoin (LTC)**: Fast transactions
- **ɱ Monero (XMR)**: Enhanced privacy

### Security & Privacy
- ✅ TOR-only access
- ✅ No IP logging
- ✅ Anonymous registration
- ✅ Encrypted communications
- ✅ Secure cryptocurrency handling

## 📁 Project Structure

```
crypto-casino/
├── casino-backend/          # Flask backend application
│   ├── src/
│   │   ├── main.py         # Main Flask app
│   │   ├── models/         # Database models
│   │   └── routes/         # API routes
│   └── venv/               # Python virtual environment
├── casino-frontend/         # React frontend application
│   ├── src/
│   │   └── App.jsx         # Main React component
│   └── public/             # Static files
├── deploy_casino_tor.sh     # Automated deployment script
├── tor_deployment_guide.md  # TOR deployment documentation
├── crypto_payment_research.md # Cryptocurrency integration research
└── CASINO_DOCUMENTATION.md  # Complete documentation
```

## 🛠️ Installation

### Automated Deployment
```bash
chmod +x deploy_casino_tor.sh
./deploy_casino_tor.sh
```

### Manual Setup
1. Install dependencies: `sudo apt install tor nginx python3 nodejs`
2. Configure TOR hidden service
3. Set up Flask backend
4. Set up React frontend
5. Start services

See `CASINO_DOCUMENTATION.md` for detailed instructions.

## 🎯 Usage

### For Players
1. Access via Tor Browser
2. Register account (username + email)
3. Add cryptocurrency to wallet
4. Play games and win!

### For Operators
1. Deploy using provided scripts
2. Monitor via systemd services
3. Backup onion service keys
4. Ensure legal compliance

## 🔧 Development

### Backend (Flask)
```bash
cd casino-backend
source venv/bin/activate
python src/main.py
```

### Frontend (React)
```bash
cd casino-frontend
npm run dev
```

## 🔐 Security

### Operational Security
- Server hardened for TOR-only access
- No clearnet connections
- Secure session management
- Encrypted data storage

### Cryptocurrency Security
- Unique addresses per user
- Hot/cold wallet separation
- Transaction monitoring
- Secure key management

## 📋 API Endpoints

### Authentication
- `POST /api/casino/register` - Register new user
- `POST /api/casino/login` - User login

### Wallet
- `GET /api/casino/wallet` - Get wallet info
- `POST /api/casino/wallet/deposit` - Deposit funds

### Games
- `POST /api/casino/games/slots` - Play slots
- `POST /api/casino/games/blackjack/start` - Start blackjack
- `POST /api/casino/games/roulette` - Play roulette
- `POST /api/casino/games/poker` - Play poker

### Cryptocurrency
- `POST /api/crypto/deposit/create` - Create deposit
- `POST /api/crypto/withdrawal/create` - Create withdrawal
- `GET /api/crypto/exchange-rates` - Get exchange rates

## 🚨 Legal Disclaimer

**This software is for educational purposes only.** 

- Ensure compliance with local gambling laws
- Obtain proper licenses where required
- Implement age verification
- Provide responsible gambling tools
- Users assume all legal and financial risks

## 🛡️ Backup & Recovery

### Create Backup
```bash
./backup_casino.sh
```

### Important Files to Backup
- `/var/lib/tor/crypto_casino/` - Onion service keys
- `casino-backend/src/database/app.db` - User database
- `/etc/tor/torrc` - TOR configuration

## 📞 Support

For technical issues:
1. Check `CASINO_DOCUMENTATION.md`
2. Review log files
3. Verify TOR configuration
4. Ensure all services are running

## 🏗️ Architecture

- **Backend**: Flask (Python) with SQLite database
- **Frontend**: React (JavaScript) with responsive design
- **Network**: TOR hidden service (v3 onion)
- **Payments**: Cryptocurrency integration
- **Security**: TOR-only access with encryption

---

**🎰 Welcome to the Underground Casino! 🎰**

*Gamble responsibly and stay anonymous.*

