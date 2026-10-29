#!/bin/bash

# Crypto Casino TOR Deployment Script
# This script sets up the complete casino with TOR hidden service

set -e

echo "🎰 Crypto Casino TOR Deployment Script 🎰"
echo "=========================================="

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Function to print colored output
print_status() {
    echo -e "${GREEN}[INFO]${NC} $1"
}

print_warning() {
    echo -e "${YELLOW}[WARNING]${NC} $1"
}

print_error() {
    echo -e "${RED}[ERROR]${NC} $1"
}

# Check if running as root
if [[ $EUID -eq 0 ]]; then
   print_error "This script should not be run as root for security reasons"
   exit 1
fi

# Update system packages
print_status "Updating system packages..."
sudo apt update && sudo apt upgrade -y

# Install required packages
print_status "Installing required packages..."
sudo apt install -y tor nginx python3 python3-pip python3-venv git curl

# Install Python dependencies
print_status "Setting up Python environment..."
cd /home/ubuntu/casino-backend
source venv/bin/activate
pip install flask flask-cors flask-sqlalchemy

# Configure Tor
print_status "Configuring Tor hidden service..."
sudo cp /etc/tor/torrc /etc/tor/torrc.backup

# Add casino configuration to torrc
sudo tee -a /etc/tor/torrc > /dev/null <<EOF

# Crypto Casino Onion Service
HiddenServiceDir /var/lib/tor/crypto_casino/
HiddenServicePort 80 127.0.0.1:5000

# Security settings
SocksPort 0
ControlPort 0
ExitPolicy reject *:*
ExitRelay 0
EOF

# Start and enable Tor
print_status "Starting Tor service..."
sudo systemctl enable tor
sudo systemctl start tor

# Wait for Tor to generate onion address
print_status "Waiting for Tor to generate onion address..."
sleep 10

# Get onion address
if [ -f /var/lib/tor/crypto_casino/hostname ]; then
    ONION_ADDRESS=$(sudo cat /var/lib/tor/crypto_casino/hostname)
    print_status "Onion address generated: $ONION_ADDRESS"
else
    print_error "Failed to generate onion address"
    exit 1
fi

# Configure Nginx reverse proxy (optional)
print_status "Configuring Nginx reverse proxy..."
sudo tee /etc/nginx/sites-available/casino > /dev/null <<EOF
server {
    listen 8080;
    server_name localhost;
    
    location / {
        proxy_pass http://127.0.0.1:5000;
        proxy_set_header Host \$host;
        proxy_set_header X-Real-IP \$remote_addr;
        proxy_set_header X-Forwarded-For \$proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto \$scheme;
    }
}
EOF

sudo ln -sf /etc/nginx/sites-available/casino /etc/nginx/sites-enabled/
sudo nginx -t && sudo systemctl reload nginx

# Create startup script
print_status "Creating startup script..."
cat > /home/ubuntu/start_casino.sh <<EOF
#!/bin/bash
cd /home/ubuntu/casino-backend
source venv/bin/activate
python src/main.py
EOF

chmod +x /home/ubuntu/start_casino.sh

# Create systemd service
print_status "Creating systemd service..."
sudo tee /etc/systemd/system/crypto-casino.service > /dev/null <<EOF
[Unit]
Description=Crypto Casino Flask Application
After=network.target tor.service

[Service]
Type=simple
User=ubuntu
WorkingDirectory=/home/ubuntu/casino-backend
Environment=PATH=/home/ubuntu/casino-backend/venv/bin
ExecStart=/home/ubuntu/casino-backend/venv/bin/python src/main.py
Restart=always
RestartSec=10

[Install]
WantedBy=multi-user.target
EOF

sudo systemctl daemon-reload
sudo systemctl enable crypto-casino

# Create backup script
print_status "Creating backup script..."
cat > /home/ubuntu/backup_casino.sh <<EOF
#!/bin/bash
BACKUP_DIR="/home/ubuntu/casino_backup_\$(date +%Y%m%d_%H%M%S)"
mkdir -p \$BACKUP_DIR

# Backup onion service keys
sudo cp -r /var/lib/tor/crypto_casino/ \$BACKUP_DIR/
sudo chown -R ubuntu:ubuntu \$BACKUP_DIR/crypto_casino/

# Backup database
cp /home/ubuntu/casino-backend/src/database/app.db \$BACKUP_DIR/

# Backup configuration
cp /etc/tor/torrc \$BACKUP_DIR/
cp -r /home/ubuntu/casino-backend/ \$BACKUP_DIR/

echo "Backup created in \$BACKUP_DIR"
EOF

chmod +x /home/ubuntu/backup_casino.sh

# Security hardening
print_status "Applying security hardening..."

# Configure firewall (allow only SSH and local connections)
sudo ufw --force enable
sudo ufw default deny incoming
sudo ufw default allow outgoing
sudo ufw allow ssh
sudo ufw allow from 127.0.0.1

# Set proper permissions
sudo chmod 700 /var/lib/tor/crypto_casino/
sudo chown -R debian-tor:debian-tor /var/lib/tor/crypto_casino/

print_status "Deployment completed successfully!"
echo ""
echo "🎰 Crypto Casino is now deployed on TOR! 🎰"
echo "============================================"
echo ""
echo "Onion Address: $ONION_ADDRESS"
echo ""
echo "To start the casino:"
echo "  ./start_casino.sh"
echo ""
echo "To start as service:"
echo "  sudo systemctl start crypto-casino"
echo ""
echo "To create backup:"
echo "  ./backup_casino.sh"
echo ""
echo "Access via Tor Browser:"
echo "  http://$ONION_ADDRESS"
echo ""
print_warning "Remember to backup your onion service keys!"
print_warning "Keep the private keys secure and never share them!"
EOF

