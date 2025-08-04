"use client"

import { useState, useEffect } from "react"
import {
  Home,
  CreditCard,
  TrendingUp,
  Send,
  Settings,
  PiggyBank,
  Shield,
  Bell,
  Eye,
  EyeOff,
  Plus,
  ArrowUpRight,
  ArrowDownLeft,
  Car,
  Coffee,
  ShoppingBag,
  Gamepad2,
  Building,
  Crown,
  Star,
  QrCode,
  NfcIcon,
  Moon,
  Sun,
  Coins,
  Phone,
  Mail,
  Share2,
  X,
  HelpCircle,
  MessageCircle,
  Headphones,
  FileText,
  Filter,
  MoreHorizontal,
  ChevronRight,
  Copy,
  Camera,
  Edit,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

export default function BankingApp() {
  const [activeTab, setActiveTab] = useState("home")
  const [darkMode, setDarkMode] = useState(true)
  const [balanceVisible, setBalanceVisible] = useState(true)
  const [glitchEffect, setGlitchEffect] = useState(false)
  const [particles, setParticles] = useState<Array<{ id: number; x: number; y: number; color: string }>>([])
  const [currentTime, setCurrentTime] = useState(new Date())

  // Modal states
  const [showAddCard, setShowAddCard] = useState(false)
  const [showSendMoney, setShowSendMoney] = useState(false)
  const [showQRPay, setShowQRPay] = useState(false)
  const [showProfile, setShowProfile] = useState(false)
  const [showTransactionDetails, setShowTransactionDetails] = useState<any>(null)
  const [showNotifications, setShowNotifications] = useState(false)
  const [showSupport, setShowSupport] = useState(false)

  // Form states
  const [sendAmount, setSendAmount] = useState("")
  const [sendRecipient, setSendRecipient] = useState("")
  const [cardName, setCardName] = useState("")
  const [cardNumber, setCardNumber] = useState("")
  const [cardExpiry, setCardExpiry] = useState("")
  const [cardCVV, setCardCVV] = useState("")

  // User financial data
  const [user] = useState({
    name: "Jordan Crypto",
    email: "jordan.crypto@neobank.com",
    avatar: "/placeholder.svg?height=100&width=100&text=💎",
    accountNumber: "****7892",
    balance: 45678.9,
    savingsBalance: 12340.5,
    creditLimit: 25000,
    creditUsed: 3450.75,
    investmentValue: 89234.12,
    cryptoValue: 15678.45,
    memberSince: "2019",
    creditScore: 847,
    isPremium: true,
    monthlyIncome: 8500,
    monthlyExpenses: 4200,
  })

  const transactions = [
    {
      id: 1,
      type: "expense",
      category: "food",
      merchant: "Cyber Cafe",
      amount: -45.5,
      date: "Today, 2:30 PM",
      status: "completed",
      icon: Coffee,
      color: "orange",
      description: "Coffee and pastry",
      location: "Downtown Plaza",
    },
    {
      id: 2,
      type: "income",
      category: "salary",
      merchant: "TechCorp Inc",
      amount: 8500.0,
      date: "Today, 9:00 AM",
      status: "completed",
      icon: Building,
      color: "green",
      description: "Monthly salary deposit",
      location: "Direct Deposit",
    },
    {
      id: 3,
      type: "expense",
      category: "transport",
      merchant: "Uber Ride",
      amount: -23.75,
      date: "Yesterday, 8:45 PM",
      status: "completed",
      icon: Car,
      color: "blue",
      description: "Ride to downtown",
      location: "Main St to 5th Ave",
    },
    {
      id: 4,
      type: "expense",
      category: "shopping",
      merchant: "Amazon Prime",
      amount: -156.99,
      date: "Yesterday, 3:20 PM",
      status: "pending",
      icon: ShoppingBag,
      color: "purple",
      description: "Electronics purchase",
      location: "Online",
    },
    {
      id: 5,
      type: "expense",
      category: "entertainment",
      merchant: "Netflix",
      amount: -15.99,
      date: "2 days ago",
      status: "completed",
      icon: Gamepad2,
      color: "red",
      description: "Monthly subscription",
      location: "Streaming Service",
    },
  ]

  const [cards, setCards] = useState([
    {
      id: 1,
      type: "debit",
      name: "Neon Debit",
      number: "****7892",
      fullNumber: "4532 1234 5678 7892",
      balance: 45678.9,
      color: "from-cyan-500 to-blue-600",
      isActive: true,
      isToggleable: true,
    },
    {
      id: 2,
      type: "credit",
      name: "Platinum Credit",
      number: "****3456",
      fullNumber: "5432 9876 5432 3456",
      balance: 21549.25,
      limit: 25000,
      color: "from-purple-500 to-pink-600",
      isActive: false,
      isToggleable: true,
    },
    {
      id: 3,
      type: "savings",
      name: "High Yield Savings",
      number: "****9012",
      fullNumber: "6543 2109 8765 9012",
      balance: 12340.5,
      apy: 4.5,
      color: "from-green-500 to-emerald-600",
      isActive: false,
      isToggleable: false, // This card cannot be toggled
    },
  ])

  const notifications = [
    {
      id: 1,
      title: "Payment Received",
      message: "You received $500 from Alex Smith",
      time: "2 minutes ago",
      type: "success",
      icon: ArrowDownLeft,
    },
    {
      id: 2,
      title: "Card Payment",
      message: "Payment of $45.50 at Cyber Cafe",
      time: "1 hour ago",
      type: "expense",
      icon: CreditCard,
    },
    {
      id: 3,
      title: "Investment Update",
      message: "Your portfolio gained 2.3% today",
      time: "3 hours ago",
      type: "investment",
      icon: TrendingUp,
    },
  ]

  // Generate particles and effects
  useEffect(() => {
    const newParticles = Array.from({ length: 30 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      color: ["#00d4ff", "#ff6b35", "#ffd700", "#00ff88", "#ff3366", "#8a2be2"][Math.floor(Math.random() * 6)],
    }))
    setParticles(newParticles)

    const glitchInterval = setInterval(() => {
      setGlitchEffect(true)
      setTimeout(() => setGlitchEffect(false), 150)
    }, 6000)

    const timeInterval = setInterval(() => setCurrentTime(new Date()), 1000)

    return () => {
      clearInterval(glitchInterval)
      clearInterval(timeInterval)
    }
  }, [])

  const themeClasses = darkMode ? "bg-black text-white" : "bg-white text-black"

  const toggleCard = (cardId: number) => {
    setCards(
      cards.map((card) => (card.id === cardId && card.isToggleable ? { ...card, isActive: !card.isActive } : card)),
    )
  }

  const handleSendMoney = () => {
    if (sendAmount && sendRecipient) {
      // Simulate sending money
      alert(`Sent $${sendAmount} to ${sendRecipient}`)
      setSendAmount("")
      setSendRecipient("")
      setShowSendMoney(false)
    }
  }

  const handleAddCard = () => {
    if (cardName && cardNumber && cardExpiry && cardCVV) {
      const newCard = {
        id: cards.length + 1,
        type: "credit",
        name: cardName,
        number: `****${cardNumber.slice(-4)}`,
        fullNumber: cardNumber,
        balance: 0,
        color: "from-indigo-500 to-purple-600",
        isActive: true,
        isToggleable: true,
      }
      setCards([...cards, newCard])
      setCardName("")
      setCardNumber("")
      setCardExpiry("")
      setCardCVV("")
      setShowAddCard(false)
    }
  }

  // Modal Component
  const Modal = ({ isOpen, onClose, title, children }: any) => {
    if (!isOpen) return null

    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center">
        <div className="absolute inset-0 bg-black/80 backdrop-blur-sm" onClick={onClose}></div>
        <div
          className={`relative w-full max-w-md mx-4 ${darkMode ? "bg-gray-900" : "bg-white"} rounded-2xl neon-border overflow-hidden`}
        >
          <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/10 via-purple-500/10 to-pink-500/10 animate-pulse"></div>
          <div className="relative z-10">
            <div className="flex items-center justify-between p-6 border-b border-gray-700">
              <h2 className="text-xl font-bold rainbow-text">{title}</h2>
              <Button variant="ghost" size="icon" onClick={onClose} className="neon-glow">
                <X className="h-5 w-5 text-red-400" />
              </Button>
            </div>
            <div className="p-6">{children}</div>
          </div>
        </div>
      </div>
    )
  }

  // Home Dashboard
  if (activeTab === "home") {
    return (
      <div className={`min-h-screen transition-all duration-500 ${themeClasses} relative overflow-hidden`}>
        {/* INSANE Background Effects */}
        <div className="fixed inset-0 pointer-events-none">
          {particles.map((particle) => (
            <div
              key={particle.id}
              className="absolute w-2 h-2 rounded-full animate-pulse opacity-50"
              style={{
                left: `${particle.x}%`,
                top: `${particle.y}%`,
                backgroundColor: particle.color,
                animation: `float ${2 + (particle.id % 4)}s ease-in-out infinite`,
                animationDelay: `${particle.id * 0.1}s`,
                boxShadow: `0 0 20px ${particle.color}`,
              }}
            />
          ))}
          <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/5 via-purple-500/5 to-pink-500/5 animate-pulse"></div>
        </div>

        <style jsx>{`
          @keyframes float {
            0%, 100% { transform: translateY(0px) rotate(0deg) scale(1); }
            25% { transform: translateY(-25px) rotate(90deg) scale(1.3); }
            50% { transform: translateY(-15px) rotate(180deg) scale(0.7); }
            75% { transform: translateY(-20px) rotate(270deg) scale(1.1); }
          }
          @keyframes glitch {
            0% { transform: translate(0); filter: hue-rotate(0deg) saturate(1); }
            10% { transform: translate(-2px, 2px); filter: hue-rotate(90deg) saturate(2); }
            20% { transform: translate(-2px, -2px); filter: hue-rotate(180deg) saturate(0.5); }
            30% { transform: translate(2px, 2px); filter: hue-rotate(270deg) saturate(1.5); }
            40% { transform: translate(2px, -2px); filter: hue-rotate(360deg) saturate(1); }
            50% { transform: translate(-1px, 1px); filter: hue-rotate(45deg) saturate(2); }
            60% { transform: translate(-1px, -1px); filter: hue-rotate(135deg) saturate(0.8); }
            70% { transform: translate(1px, 1px); filter: hue-rotate(225deg) saturate(1.2); }
            80% { transform: translate(1px, -1px); filter: hue-rotate(315deg) saturate(1.8); }
            90% { transform: translate(0, 1px); filter: hue-rotate(180deg) saturate(1); }
            100% { transform: translate(0); filter: hue-rotate(0deg) saturate(1); }
          }
          @keyframes rainbow {
            0% { background-position: 0% 50%; }
            50% { background-position: 100% 50%; }
            100% { background-position: 0% 50%; }
          }
          .glitch-effect {
            animation: glitch 0.2s ease-in-out;
          }
          .rainbow-text {
            background: linear-gradient(-45deg, #00d4ff, #ff6b35, #ffd700, #00ff88, #ff3366, #8a2be2);
            background-size: 400% 400%;
            animation: rainbow 2s ease infinite;
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
            background-clip: text;
          }
          .neon-glow {
            box-shadow: 0 0 20px #00d4ff, 0 0 40px #00d4ff, 0 0 60px #00d4ff;
          }
          .neon-border {
            border: 2px solid #00d4ff;
            box-shadow: 0 0 20px #00d4ff, inset 0 0 20px #00d4ff;
          }
        `}</style>

        <div className="max-w-md mx-auto relative z-10">
          {/* CRAZY Header */}
          <div className={`p-6 relative overflow-hidden ${glitchEffect ? "glitch-effect" : ""}`}>
            <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/20 via-purple-500/20 to-pink-500/20 backdrop-blur-sm"></div>
            <div className="relative z-10">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                  <Avatar
                    className="h-12 w-12 neon-border animate-pulse cursor-pointer"
                    onClick={() => setShowProfile(true)}
                  >
                    <AvatarImage src={user.avatar || "/placeholder.svg"} />
                    <AvatarFallback>💎</AvatarFallback>
                  </Avatar>
                  <div>
                    <h1 className="text-xl font-bold rainbow-text">NEOBANK</h1>
                    <p className={`text-sm ${darkMode ? "text-cyan-400" : "text-cyan-600"} font-mono`}>
                      Welcome, {user.name.split(" ")[0]}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Button
                    variant="ghost"
                    size="icon"
                    className="relative neon-glow"
                    onClick={() => setShowNotifications(true)}
                  >
                    <Bell className="h-5 w-5 text-cyan-400 animate-bounce" />
                    <div className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full animate-ping"></div>
                  </Button>
                  <Button variant="ghost" size="icon" onClick={() => setDarkMode(!darkMode)} className="neon-glow">
                    {darkMode ? (
                      <Sun className="h-5 w-5 text-yellow-400 animate-spin" style={{ animationDuration: "4s" }} />
                    ) : (
                      <Moon className="h-5 w-5 text-blue-400 animate-bounce" />
                    )}
                  </Button>
                </div>
              </div>

              {/* Balance Card with INSANE effects */}
              <Card
                className={`${darkMode ? "bg-gray-900/80 border-cyan-500/50" : "bg-white/80 border-cyan-500/50"} backdrop-blur-md neon-glow relative overflow-hidden`}
              >
                <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/10 via-purple-500/10 to-pink-500/10 animate-pulse"></div>
                <CardContent className="p-6 relative z-10">
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <p className={`text-sm ${darkMode ? "text-gray-400" : "text-gray-600"} font-mono`}>
                        TOTAL BALANCE
                      </p>
                      <div className="flex items-center gap-2">
                        {balanceVisible ? (
                          <h2 className="text-3xl font-bold rainbow-text">${user.balance.toLocaleString()}</h2>
                        ) : (
                          <h2 className="text-3xl font-bold text-gray-500">••••••</h2>
                        )}
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => setBalanceVisible(!balanceVisible)}
                          className="hover:scale-125 transition-transform"
                        >
                          {balanceVisible ? (
                            <Eye className="h-4 w-4 text-cyan-400 animate-pulse" />
                          ) : (
                            <EyeOff className="h-4 w-4 text-gray-400" />
                          )}
                        </Button>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className={`text-xs ${darkMode ? "text-gray-400" : "text-gray-600"} font-mono`}>ACCOUNT</p>
                      <p className={`text-sm font-mono ${darkMode ? "text-cyan-400" : "text-cyan-600"}`}>
                        {user.accountNumber}
                      </p>
                    </div>
                  </div>

                  {/* Quick Actions */}
                  <div className="grid grid-cols-4 gap-3">
                    {[
                      {
                        icon: Send,
                        label: "Send",
                        color: "from-blue-500 to-cyan-500",
                        action: () => setShowSendMoney(true),
                      },
                      {
                        icon: Plus,
                        label: "Add",
                        color: "from-green-500 to-emerald-500",
                        action: () => setShowAddCard(true),
                      },
                      {
                        icon: QrCode,
                        label: "Pay",
                        color: "from-purple-500 to-pink-500",
                        action: () => setShowQRPay(true),
                      },
                      {
                        icon: MoreHorizontal,
                        label: "More",
                        color: "from-orange-500 to-red-500",
                        action: () => setActiveTab("settings"),
                      },
                    ].map((action, index) => (
                      <Button
                        key={index}
                        className={`h-16 bg-gradient-to-r ${action.color} hover:scale-110 transition-all neon-glow rounded-xl`}
                        style={{
                          animation: `float ${1.5 + index * 0.3}s ease-in-out infinite`,
                          animationDelay: `${index * 0.2}s`,
                        }}
                        onClick={action.action}
                      >
                        <div className="flex flex-col items-center gap-1">
                          <action.icon className="h-5 w-5 text-white animate-pulse" />
                          <span className="text-xs font-semibold text-white">{action.label}</span>
                        </div>
                      </Button>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Cards Carousel */}
          <div className="px-6 mb-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className={`text-lg font-bold ${darkMode ? "text-white" : "text-black"} rainbow-text`}>MY CARDS</h2>
              <Button
                variant="ghost"
                size="sm"
                className="text-cyan-400 hover:scale-110 transition-transform"
                onClick={() => setShowAddCard(true)}
              >
                <Plus className="h-4 w-4 mr-1 animate-spin" style={{ animationDuration: "3s" }} />
                Add Card
              </Button>
            </div>

            <div className="flex gap-4 overflow-x-auto pb-4">
              {cards.map((card, index) => (
                <Card
                  key={card.id}
                  className={`min-w-[280px] bg-gradient-to-br ${card.color} text-white relative overflow-hidden cursor-pointer hover:scale-105 transition-all neon-glow ${!card.isActive && card.isToggleable ? "opacity-50" : ""}`}
                  style={{
                    animation: `float ${2 + index}s ease-in-out infinite`,
                    animationDelay: `${index * 0.5}s`,
                  }}
                  onClick={() => toggleCard(card.id)}
                >
                  <div className="absolute inset-0 bg-black/20 backdrop-blur-sm"></div>
                  <CardContent className="p-6 relative z-10">
                    <div className="flex justify-between items-start mb-8">
                      <div>
                        <p className="text-sm opacity-80 font-mono">{card.type.toUpperCase()}</p>
                        <h3 className="font-bold text-lg">{card.name}</h3>
                        {card.isToggleable && (
                          <Badge className={`mt-1 ${card.isActive ? "bg-green-500" : "bg-red-500"}`}>
                            {card.isActive ? "ACTIVE" : "INACTIVE"}
                          </Badge>
                        )}
                        {!card.isToggleable && <Badge className="mt-1 bg-yellow-500">LOCKED</Badge>}
                      </div>
                      <div className="flex gap-1">
                        <div className="w-8 h-6 bg-white/30 rounded"></div>
                        <div className="w-8 h-6 bg-white/50 rounded"></div>
                      </div>
                    </div>

                    <div className="mb-4">
                      <p className="text-2xl font-mono tracking-wider">{card.number}</p>
                    </div>

                    <div className="flex justify-between items-end">
                      <div>
                        <p className="text-xs opacity-80">BALANCE</p>
                        <p className="text-xl font-bold">${card.balance.toLocaleString()}</p>
                        {card.limit && <p className="text-xs opacity-80">Limit: ${card.limit.toLocaleString()}</p>}
                        {card.apy && <p className="text-xs opacity-80">{card.apy}% APY</p>}
                      </div>
                      <div className="text-right">
                        <NfcIcon className="h-6 w-6 animate-pulse" />
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Financial Overview */}
          <div className="px-6 mb-6">
            <h2 className={`text-lg font-bold mb-4 ${darkMode ? "text-white" : "text-black"} rainbow-text`}>
              FINANCIAL OVERVIEW
            </h2>
            <div className="grid grid-cols-2 gap-4">
              {[
                {
                  icon: PiggyBank,
                  label: "Savings",
                  value: `$${user.savingsBalance.toLocaleString()}`,
                  change: "+12.5%",
                  color: "green",
                  isPositive: true,
                },
                {
                  icon: TrendingUp,
                  label: "Investments",
                  value: `$${user.investmentValue.toLocaleString()}`,
                  change: "+8.7%",
                  color: "blue",
                  isPositive: true,
                },
                {
                  icon: CreditCard,
                  label: "Credit Used",
                  value: `$${user.creditUsed.toLocaleString()}`,
                  change: "-5.2%",
                  color: "orange",
                  isPositive: false,
                },
                {
                  icon: Coins,
                  label: "Crypto",
                  value: `$${user.cryptoValue.toLocaleString()}`,
                  change: "+23.1%",
                  color: "purple",
                  isPositive: true,
                },
              ].map((item, index) => (
                <Card
                  key={index}
                  className={`${darkMode ? "bg-gray-900/80 border-gray-700/50" : "bg-white/80 border-gray-200/50"} backdrop-blur-md hover:scale-105 transition-all neon-glow cursor-pointer`}
                  style={{
                    animation: `float ${1.8 + index * 0.4}s ease-in-out infinite`,
                    animationDelay: `${index * 0.3}s`,
                  }}
                  onClick={() => setActiveTab("invest")}
                >
                  <CardContent className="p-4">
                    <div className="flex items-center gap-3 mb-2">
                      <item.icon className={`h-6 w-6 text-${item.color}-500 animate-pulse`} />
                      <span className={`text-sm ${darkMode ? "text-gray-400" : "text-gray-600"} font-mono`}>
                        {item.label}
                      </span>
                    </div>
                    <p className={`text-xl font-bold ${darkMode ? "text-white" : "text-black"} mb-1`}>{item.value}</p>
                    <div className="flex items-center gap-1">
                      {item.isPositive ? (
                        <ArrowUpRight className="h-3 w-3 text-green-500 animate-bounce" />
                      ) : (
                        <ArrowDownLeft className="h-3 w-3 text-red-500 animate-bounce" />
                      )}
                      <span className={`text-xs font-mono ${item.isPositive ? "text-green-500" : "text-red-500"}`}>
                        {item.change}
                      </span>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Recent Transactions */}
          <div className="px-6 pb-24">
            <div className="flex items-center justify-between mb-4">
              <h2 className={`text-lg font-bold ${darkMode ? "text-white" : "text-black"} rainbow-text`}>
                RECENT ACTIVITY
              </h2>
              <Button variant="ghost" size="sm" className="text-cyan-400 hover:scale-110 transition-transform">
                <Filter className="h-4 w-4 mr-1 animate-pulse" />
                Filter
              </Button>
            </div>

            <div className="space-y-3">
              {transactions.map((transaction, index) => (
                <Card
                  key={transaction.id}
                  className={`${darkMode ? "bg-gray-900/60 hover:bg-gray-800/80" : "bg-white/60 hover:bg-gray-50/80"} backdrop-blur-sm cursor-pointer transition-all hover:scale-105 neon-glow`}
                  style={{
                    animation: `float ${1.5 + index * 0.2}s ease-in-out infinite`,
                    animationDelay: `${index * 0.1}s`,
                  }}
                  onClick={() => setShowTransactionDetails(transaction)}
                >
                  <CardContent className="p-4">
                    <div className="flex items-center gap-3">
                      <div className={`p-2 rounded-full bg-${transaction.color}-500/20`}>
                        <transaction.icon className={`h-5 w-5 text-${transaction.color}-500 animate-pulse`} />
                      </div>
                      <div className="flex-1">
                        <h4 className={`font-semibold ${darkMode ? "text-white" : "text-black"}`}>
                          {transaction.merchant}
                        </h4>
                        <p className={`text-sm ${darkMode ? "text-gray-400" : "text-gray-600"}`}>{transaction.date}</p>
                      </div>
                      <div className="text-right">
                        <p className={`font-bold ${transaction.type === "income" ? "text-green-500" : "text-red-500"}`}>
                          {transaction.type === "income" ? "+" : ""}${Math.abs(transaction.amount).toLocaleString()}
                        </p>
                        <Badge
                          variant={transaction.status === "completed" ? "default" : "secondary"}
                          className={`text-xs ${transaction.status === "completed" ? "bg-green-500/20 text-green-500" : "bg-yellow-500/20 text-yellow-500"} animate-pulse`}
                        >
                          {transaction.status}
                        </Badge>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* INSANE Bottom Navigation */}
          <div
            className={`fixed bottom-0 left-1/2 transform -translate-x-1/2 w-full max-w-md ${darkMode ? "bg-black/90" : "bg-white/90"} backdrop-blur-md border-t ${darkMode ? "border-gray-700" : "border-gray-200"} neon-border`}
          >
            <div className="flex items-center justify-around py-3">
              {[
                { icon: Home, label: "HOME", tab: "home" },
                { icon: CreditCard, label: "CARDS", tab: "cards" },
                { icon: TrendingUp, label: "INVEST", tab: "invest" },
                { icon: Send, label: "TRANSFER", tab: "transfer" },
                { icon: Settings, label: "MORE", tab: "settings" },
              ].map((nav) => (
                <Button
                  key={nav.tab}
                  variant="ghost"
                  size="sm"
                  className={`flex flex-col items-center gap-1 transition-all ${
                    activeTab === nav.tab
                      ? darkMode
                        ? "text-cyan-400"
                        : "text-cyan-500"
                      : darkMode
                        ? "text-gray-400"
                        : "text-gray-600"
                  }`}
                  onClick={() => setActiveTab(nav.tab)}
                >
                  <nav.icon className={`h-6 w-6 ${activeTab === nav.tab ? "animate-bounce" : ""}`} />
                  <span className="text-xs font-mono">{nav.label}</span>
                </Button>
              ))}
            </div>
          </div>
        </div>

        {/* MODALS */}

        {/* Add Card Modal */}
        <Modal isOpen={showAddCard} onClose={() => setShowAddCard(false)} title="ADD NEW CARD">
          <div className="space-y-4">
            <div>
              <Label className={`text-sm font-mono ${darkMode ? "text-cyan-400" : "text-cyan-600"}`}>CARD NAME</Label>
              <Input
                value={cardName}
                onChange={(e) => setCardName(e.target.value)}
                placeholder="e.g., My Credit Card"
                className="neon-border mt-1"
              />
            </div>
            <div>
              <Label className={`text-sm font-mono ${darkMode ? "text-cyan-400" : "text-cyan-600"}`}>CARD NUMBER</Label>
              <Input
                value={cardNumber}
                onChange={(e) => setCardNumber(e.target.value)}
                placeholder="1234 5678 9012 3456"
                className="neon-border mt-1"
                maxLength={19}
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label className={`text-sm font-mono ${darkMode ? "text-cyan-400" : "text-cyan-600"}`}>EXPIRY</Label>
                <Input
                  value={cardExpiry}
                  onChange={(e) => setCardExpiry(e.target.value)}
                  placeholder="MM/YY"
                  className="neon-border mt-1"
                  maxLength={5}
                />
              </div>
              <div>
                <Label className={`text-sm font-mono ${darkMode ? "text-cyan-400" : "text-cyan-600"}`}>CVV</Label>
                <Input
                  value={cardCVV}
                  onChange={(e) => setCardCVV(e.target.value)}
                  placeholder="123"
                  className="neon-border mt-1"
                  maxLength={3}
                  type="password"
                />
              </div>
            </div>
            <Button
              onClick={handleAddCard}
              className="w-full bg-gradient-to-r from-cyan-500 to-purple-500 hover:from-purple-500 hover:to-pink-500 neon-glow"
            >
              <Plus className="h-4 w-4 mr-2 animate-spin" style={{ animationDuration: "2s" }} />
              ADD CARD
            </Button>
          </div>
        </Modal>

        {/* Send Money Modal */}
        <Modal isOpen={showSendMoney} onClose={() => setShowSendMoney(false)} title="SEND MONEY">
          <div className="space-y-4">
            <div>
              <Label className={`text-sm font-mono ${darkMode ? "text-cyan-400" : "text-cyan-600"}`}>RECIPIENT</Label>
              <Input
                value={sendRecipient}
                onChange={(e) => setSendRecipient(e.target.value)}
                placeholder="Enter name or email"
                className="neon-border mt-1"
              />
            </div>
            <div>
              <Label className={`text-sm font-mono ${darkMode ? "text-cyan-400" : "text-cyan-600"}`}>AMOUNT</Label>
              <Input
                value={sendAmount}
                onChange={(e) => setSendAmount(e.target.value)}
                placeholder="0.00"
                className="neon-border mt-1"
                type="number"
              />
            </div>
            <div className="grid grid-cols-3 gap-2">
              {["$50", "$100", "$500"].map((amount) => (
                <Button
                  key={amount}
                  variant="outline"
                  onClick={() => setSendAmount(amount.slice(1))}
                  className="neon-border hover:scale-105 transition-transform"
                >
                  {amount}
                </Button>
              ))}
            </div>
            <Button
              onClick={handleSendMoney}
              className="w-full bg-gradient-to-r from-blue-500 to-cyan-500 hover:from-cyan-500 hover:to-blue-500 neon-glow"
            >
              <Send className="h-4 w-4 mr-2 animate-pulse" />
              SEND MONEY
            </Button>
          </div>
        </Modal>

        {/* QR Pay Modal */}
        <Modal isOpen={showQRPay} onClose={() => setShowQRPay(false)} title="QR CODE PAY">
          <div className="text-center space-y-4">
            <div className="w-48 h-48 mx-auto bg-gradient-to-br from-purple-500 to-pink-500 rounded-2xl flex items-center justify-center neon-glow">
              <QrCode className="h-32 w-32 text-white animate-pulse" />
            </div>
            <p className={`text-sm ${darkMode ? "text-gray-400" : "text-gray-600"} font-mono`}>
              Scan QR code to pay or show this to receive payment
            </p>
            <div className="grid grid-cols-2 gap-4">
              <Button className="bg-gradient-to-r from-green-500 to-emerald-500 neon-glow">
                <Camera className="h-4 w-4 mr-2" />
                SCAN
              </Button>
              <Button className="bg-gradient-to-r from-purple-500 to-pink-500 neon-glow">
                <Share2 className="h-4 w-4 mr-2" />
                SHARE
              </Button>
            </div>
          </div>
        </Modal>

        {/* Profile Modal */}
        <Modal isOpen={showProfile} onClose={() => setShowProfile(false)} title="PROFILE">
          <div className="space-y-4">
            <div className="text-center">
              <Avatar className="h-24 w-24 mx-auto neon-border mb-4">
                <AvatarImage src={user.avatar || "/placeholder.svg"} />
                <AvatarFallback>💎</AvatarFallback>
              </Avatar>
              <h3 className={`text-xl font-bold ${darkMode ? "text-white" : "text-black"}`}>{user.name}</h3>
              <p className={`text-sm ${darkMode ? "text-gray-400" : "text-gray-600"}`}>{user.email}</p>
              <div className="flex items-center justify-center gap-2 mt-2">
                <Crown className="h-4 w-4 text-yellow-500 animate-pulse" />
                <span className="text-sm text-yellow-500 font-mono">PREMIUM MEMBER</span>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="text-center p-3 bg-gradient-to-r from-green-500/20 to-emerald-500/20 rounded-lg neon-border">
                <p className="text-2xl font-bold text-green-500">{user.creditScore}</p>
                <p className="text-xs text-green-500">Credit Score</p>
              </div>
              <div className="text-center p-3 bg-gradient-to-r from-blue-500/20 to-cyan-500/20 rounded-lg neon-border">
                <p className="text-2xl font-bold text-blue-500">{user.memberSince}</p>
                <p className="text-xs text-blue-500">Member Since</p>
              </div>
            </div>
            <Button className="w-full bg-gradient-to-r from-cyan-500 to-purple-500 neon-glow">
              <Edit className="h-4 w-4 mr-2" />
              EDIT PROFILE
            </Button>
          </div>
        </Modal>

        {/* Notifications Modal */}
        <Modal isOpen={showNotifications} onClose={() => setShowNotifications(false)} title="NOTIFICATIONS">
          <div className="space-y-3">
            {notifications.map((notification) => (
              <Card
                key={notification.id}
                className={`${darkMode ? "bg-gray-800/60" : "bg-gray-100/60"} backdrop-blur-sm neon-border`}
              >
                <CardContent className="p-4">
                  <div className="flex items-start gap-3">
                    <div
                      className={`p-2 rounded-full ${
                        notification.type === "success"
                          ? "bg-green-500/20"
                          : notification.type === "expense"
                            ? "bg-red-500/20"
                            : "bg-blue-500/20"
                      }`}
                    >
                      <notification.icon
                        className={`h-4 w-4 ${
                          notification.type === "success"
                            ? "text-green-500"
                            : notification.type === "expense"
                              ? "text-red-500"
                              : "text-blue-500"
                        } animate-pulse`}
                      />
                    </div>
                    <div className="flex-1">
                      <h4 className={`font-semibold ${darkMode ? "text-white" : "text-black"}`}>
                        {notification.title}
                      </h4>
                      <p className={`text-sm ${darkMode ? "text-gray-400" : "text-gray-600"}`}>
                        {notification.message}
                      </p>
                      <p className={`text-xs ${darkMode ? "text-gray-500" : "text-gray-500"} mt-1`}>
                        {notification.time}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </Modal>

        {/* Transaction Details Modal */}
        <Modal
          isOpen={!!showTransactionDetails}
          onClose={() => setShowTransactionDetails(null)}
          title="TRANSACTION DETAILS"
        >
          {showTransactionDetails && (
            <div className="space-y-4">
              <div className="text-center">
                <div className={`p-4 rounded-full bg-${showTransactionDetails.color}-500/20 w-fit mx-auto mb-4`}>
                  <showTransactionDetails.icon className={`h-8 w-8 text-${showTransactionDetails.color}-500`} />
                </div>
                <h3
                  className={`text-2xl font-bold ${showTransactionDetails.type === "income" ? "text-green-500" : "text-red-500"}`}
                >
                  {showTransactionDetails.type === "income" ? "+" : ""}$
                  {Math.abs(showTransactionDetails.amount).toLocaleString()}
                </h3>
                <p className={`text-lg font-semibold ${darkMode ? "text-white" : "text-black"}`}>
                  {showTransactionDetails.merchant}
                </p>
              </div>

              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className={`${darkMode ? "text-gray-400" : "text-gray-600"}`}>Date</span>
                  <span className={`${darkMode ? "text-white" : "text-black"} font-mono`}>
                    {showTransactionDetails.date}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className={`${darkMode ? "text-gray-400" : "text-gray-600"}`}>Status</span>
                  <Badge
                    className={`${showTransactionDetails.status === "completed" ? "bg-green-500/20 text-green-500" : "bg-yellow-500/20 text-yellow-500"}`}
                  >
                    {showTransactionDetails.status}
                  </Badge>
                </div>
                <div className="flex justify-between">
                  <span className={`${darkMode ? "text-gray-400" : "text-gray-600"}`}>Category</span>
                  <span className={`${darkMode ? "text-white" : "text-black"} font-mono capitalize`}>
                    {showTransactionDetails.category}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className={`${darkMode ? "text-gray-400" : "text-gray-600"}`}>Description</span>
                  <span className={`${darkMode ? "text-white" : "text-black"}`}>
                    {showTransactionDetails.description}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className={`${darkMode ? "text-gray-400" : "text-gray-600"}`}>Location</span>
                  <span className={`${darkMode ? "text-white" : "text-black"}`}>{showTransactionDetails.location}</span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 pt-4">
                <Button variant="outline" className="neon-border bg-transparent">
                  <Copy className="h-4 w-4 mr-2" />
                  COPY
                </Button>
                <Button className="bg-gradient-to-r from-cyan-500 to-purple-500 neon-glow">
                  <Share2 className="h-4 w-4 mr-2" />
                  SHARE
                </Button>
              </div>
            </div>
          )}
        </Modal>
      </div>
    )
  }

  // Settings Page (keeping the existing settings code but adding interactive elements)
  if (activeTab === "settings") {
    return (
      <div className={`min-h-screen transition-all duration-500 ${themeClasses} relative overflow-hidden`}>
        {/* Background Effects */}
        <div className="fixed inset-0 pointer-events-none">
          {particles.map((particle) => (
            <div
              key={particle.id}
              className="absolute w-3 h-3 rounded-full animate-spin opacity-40"
              style={{
                left: `${particle.x}%`,
                top: `${particle.y}%`,
                backgroundColor: particle.color,
                animationDuration: `${2 + (particle.id % 4)}s`,
                boxShadow: `0 0 15px ${particle.color}`,
              }}
            />
          ))}
        </div>

        <div className="max-w-md mx-auto relative z-10">
          {/* Header */}
          <div className="p-6 border-b border-gray-700">
            <h1 className="text-2xl font-bold rainbow-text mb-2">SETTINGS & MORE</h1>
            <p className={`text-sm ${darkMode ? "text-gray-400" : "text-gray-600"} font-mono`}>
              Manage your financial universe
            </p>
          </div>

          <div className="pb-24">
            {/* Support & Help */}
            <div className="p-6 border-b border-gray-700/50">
              <h2 className={`text-lg font-semibold mb-4 ${darkMode ? "text-white" : "text-black"}`}>
                🆘 SUPPORT & HELP
              </h2>
              <div className="space-y-2">
                {[
                  {
                    icon: HelpCircle,
                    label: "Help Center",
                    desc: "FAQs and tutorials",
                    action: () => alert("Opening Help Center..."),
                  },
                  {
                    icon: MessageCircle,
                    label: "Live Chat",
                    desc: "Chat with support team",
                    action: () => setShowSupport(true),
                  },
                  {
                    icon: Phone,
                    label: "Call Support",
                    desc: "24/7 phone support",
                    action: () => alert("Calling support: 1-800-NEOBANK"),
                  },
                  {
                    icon: Mail,
                    label: "Email Support",
                    desc: "Send us an email",
                    action: () => alert("Opening email client..."),
                  },
                  {
                    icon: FileText,
                    label: "Terms & Conditions",
                    desc: "Legal documents",
                    action: () => alert("Opening terms..."),
                  },
                  {
                    icon: Shield,
                    label: "Privacy Policy",
                    desc: "How we protect your data",
                    action: () => alert("Opening privacy policy..."),
                  },
                  {
                    icon: Star,
                    label: "Rate App",
                    desc: "Share your feedback",
                    action: () => alert("Thank you for rating us 5 stars! ⭐"),
                  },
                  {
                    icon: Share2,
                    label: "Refer Friends",
                    desc: "Earn rewards for referrals",
                    action: () => alert("Referral link copied! Share and earn $50 per friend."),
                  },
                ].map((item, index) => (
                  <Card
                    key={index}
                    className={`${darkMode ? "bg-gray-900/60 hover:bg-gray-800/80" : "bg-white/60 hover:bg-gray-50/80"} backdrop-blur-sm cursor-pointer transition-all hover:scale-105 neon-glow`}
                    onClick={item.action}
                  >
                    <CardContent className="p-4">
                      <div className="flex items-center gap-3">
                        <item.icon className="h-5 w-5 text-green-400 animate-pulse" />
                        <div className="flex-1">
                          <p className={`font-semibold ${darkMode ? "text-white" : "text-black"}`}>{item.label}</p>
                          <p className={`text-xs ${darkMode ? "text-gray-400" : "text-gray-600"}`}>{item.desc}</p>
                        </div>
                        <ChevronRight className={`h-4 w-4 ${darkMode ? "text-gray-400" : "text-gray-600"}`} />
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </div>

          {/* Bottom Navigation */}
          <div
            className={`fixed bottom-0 left-1/2 transform -translate-x-1/2 w-full max-w-md ${darkMode ? "bg-black/90" : "bg-white/90"} backdrop-blur-md border-t ${darkMode ? "border-gray-700" : "border-gray-200"} neon-border`}
          >
            <div className="flex items-center justify-around py-3">
              {[
                { icon: Home, label: "HOME", tab: "home" },
                { icon: CreditCard, label: "CARDS", tab: "cards" },
                { icon: TrendingUp, label: "INVEST", tab: "invest" },
                { icon: Send, label: "TRANSFER", tab: "transfer" },
                { icon: Settings, label: "MORE", tab: "settings" },
              ].map((nav) => (
                <Button
                  key={nav.tab}
                  variant="ghost"
                  size="sm"
                  className={`flex flex-col items-center gap-1 transition-all ${
                    activeTab === nav.tab
                      ? darkMode
                        ? "text-cyan-400"
                        : "text-cyan-500"
                      : darkMode
                        ? "text-gray-400"
                        : "text-gray-600"
                  }`}
                  onClick={() => setActiveTab(nav.tab)}
                >
                  <nav.icon className={`h-6 w-6 ${activeTab === nav.tab ? "animate-bounce" : ""}`} />
                  <span className="text-xs font-mono">{nav.label}</span>
                </Button>
              ))}
            </div>
          </div>
        </div>

        {/* Support Chat Modal */}
        <Modal isOpen={showSupport} onClose={() => setShowSupport(false)} title="LIVE SUPPORT">
          <div className="space-y-4">
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-r from-green-500 to-emerald-500 rounded-full flex items-center justify-center mx-auto mb-4 neon-glow">
                <Headphones className="h-8 w-8 text-white animate-pulse" />
              </div>
              <h3 className={`text-lg font-bold ${darkMode ? "text-white" : "text-black"}`}>Connect with Support</h3>
              <p className={`text-sm ${darkMode ? "text-gray-400" : "text-gray-600"}`}>Average wait time: 2 minutes</p>
            </div>

            <div className="space-y-3">
              <Button className="w-full bg-gradient-to-r from-green-500 to-emerald-500 neon-glow">
                <MessageCircle className="h-4 w-4 mr-2" />
                START LIVE CHAT
              </Button>
              <Button className="w-full bg-gradient-to-r from-blue-500 to-cyan-500 neon-glow">
                <Phone className="h-4 w-4 mr-2" />
                REQUEST CALLBACK
              </Button>
              <Button variant="outline" className="w-full neon-border bg-transparent">
                <Mail className="h-4 w-4 mr-2" />
                SEND EMAIL
              </Button>
            </div>
          </div>
        </Modal>
      </div>
    )
  }

  // Other tabs placeholder
  return (
    <div className={`min-h-screen transition-all duration-500 ${themeClasses} relative overflow-hidden`}>
      {/* Background Effects */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/20 via-purple-500/20 to-pink-500/20 animate-pulse"></div>
        {particles.map((particle) => (
          <div
            key={particle.id}
            className="absolute w-4 h-4 rounded-full animate-bounce opacity-60"
            style={{
              left: `${particle.x}%`,
              top: `${particle.y}%`,
              backgroundColor: particle.color,
              animationDelay: `${particle.id * 0.1}s`,
              animationDuration: `${2 + (particle.id % 3)}s`,
              boxShadow: `0 0 20px ${particle.color}`,
            }}
          />
        ))}
      </div>

      <div className="max-w-md mx-auto relative z-10 min-h-screen flex items-center justify-center">
        <div className="text-center p-8">
          <div className="text-8xl mb-6 animate-spin" style={{ animationDuration: "3s" }}>
            💎
          </div>
          <h2 className={`text-4xl font-bold mb-4 rainbow-text tracking-wider`}>NEOBANK</h2>
          <p className={`${darkMode ? "text-cyan-400" : "text-cyan-600"} mb-6 font-mono animate-pulse`}>
            LOADING FINANCIAL MATRIX...
          </p>
          <div className="w-64 h-4 bg-gray-700 rounded-full mx-auto mb-6 overflow-hidden neon-border">
            <div
              className="h-full bg-gradient-to-r from-cyan-500 via-purple-500 to-pink-500 rounded-full animate-pulse"
              style={{ width: "80%" }}
            >
              <div className="h-full bg-white/30 animate-pulse"></div>
            </div>
          </div>
          <Button
            className="bg-gradient-to-r from-cyan-500 to-purple-500 hover:from-purple-500 hover:to-pink-500 text-white font-mono neon-glow hover:scale-110 transition-all"
            onClick={() => setActiveTab("home")}
          >
            ENTER THE VAULT
          </Button>
        </div>

        {/* Bottom Navigation */}
        <div
          className={`fixed bottom-0 left-1/2 transform -translate-x-1/2 w-full max-w-md ${darkMode ? "bg-black/90" : "bg-white/90"} backdrop-blur-md border-t ${darkMode ? "border-gray-700" : "border-gray-200"} neon-border`}
        >
          <div className="flex items-center justify-around py-3">
            {[
              { icon: Home, label: "HOME", tab: "home" },
              { icon: CreditCard, label: "CARDS", tab: "cards" },
              { icon: TrendingUp, label: "INVEST", tab: "invest" },
              { icon: Send, label: "TRANSFER", tab: "transfer" },
              { icon: Settings, label: "MORE", tab: "settings" },
            ].map((nav) => (
              <Button
                key={nav.tab}
                variant="ghost"
                size="sm"
                className={`flex flex-col items-center gap-1 transition-all ${
                  activeTab === nav.tab
                    ? darkMode
                      ? "text-cyan-400"
                      : "text-cyan-500"
                    : darkMode
                      ? "text-gray-400"
                      : "text-gray-600"
                }`}
                onClick={() => setActiveTab(nav.tab)}
              >
                <nav.icon className={`h-6 w-6 ${activeTab === nav.tab ? "animate-bounce" : ""}`} />
                <span className="text-xs font-mono">{nav.label}</span>
              </Button>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
