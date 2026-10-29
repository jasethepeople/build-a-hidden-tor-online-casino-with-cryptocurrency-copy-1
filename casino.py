from flask_sqlalchemy import SQLAlchemy
from src.models.user import db
from datetime import datetime
import json

class Wallet(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    user_id = db.Column(db.Integer, db.ForeignKey('user.id'), nullable=False)
    bitcoin_balance = db.Column(db.Float, default=0.0)
    litecoin_balance = db.Column(db.Float, default=0.0)
    monero_balance = db.Column(db.Float, default=0.0)
    created_at = db.Column(db.DateTime, default=datetime.utcnow)
    
    def to_dict(self):
        return {
            'id': self.id,
            'user_id': self.user_id,
            'bitcoin_balance': self.bitcoin_balance,
            'litecoin_balance': self.litecoin_balance,
            'monero_balance': self.monero_balance,
            'created_at': self.created_at.isoformat()
        }

class GameSession(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    user_id = db.Column(db.Integer, db.ForeignKey('user.id'), nullable=False)
    game_type = db.Column(db.String(50), nullable=False)  # slots, blackjack, poker, roulette
    bet_amount = db.Column(db.Float, nullable=False)
    bet_currency = db.Column(db.String(10), nullable=False)  # BTC, LTC, XMR
    result = db.Column(db.String(20), nullable=False)  # win, lose, draw
    payout = db.Column(db.Float, default=0.0)
    game_data = db.Column(db.Text)  # JSON string for game-specific data
    created_at = db.Column(db.DateTime, default=datetime.utcnow)
    
    def to_dict(self):
        return {
            'id': self.id,
            'user_id': self.user_id,
            'game_type': self.game_type,
            'bet_amount': self.bet_amount,
            'bet_currency': self.bet_currency,
            'result': self.result,
            'payout': self.payout,
            'game_data': json.loads(self.game_data) if self.game_data else None,
            'created_at': self.created_at.isoformat()
        }

class Transaction(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    user_id = db.Column(db.Integer, db.ForeignKey('user.id'), nullable=False)
    transaction_type = db.Column(db.String(20), nullable=False)  # deposit, withdrawal, bet, payout
    currency = db.Column(db.String(10), nullable=False)
    amount = db.Column(db.Float, nullable=False)
    status = db.Column(db.String(20), default='pending')  # pending, completed, failed
    transaction_hash = db.Column(db.String(255))  # blockchain transaction hash
    created_at = db.Column(db.DateTime, default=datetime.utcnow)
    
    def to_dict(self):
        return {
            'id': self.id,
            'user_id': self.user_id,
            'transaction_type': self.transaction_type,
            'currency': self.currency,
            'amount': self.amount,
            'status': self.status,
            'transaction_hash': self.transaction_hash,
            'created_at': self.created_at.isoformat()
        }

