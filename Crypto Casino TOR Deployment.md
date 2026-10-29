# Crypto Casino TOR Deployment

## Onion Service Details
- **Onion Address**: xei5fbuwdzwmm7unmz5stckacspqiekfvllqlw3jiiucpuvbvcoq34qd.onion
- **Service Directory**: /var/lib/tor/crypto_casino/
- **Port Mapping**: 80 (onion) → 127.0.0.1:5000 (Flask app)

## Configuration Files

### /etc/tor/torrc (Added Configuration)
```
# Crypto Casino Onion Service
HiddenServiceDir /var/lib/tor/crypto_casino/
HiddenServicePort 80 127.0.0.1:5000
```

## Security Features Implemented
1. **Onion Service v3**: 56-character address for enhanced security
2. **Local Binding**: Flask app only accessible via localhost
3. **No Exit Relay**: Server configured as hidden service only
4. **Secure Key Storage**: Private keys stored in protected directory

## Deployment Steps
1. ✅ Install Tor daemon
2. ✅ Configure onion service in torrc
3. ✅ Start Tor service
4. ✅ Generate onion address
5. ✅ Verify service accessibility

## Access Instructions
1. Install Tor Browser
2. Navigate to: xei5fbuwdzwmm7unmz5stckacspqiekfvllqlw3jiiucpuvbvcoq34qd.onion
3. Casino should be accessible through the Tor network

## Security Considerations
- Private keys are stored in /var/lib/tor/crypto_casino/
- Backup the hs_ed25519_secret_key file for service recovery
- Monitor Tor logs for any security issues
- Regularly update Tor daemon for security patches

## Operational Security (OPSEC)
- Server configured to not leak identifying information
- No clearnet connections from the casino application
- All cryptocurrency operations use onion-only services
- No logging of user IP addresses (handled by Tor)

## Backup and Recovery
```bash
# Backup onion service keys
sudo cp -r /var/lib/tor/crypto_casino/ /secure/backup/location/

# Restore onion service
sudo cp -r /secure/backup/location/crypto_casino/ /var/lib/tor/
sudo chown -R debian-tor:debian-tor /var/lib/tor/crypto_casino/
sudo systemctl restart tor
```

## Monitoring Commands
```bash
# Check Tor service status
sudo systemctl status tor

# View Tor logs
sudo journalctl -u tor -f

# Verify onion address
sudo cat /var/lib/tor/crypto_casino/hostname

# Check if service is accessible
curl --socks5-hostname 127.0.0.1:9050 http://xei5fbuwdzwmm7unmz5stckacspqiekfvllqlw3jiiucpuvbvcoq34qd.onion
```

## Production Deployment Checklist
- [ ] Secure server hardening
- [ ] Firewall configuration (block all except Tor)
- [ ] Regular security updates
- [ ] Backup procedures
- [ ] Monitoring and alerting
- [ ] Incident response plan
- [ ] Legal compliance review

