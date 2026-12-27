# Crypto Casino (copy) — Tor Hidden Service Build

A cryptocurrency casino web application packaged for deployment as a Tor hidden service, with a React front end, a Python back end, and BTCPay Server payment integration. The repo is primarily a deployment package: application bundles, server configuration, and step-by-step setup guides for Linux and Windows.

## What's inside

- `App.jsx`, `App.css`, `index.html` — the React front end.
- `casino.py`, `games.py`, `crypto_payments.py`, `main.py`, `user.py` — Python back-end modules (casino logic, games, payments).
- `casino-backend-source.zip`, `casino-frontend-source.zip` — source bundles; `casino-backend.zip`, `casino-frontend.zip` — built bundles.
- `casino_nginx.conf`, `casino_torrc_config.txt`, `crypto-casino.service` — nginx, Tor, and systemd configuration.
- `deploy_casino_tor.sh` — deployment script.
- Setup and research guides (`*.md`, `*.pdf`) — BTCPay payments, VPS setup, wallet infrastructure, Tor deployment, and architecture notes.

## Tech

React (JavaScript), Python, nginx, Tor, BTCPay Server, systemd.

## Status

Duplicate snapshot of `build-a-hidden-tor-online-casino-with-cryptocurrency` with identical contents.

Deployment-oriented prototype with extensive documentation. Included for reference; review the guides before attempting any deployment.
