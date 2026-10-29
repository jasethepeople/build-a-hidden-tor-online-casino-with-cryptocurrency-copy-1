import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button.jsx'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card.jsx'
import { Input } from '@/components/ui/input.jsx'
import { Label } from '@/components/ui/label.jsx'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs.jsx'
import { Badge } from '@/components/ui/badge.jsx'
import { Alert, AlertDescription } from '@/components/ui/alert.jsx'
import { Coins, Dice1, Heart, Spade, Club, Diamond } from 'lucide-react'
import './App.css'

const API_BASE = 'http://localhost:5000/api/casino'

function App() {
  const [user, setUser] = useState(null)
  const [wallet, setWallet] = useState(null)
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState('')
  const [loginForm, setLoginForm] = useState({ username: '', email: '' })

  // Game states
  const [slotsResult, setSlotsResult] = useState(null)
  const [blackjackGame, setBlackjackGame] = useState(null)
  const [rouletteResult, setRouletteResult] = useState(null)
  const [pokerResult, setPokerResult] = useState(null)

  useEffect(() => {
    // Check if user is already logged in
    fetchWallet()
  }, [])

  const fetchWallet = async () => {
    try {
      const response = await fetch(`${API_BASE}/wallet`, {
        credentials: 'include'
      })
      if (response.ok) {
        const data = await response.json()
        setWallet(data)
        // If wallet exists, user is logged in
        if (data.user_id) {
          setUser({ id: data.user_id })
        }
      }
    } catch (error) {
      console.error('Error fetching wallet:', error)
    }
  }

  const handleLogin = async () => {
    setLoading(true)
    try {
      const response = await fetch(`${API_BASE}/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({ username: loginForm.username })
      })
      
      const data = await response.json()
      if (response.ok) {
        setUser(data.user)
        setWallet(data.wallet)
        setMessage('Login successful!')
      } else {
        setMessage(data.error || 'Login failed')
      }
    } catch (error) {
      setMessage('Network error')
    }
    setLoading(false)
  }

  const handleRegister = async () => {
    setLoading(true)
    try {
      const response = await fetch(`${API_BASE}/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify(loginForm)
      })
      
      const data = await response.json()
      if (response.ok) {
        setUser(data.user)
        setWallet(data.wallet)
        setMessage('Registration successful!')
      } else {
        setMessage(data.error || 'Registration failed')
      }
    } catch (error) {
      setMessage('Network error')
    }
    setLoading(false)
  }

  const handleDeposit = async (currency, amount) => {
    setLoading(true)
    try {
      const response = await fetch(`${API_BASE}/wallet/deposit`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({ currency, amount: parseFloat(amount) })
      })
      
      const data = await response.json()
      if (response.ok) {
        setWallet(data.wallet)
        setMessage(`Deposited ${amount} ${currency} successfully!`)
      } else {
        setMessage(data.error || 'Deposit failed')
      }
    } catch (error) {
      setMessage('Network error')
    }
    setLoading(false)
  }

  const playSlots = async (betAmount, currency) => {
    setLoading(true)
    try {
      const response = await fetch(`${API_BASE}/games/slots`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({ bet_amount: parseFloat(betAmount), bet_currency: currency })
      })
      
      const data = await response.json()
      if (response.ok) {
        setSlotsResult(data.game_result)
        setWallet(data.wallet)
        setMessage(`Slots result: ${data.game_result.result}! Payout: ${data.payout} ${currency}`)
      } else {
        setMessage(data.error || 'Game failed')
      }
    } catch (error) {
      setMessage('Network error')
    }
    setLoading(false)
  }

  const startBlackjack = async (betAmount, currency) => {
    setLoading(true)
    try {
      const response = await fetch(`${API_BASE}/games/blackjack/start`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({ bet_amount: parseFloat(betAmount), bet_currency: currency })
      })
      
      const data = await response.json()
      if (response.ok) {
        setBlackjackGame(data)
        setMessage('Blackjack started!')
      } else {
        setMessage(data.error || 'Game failed')
      }
    } catch (error) {
      setMessage('Network error')
    }
    setLoading(false)
  }

  const blackjackAction = async (action) => {
    setLoading(true)
    try {
      const response = await fetch(`${API_BASE}/games/blackjack/${action}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include'
      })
      
      const data = await response.json()
      if (response.ok) {
        if (data.result) {
          setWallet(data.wallet)
          setMessage(`Blackjack result: ${data.result}! Payout: ${data.payout}`)
          setBlackjackGame(null)
        } else {
          setBlackjackGame(prev => ({ ...prev, game_state: data.game_state }))
        }
      } else {
        setMessage(data.error || 'Action failed')
      }
    } catch (error) {
      setMessage('Network error')
    }
    setLoading(false)
  }

  const playRoulette = async (bets, currency) => {
    setLoading(true)
    try {
      const response = await fetch(`${API_BASE}/games/roulette`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({ bets, bet_currency: currency })
      })
      
      const data = await response.json()
      if (response.ok) {
        setRouletteResult(data.game_result)
        setWallet(data.wallet)
        setMessage(`Roulette result: ${data.game_result.winning_number} (${data.game_result.winning_color})! Payout: ${data.payout}`)
      } else {
        setMessage(data.error || 'Game failed')
      }
    } catch (error) {
      setMessage('Network error')
    }
    setLoading(false)
  }

  const playPoker = async (betAmount, currency) => {
    setLoading(true)
    try {
      const response = await fetch(`${API_BASE}/games/poker`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({ bet_amount: parseFloat(betAmount), bet_currency: currency })
      })
      
      const data = await response.json()
      if (response.ok) {
        setPokerResult(data.game_result)
        setWallet(data.wallet)
        setMessage(`Poker result: ${data.game_result.result}! Your hand: ${data.game_result.player_hand}, Payout: ${data.payout}`)
      } else {
        setMessage(data.error || 'Game failed')
      }
    } catch (error) {
      setMessage('Network error')
    }
    setLoading(false)
  }

  const renderCard = (card) => {
    const suitIcons = {
      '♠': <Spade className="w-4 h-4" />,
      '♥': <Heart className="w-4 h-4 text-red-500" />,
      '♦': <Diamond className="w-4 h-4 text-red-500" />,
      '♣': <Club className="w-4 h-4" />
    }
    
    return (
      <div key={`${card.rank}${card.suit}`} className="inline-flex items-center gap-1 bg-white text-black px-2 py-1 rounded border mr-1">
        <span className="font-bold">{card.rank}</span>
        {suitIcons[card.suit]}
      </div>
    )
  }

  if (!user) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900 flex items-center justify-center p-4">
        <Card className="w-full max-w-md bg-black/50 border-purple-500">
          <CardHeader className="text-center">
            <CardTitle className="text-2xl font-bold text-white flex items-center justify-center gap-2">
              <Coins className="w-8 h-8 text-yellow-500" />
              Crypto Casino
            </CardTitle>
            <CardDescription className="text-gray-300">
              Welcome to the underground crypto casino
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="username" className="text-white">Username</Label>
              <Input
                id="username"
                value={loginForm.username}
                onChange={(e) => setLoginForm(prev => ({ ...prev, username: e.target.value }))}
                className="bg-gray-800 border-gray-600 text-white"
                placeholder="Enter username"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="email" className="text-white">Email (for registration)</Label>
              <Input
                id="email"
                type="email"
                value={loginForm.email}
                onChange={(e) => setLoginForm(prev => ({ ...prev, email: e.target.value }))}
                className="bg-gray-800 border-gray-600 text-white"
                placeholder="Enter email"
              />
            </div>
            <div className="flex gap-2">
              <Button onClick={handleLogin} disabled={loading || !loginForm.username} className="flex-1">
                Login
              </Button>
              <Button onClick={handleRegister} disabled={loading || !loginForm.username || !loginForm.email} variant="outline" className="flex-1">
                Register
              </Button>
            </div>
            {message && (
              <Alert>
                <AlertDescription>{message}</AlertDescription>
              </Alert>
            )}
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900 p-4">
      <div className="max-w-6xl mx-auto">
        <header className="text-center mb-8">
          <h1 className="text-4xl font-bold text-white flex items-center justify-center gap-2 mb-2">
            <Coins className="w-10 h-10 text-yellow-500" />
            Crypto Casino
          </h1>
          <p className="text-gray-300">Welcome, {user?.username || 'Player'}</p>
        </header>

        {/* Wallet Section */}
        <Card className="mb-8 bg-black/50 border-purple-500">
          <CardHeader>
            <CardTitle className="text-white">Your Wallet</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
              <div className="text-center">
                <Badge variant="outline" className="text-orange-400 border-orange-400">
                  Bitcoin: {wallet?.bitcoin_balance?.toFixed(8) || '0.00000000'}
                </Badge>
              </div>
              <div className="text-center">
                <Badge variant="outline" className="text-blue-400 border-blue-400">
                  Litecoin: {wallet?.litecoin_balance?.toFixed(8) || '0.00000000'}
                </Badge>
              </div>
              <div className="text-center">
                <Badge variant="outline" className="text-green-400 border-green-400">
                  Monero: {wallet?.monero_balance?.toFixed(8) || '0.00000000'}
                </Badge>
              </div>
            </div>
            <div className="flex gap-2">
              <Button onClick={() => handleDeposit('BTC', '0.001')} size="sm" variant="outline">
                Add 0.001 BTC
              </Button>
              <Button onClick={() => handleDeposit('LTC', '0.1')} size="sm" variant="outline">
                Add 0.1 LTC
              </Button>
              <Button onClick={() => handleDeposit('XMR', '0.01')} size="sm" variant="outline">
                Add 0.01 XMR
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Games Section */}
        <Tabs defaultValue="slots" className="w-full">
          <TabsList className="grid w-full grid-cols-4 bg-black/50">
            <TabsTrigger value="slots" className="text-white">Slots</TabsTrigger>
            <TabsTrigger value="blackjack" className="text-white">Blackjack</TabsTrigger>
            <TabsTrigger value="roulette" className="text-white">Roulette</TabsTrigger>
            <TabsTrigger value="poker" className="text-white">Poker</TabsTrigger>
          </TabsList>

          {/* Slots Game */}
          <TabsContent value="slots">
            <Card className="bg-black/50 border-purple-500">
              <CardHeader>
                <CardTitle className="text-white flex items-center gap-2">
                  <Dice1 className="w-6 h-6" />
                  Slot Machine
                </CardTitle>
              </CardHeader>
              <CardContent>
                <SlotsGame onPlay={playSlots} result={slotsResult} loading={loading} />
              </CardContent>
            </Card>
          </TabsContent>

          {/* Blackjack Game */}
          <TabsContent value="blackjack">
            <Card className="bg-black/50 border-purple-500">
              <CardHeader>
                <CardTitle className="text-white">Blackjack</CardTitle>
              </CardHeader>
              <CardContent>
                <BlackjackGame 
                  onStart={startBlackjack} 
                  onAction={blackjackAction}
                  game={blackjackGame} 
                  loading={loading}
                  renderCard={renderCard}
                />
              </CardContent>
            </Card>
          </TabsContent>

          {/* Roulette Game */}
          <TabsContent value="roulette">
            <Card className="bg-black/50 border-purple-500">
              <CardHeader>
                <CardTitle className="text-white">Roulette</CardTitle>
              </CardHeader>
              <CardContent>
                <RouletteGame onPlay={playRoulette} result={rouletteResult} loading={loading} />
              </CardContent>
            </Card>
          </TabsContent>

          {/* Poker Game */}
          <TabsContent value="poker">
            <Card className="bg-black/50 border-purple-500">
              <CardHeader>
                <CardTitle className="text-white">Poker</CardTitle>
              </CardHeader>
              <CardContent>
                <PokerGame onPlay={playPoker} result={pokerResult} loading={loading} renderCard={renderCard} />
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        {/* Message Display */}
        {message && (
          <Alert className="mt-4 bg-black/50 border-purple-500">
            <AlertDescription className="text-white">{message}</AlertDescription>
          </Alert>
        )}
      </div>
    </div>
  )
}

// Slots Game Component
function SlotsGame({ onPlay, result, loading }) {
  const [betAmount, setBetAmount] = useState('0.0001')
  const [currency, setCurrency] = useState('BTC')

  return (
    <div className="space-y-4">
      <div className="flex gap-4">
        <div className="flex-1">
          <Label className="text-white">Bet Amount</Label>
          <Input
            value={betAmount}
            onChange={(e) => setBetAmount(e.target.value)}
            className="bg-gray-800 border-gray-600 text-white"
            type="number"
            step="0.0001"
          />
        </div>
        <div className="flex-1">
          <Label className="text-white">Currency</Label>
          <select
            value={currency}
            onChange={(e) => setCurrency(e.target.value)}
            className="w-full p-2 bg-gray-800 border border-gray-600 text-white rounded"
          >
            <option value="BTC">Bitcoin</option>
            <option value="LTC">Litecoin</option>
            <option value="XMR">Monero</option>
          </select>
        </div>
      </div>
      
      {result && (
        <div className="text-center p-4 bg-gray-800 rounded">
          <div className="text-4xl mb-2">
            {result.reels.join(' ')}
          </div>
          <p className="text-white">
            Result: {result.result} | Multiplier: {result.payout_multiplier}x
          </p>
        </div>
      )}
      
      <Button 
        onClick={() => onPlay(betAmount, currency)} 
        disabled={loading}
        className="w-full"
      >
        {loading ? 'Spinning...' : 'Spin!'}
      </Button>
    </div>
  )
}

// Blackjack Game Component
function BlackjackGame({ onStart, onAction, game, loading, renderCard }) {
  const [betAmount, setBetAmount] = useState('0.0001')
  const [currency, setCurrency] = useState('BTC')

  if (!game) {
    return (
      <div className="space-y-4">
        <div className="flex gap-4">
          <div className="flex-1">
            <Label className="text-white">Bet Amount</Label>
            <Input
              value={betAmount}
              onChange={(e) => setBetAmount(e.target.value)}
              className="bg-gray-800 border-gray-600 text-white"
              type="number"
              step="0.0001"
            />
          </div>
          <div className="flex-1">
            <Label className="text-white">Currency</Label>
            <select
              value={currency}
              onChange={(e) => setCurrency(e.target.value)}
              className="w-full p-2 bg-gray-800 border border-gray-600 text-white rounded"
            >
              <option value="BTC">Bitcoin</option>
              <option value="LTC">Litecoin</option>
              <option value="XMR">Monero</option>
            </select>
          </div>
        </div>
        
        <Button 
          onClick={() => onStart(betAmount, currency)} 
          disabled={loading}
          className="w-full"
        >
          {loading ? 'Starting...' : 'Start Game'}
        </Button>
      </div>
    )
  }

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <h3 className="text-white font-bold mb-2">Your Hand (Value: {game.game_state.player_value})</h3>
          <div>
            {game.game_state.player_hand.map(card => renderCard(card))}
          </div>
        </div>
        <div>
          <h3 className="text-white font-bold mb-2">Dealer Hand (Value: {game.game_state.dealer_value})</h3>
          <div>
            {game.game_state.dealer_hand.map(card => renderCard(card))}
            {game.game_state.game_state === 'playing' && <span className="text-white">🂠</span>}
          </div>
        </div>
      </div>
      
      {game.game_state.game_state === 'playing' && (
        <div className="flex gap-2">
          <Button onClick={() => onAction('hit')} disabled={loading}>
            Hit
          </Button>
          <Button onClick={() => onAction('stand')} disabled={loading}>
            Stand
          </Button>
        </div>
      )}
    </div>
  )
}

// Roulette Game Component
function RouletteGame({ onPlay, result, loading }) {
  const [betAmount, setBetAmount] = useState('0.0001')
  const [currency, setCurrency] = useState('BTC')
  const [selectedBets, setSelectedBets] = useState([])

  const addBet = (type, value = null) => {
    const bet = { type, value, amount: parseFloat(betAmount) }
    setSelectedBets(prev => [...prev, bet])
  }

  const clearBets = () => {
    setSelectedBets([])
  }

  return (
    <div className="space-y-4">
      <div className="flex gap-4">
        <div className="flex-1">
          <Label className="text-white">Bet Amount</Label>
          <Input
            value={betAmount}
            onChange={(e) => setBetAmount(e.target.value)}
            className="bg-gray-800 border-gray-600 text-white"
            type="number"
            step="0.0001"
          />
        </div>
        <div className="flex-1">
          <Label className="text-white">Currency</Label>
          <select
            value={currency}
            onChange={(e) => setCurrency(e.target.value)}
            className="w-full p-2 bg-gray-800 border border-gray-600 text-white rounded"
          >
            <option value="BTC">Bitcoin</option>
            <option value="LTC">Litecoin</option>
            <option value="XMR">Monero</option>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
        <Button onClick={() => addBet('red')} size="sm" className="bg-red-600">Red</Button>
        <Button onClick={() => addBet('black')} size="sm" className="bg-gray-800">Black</Button>
        <Button onClick={() => addBet('odd')} size="sm">Odd</Button>
        <Button onClick={() => addBet('even')} size="sm">Even</Button>
        <Button onClick={() => addBet('low')} size="sm">1-18</Button>
        <Button onClick={() => addBet('high')} size="sm">19-36</Button>
        <Button onClick={() => addBet('number', 0)} size="sm" className="bg-green-600">0</Button>
        <Button onClick={clearBets} size="sm" variant="outline">Clear</Button>
      </div>

      {selectedBets.length > 0 && (
        <div className="bg-gray-800 p-2 rounded">
          <p className="text-white">Selected Bets:</p>
          {selectedBets.map((bet, index) => (
            <span key={index} className="text-sm text-gray-300 mr-2">
              {bet.type}{bet.value !== null ? ` (${bet.value})` : ''}: {bet.amount} {currency}
            </span>
          ))}
        </div>
      )}

      {result && (
        <div className="text-center p-4 bg-gray-800 rounded">
          <div className="text-2xl mb-2 text-white">
            Winning Number: {result.winning_number} ({result.winning_color})
          </div>
        </div>
      )}

      <Button 
        onClick={() => onPlay(selectedBets, currency)} 
        disabled={loading || selectedBets.length === 0}
        className="w-full"
      >
        {loading ? 'Spinning...' : 'Spin Roulette!'}
      </Button>
    </div>
  )
}

// Poker Game Component
function PokerGame({ onPlay, result, loading, renderCard }) {
  const [betAmount, setBetAmount] = useState('0.0001')
  const [currency, setCurrency] = useState('BTC')

  return (
    <div className="space-y-4">
      <div className="flex gap-4">
        <div className="flex-1">
          <Label className="text-white">Bet Amount</Label>
          <Input
            value={betAmount}
            onChange={(e) => setBetAmount(e.target.value)}
            className="bg-gray-800 border-gray-600 text-white"
            type="number"
            step="0.0001"
          />
        </div>
        <div className="flex-1">
          <Label className="text-white">Currency</Label>
          <select
            value={currency}
            onChange={(e) => setCurrency(e.target.value)}
            className="w-full p-2 bg-gray-800 border border-gray-600 text-white rounded"
          >
            <option value="BTC">Bitcoin</option>
            <option value="LTC">Litecoin</option>
            <option value="XMR">Monero</option>
          </select>
        </div>
      </div>

      {result && (
        <div className="space-y-4">
          <div>
            <h3 className="text-white font-bold mb-2">Your Hand: {result.player_hand}</h3>
            <div>
              {result.player_cards.map(card => renderCard(card))}
            </div>
          </div>
          <div>
            <h3 className="text-white font-bold mb-2">Dealer Hand: {result.dealer_hand}</h3>
            <div>
              {result.dealer_cards.map(card => renderCard(card))}
            </div>
          </div>
          <p className="text-white text-center">
            Result: {result.result} | Multiplier: {result.payout_multiplier}x
          </p>
        </div>
      )}

      <Button 
        onClick={() => onPlay(betAmount, currency)} 
        disabled={loading}
        className="w-full"
      >
        {loading ? 'Dealing...' : 'Deal Cards!'}
      </Button>
    </div>
  )
}

export default App

