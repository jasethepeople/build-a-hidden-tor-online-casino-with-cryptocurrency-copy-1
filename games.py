import random
import json
from typing import Dict, List, Tuple, Any

class SlotsEngine:
    def __init__(self):
        self.symbols = ['🍒', '🍋', '🍊', '🍇', '🔔', '💎', '7️⃣']
        self.payouts = {
            ('💎', '💎', '💎'): 100,
            ('7️⃣', '7️⃣', '7️⃣'): 50,
            ('🔔', '🔔', '🔔'): 25,
            ('🍇', '🍇', '🍇'): 15,
            ('🍊', '🍊', '🍊'): 10,
            ('🍋', '🍋', '🍋'): 8,
            ('🍒', '🍒', '🍒'): 5,
        }
    
    def spin(self) -> Dict[str, Any]:
        reels = [random.choice(self.symbols) for _ in range(3)]
        combination = tuple(reels)
        
        payout_multiplier = self.payouts.get(combination, 0)
        
        # Check for any two matching symbols (smaller payout)
        if payout_multiplier == 0:
            unique_symbols = set(reels)
            if len(unique_symbols) == 2:  # Two matching symbols
                payout_multiplier = 2
        
        result = 'win' if payout_multiplier > 0 else 'lose'
        
        return {
            'reels': reels,
            'payout_multiplier': payout_multiplier,
            'result': result
        }

class BlackjackEngine:
    def __init__(self):
        self.deck = self._create_deck()
    
    def _create_deck(self) -> List[Dict[str, Any]]:
        suits = ['♠', '♥', '♦', '♣']
        ranks = ['A', '2', '3', '4', '5', '6', '7', '8', '9', '10', 'J', 'Q', 'K']
        deck = []
        for suit in suits:
            for rank in ranks:
                value = 11 if rank == 'A' else 10 if rank in ['J', 'Q', 'K'] else int(rank)
                deck.append({'suit': suit, 'rank': rank, 'value': value})
        random.shuffle(deck)
        return deck
    
    def _calculate_hand_value(self, hand: List[Dict[str, Any]]) -> int:
        value = sum(card['value'] for card in hand)
        aces = sum(1 for card in hand if card['rank'] == 'A')
        
        # Adjust for aces
        while value > 21 and aces > 0:
            value -= 10
            aces -= 1
        
        return value
    
    def start_game(self) -> Dict[str, Any]:
        self.deck = self._create_deck()
        player_hand = [self.deck.pop(), self.deck.pop()]
        dealer_hand = [self.deck.pop(), self.deck.pop()]
        
        return {
            'player_hand': player_hand,
            'dealer_hand': [dealer_hand[0]],  # Only show one dealer card
            'dealer_hidden_card': dealer_hand[1],
            'player_value': self._calculate_hand_value(player_hand),
            'dealer_value': self._calculate_hand_value([dealer_hand[0]]),
            'game_state': 'playing'
        }
    
    def hit(self, game_state: Dict[str, Any]) -> Dict[str, Any]:
        if game_state['game_state'] != 'playing':
            return game_state
        
        card = self.deck.pop()
        game_state['player_hand'].append(card)
        game_state['player_value'] = self._calculate_hand_value(game_state['player_hand'])
        
        if game_state['player_value'] > 21:
            game_state['game_state'] = 'bust'
            game_state['result'] = 'lose'
        
        return game_state
    
    def stand(self, game_state: Dict[str, Any]) -> Dict[str, Any]:
        if game_state['game_state'] != 'playing':
            return game_state
        
        # Reveal dealer's hidden card
        dealer_hand = game_state['dealer_hand'] + [game_state['dealer_hidden_card']]
        dealer_value = self._calculate_hand_value(dealer_hand)
        
        # Dealer hits on 16, stands on 17
        while dealer_value < 17:
            card = self.deck.pop()
            dealer_hand.append(card)
            dealer_value = self._calculate_hand_value(dealer_hand)
        
        game_state['dealer_hand'] = dealer_hand
        game_state['dealer_value'] = dealer_value
        
        player_value = game_state['player_value']
        
        if dealer_value > 21:
            game_state['result'] = 'win'
        elif player_value > dealer_value:
            game_state['result'] = 'win'
        elif player_value == dealer_value:
            game_state['result'] = 'draw'
        else:
            game_state['result'] = 'lose'
        
        game_state['game_state'] = 'finished'
        return game_state

class RouletteEngine:
    def __init__(self):
        self.numbers = list(range(0, 37))  # European roulette (0-36)
        self.red_numbers = [1, 3, 5, 7, 9, 12, 14, 16, 18, 19, 21, 23, 25, 27, 30, 32, 34, 36]
        self.black_numbers = [2, 4, 6, 8, 10, 11, 13, 15, 17, 20, 22, 24, 26, 28, 29, 31, 33, 35]
    
    def spin(self, bets: List[Dict[str, Any]]) -> Dict[str, Any]:
        winning_number = random.choice(self.numbers)
        
        results = []
        total_payout = 0
        
        for bet in bets:
            bet_type = bet['type']
            bet_value = bet.get('value')
            bet_amount = bet['amount']
            payout = 0
            
            if bet_type == 'number' and bet_value == winning_number:
                payout = bet_amount * 35  # 35:1 payout
            elif bet_type == 'red' and winning_number in self.red_numbers:
                payout = bet_amount * 2  # 1:1 payout
            elif bet_type == 'black' and winning_number in self.black_numbers:
                payout = bet_amount * 2  # 1:1 payout
            elif bet_type == 'odd' and winning_number % 2 == 1 and winning_number != 0:
                payout = bet_amount * 2  # 1:1 payout
            elif bet_type == 'even' and winning_number % 2 == 0 and winning_number != 0:
                payout = bet_amount * 2  # 1:1 payout
            elif bet_type == 'low' and 1 <= winning_number <= 18:
                payout = bet_amount * 2  # 1:1 payout
            elif bet_type == 'high' and 19 <= winning_number <= 36:
                payout = bet_amount * 2  # 1:1 payout
            
            results.append({
                'bet_type': bet_type,
                'bet_value': bet_value,
                'bet_amount': bet_amount,
                'payout': payout,
                'won': payout > 0
            })
            
            total_payout += payout
        
        winning_color = 'red' if winning_number in self.red_numbers else 'black' if winning_number in self.black_numbers else 'green'
        
        return {
            'winning_number': winning_number,
            'winning_color': winning_color,
            'bets': results,
            'total_payout': total_payout,
            'result': 'win' if total_payout > 0 else 'lose'
        }

class PokerEngine:
    def __init__(self):
        self.deck = self._create_deck()
    
    def _create_deck(self) -> List[Dict[str, Any]]:
        suits = ['♠', '♥', '♦', '♣']
        ranks = ['2', '3', '4', '5', '6', '7', '8', '9', '10', 'J', 'Q', 'K', 'A']
        deck = []
        for suit in suits:
            for i, rank in enumerate(ranks):
                deck.append({'suit': suit, 'rank': rank, 'value': i + 2})
        random.shuffle(deck)
        return deck
    
    def _evaluate_hand(self, cards: List[Dict[str, Any]]) -> Tuple[int, str]:
        # Simplified poker hand evaluation (5-card draw)
        values = sorted([card['value'] for card in cards], reverse=True)
        suits = [card['suit'] for card in cards]
        
        # Check for flush
        is_flush = len(set(suits)) == 1
        
        # Check for straight
        is_straight = all(values[i] - values[i+1] == 1 for i in range(4))
        
        # Count occurrences
        value_counts = {}
        for value in values:
            value_counts[value] = value_counts.get(value, 0) + 1
        
        counts = sorted(value_counts.values(), reverse=True)
        
        if is_straight and is_flush:
            return (8, "Straight Flush")
        elif counts == [4, 1]:
            return (7, "Four of a Kind")
        elif counts == [3, 2]:
            return (6, "Full House")
        elif is_flush:
            return (5, "Flush")
        elif is_straight:
            return (4, "Straight")
        elif counts == [3, 1, 1]:
            return (3, "Three of a Kind")
        elif counts == [2, 2, 1]:
            return (2, "Two Pair")
        elif counts == [2, 1, 1, 1]:
            return (1, "One Pair")
        else:
            return (0, "High Card")
    
    def play_hand(self) -> Dict[str, Any]:
        self.deck = self._create_deck()
        
        # Deal 5 cards to player and dealer
        player_cards = [self.deck.pop() for _ in range(5)]
        dealer_cards = [self.deck.pop() for _ in range(5)]
        
        player_score, player_hand_name = self._evaluate_hand(player_cards)
        dealer_score, dealer_hand_name = self._evaluate_hand(dealer_cards)
        
        if player_score > dealer_score:
            result = 'win'
            payout_multiplier = player_score + 1
        elif player_score == dealer_score:
            result = 'draw'
            payout_multiplier = 1
        else:
            result = 'lose'
            payout_multiplier = 0
        
        return {
            'player_cards': player_cards,
            'dealer_cards': dealer_cards,
            'player_hand': player_hand_name,
            'dealer_hand': dealer_hand_name,
            'player_score': player_score,
            'dealer_score': dealer_score,
            'result': result,
            'payout_multiplier': payout_multiplier
        }

