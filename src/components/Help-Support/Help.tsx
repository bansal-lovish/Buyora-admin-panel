'use client'

import { useState, useRef, useEffect } from 'react'
import { Send, Bot, User, MessageCircle, Search, Paperclip, Smile, MoreVertical, Check, Clock, HelpCircle, Phone, Mail, FileText } from 'lucide-react'

interface Message {
    id: string
    text: string
    sender: 'user' | 'bot'
    timestamp: string
    status?: 'sending' | 'sent' | 'error'
}

interface FAQ {
    id: string
    question: string
    answer: string
    category: string
    helpful: number
}

export default function HelpPage() {
    const [messages, setMessages] = useState<Message[]>([
        {
            id: '1',
            text: 'Hello! I\'m here to help you. How can I assist you today?',
            sender: 'bot',
            timestamp: new Date().toLocaleTimeString()
        }
    ])
    const [inputMessage, setInputMessage] = useState('')
    const [isTyping, setIsTyping] = useState(false)
    const [searchQuery, setSearchQuery] = useState('')
    const [selectedCategory, setSelectedCategory] = useState('all')
    const messagesEndRef = useRef<HTMLDivElement>(null)

    const faqs: FAQ[] = [
        {
            id: '1',
            question: 'How do I reset my password?',
            answer: 'Go to Settings > Security > Change Password. Enter your current password and then create a new one.',
            category: 'Account',
            helpful: 156
        },
        {
            id: '2',
            question: 'What payment methods do you accept?',
            answer: 'We accept all major credit cards, PayPal, and bank transfers. All payments are secure and encrypted.',
            category: 'Billing',
            helpful: 89
        },
        {
            id: '3',
            question: 'How can I track my order?',
            answer: 'Go to Orders > Track Order. Enter your order number or email to see real-time tracking information.',
            category: 'Orders',
            helpful: 234
        },
        {
            id: '4',
            question: 'What is your return policy?',
            answer: 'We offer 30-day return policy for all unused items in original packaging. Contact support for return authorization.',
            category: 'Returns',
            helpful: 67
        },
        {
            id: '5',
            question: 'How do I contact customer support?',
            answer: 'You can reach us via live chat, email at support@example.com, or call 1-800-SUPPORT during business hours.',
            category: 'Contact',
            helpful: 198
        }
    ]

    const categories = ['all', 'Account', 'Billing', 'Orders', 'Returns', 'Contact', 'Technical']

    const filteredFAQs = faqs.filter(faq => {
        const matchesSearch = faq.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
            faq.answer.toLowerCase().includes(searchQuery.toLowerCase())
        const matchesCategory = selectedCategory === 'all' || faq.category === selectedCategory
        return matchesSearch && matchesCategory
    })

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
    }

    useEffect(() => {
        scrollToBottom()
    }, [messages])

    const handleSendMessage = async () => {
        if (!inputMessage.trim()) return

        const userMessage: Message = {
            id: Date.now().toString(),
            text: inputMessage,
            sender: 'user',
            timestamp: new Date().toLocaleTimeString(),
            status: 'sending'
        }

        setMessages(prev => [...prev, userMessage])
        setInputMessage('')
        setIsTyping(true)

        // Simulate bot response
        setTimeout(() => {
            const botResponse = getBotResponse(inputMessage)
            const botMessage: Message = {
                id: (Date.now() + 1).toString(),
                text: botResponse,
                sender: 'bot',
                timestamp: new Date().toLocaleTimeString()
            }

            setMessages(prev => [
                ...prev.map(msg => msg.id === userMessage.id ? { ...msg, status: 'sent' as 'sent' } : msg),
                botMessage
            ])
            setIsTyping(false)
        }, 1500)
    }

    const getBotResponse = (userMessage: string): string => {
        const lowerMessage = userMessage.toLowerCase()

        if (lowerMessage.includes('password') || lowerMessage.includes('reset')) {
            return 'I can help you reset your password! Go to Settings > Security > Change Password. You\'ll need to enter your current password and then create a new one. Would you like me to guide you through this process?'
        }

        if (lowerMessage.includes('payment') || lowerMessage.includes('billing')) {
            return 'We accept various payment methods including credit cards, PayPal, and bank transfers. All transactions are secure. For billing issues, please check your Billing section or contact our support team.'
        }

        if (lowerMessage.includes('order') || lowerMessage.includes('track')) {
            return 'You can track your order in the Orders section. Simply enter your order number or the email address used for the purchase. You\'ll see real-time updates on your shipment.'
        }

        if (lowerMessage.includes('return') || lowerMessage.includes('refund')) {
            return 'Our return policy allows returns within 30 days of purchase. Items must be unused and in original packaging. To start a return, contact our support team for authorization.'
        }

        if (lowerMessage.includes('contact') || lowerMessage.includes('support')) {
            return 'You can reach our support team through multiple channels: Live chat (available 24/7), email at support@example.com, or phone at 1-800-SUPPORT during business hours (9 AM - 6 PM EST).'
        }

        if (lowerMessage.includes('hello') || lowerMessage.includes('hi')) {
            return 'Hello! I\'m here to help you with any questions about your account, orders, or our services. What can I assist you with today?'
        }

        if (lowerMessage.includes('thank')) {
            return 'You\'re welcome! I\'m glad I could help. Is there anything else I can assist you with today?'
        }

        return 'I understand your question. Let me connect you with a human agent who can better assist you. Alternatively, you can check our FAQ section below for quick answers to common questions. Is there anything specific I can help you with?'
    }

    const handleKeyPress = (e: React.KeyboardEvent) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault()
            handleSendMessage()
        }
    }

    return (
        <div className="h-full flex rounded-xl overflow-hidden">
            {/* Chat Section */}
            <div className="flex-1 flex flex-col bg-backgroundColor rounded-xl">
                {/* Header */}
                <div className="bg-shadedbackground border-b border-gray-200 p-4">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-3">
                            <div className="h-8 w-8 bg-blue-500 rounded-full flex items-center justify-center">
                                <Bot className="h-4 w-4 text-white" />
                            </div>
                            <div>
                                <h2 className="text-lg font-semibold text-gray-900">Customer Support</h2>
                                <p className="text-sm text-gray-500">We're here to help 24/7</p>
                            </div>
                        </div>
                        <div className="flex items-center space-x-2">
                            <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
                                <Phone className="h-5 w-5 text-gray-600" />
                            </button>
                            <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
                                <Mail className="h-5 w-5 text-gray-600" />
                            </button>
                        </div>
                    </div>
                </div>

                {/* Messages Area */}
                <div className="flex-1 overflow-y-auto bg-gray-50 p-4 space-y-4">
                    {messages.map((message) => (
                        <div
                            key={message.id}
                            className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                        >
                            <div className={`max-w-xs lg:max-w-md xl:max-w-lg ${message.sender === 'user'
                                ? 'bg-blue-600 text-white'
                                : 'bg-white text-gray-900 border border-gray-200'
                                } rounded-lg p-3 shadow-sm`}>
                                <div className="flex items-start space-x-2">
                                    {message.sender === 'bot' && (
                                        <div className="h-6 w-6 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
                                            <Bot className="h-3 w-3 text-blue-600" />
                                        </div>
                                    )}
                                    <div className="flex-1">
                                        <p className="text-sm">{message.text}</p>
                                        <div className="flex items-center justify-between mt-1">
                                            <span className="text-xs opacity-70">{message.timestamp}</span>
                                            {message.sender === 'user' && message.status && (
                                                <div className="flex items-center space-x-1">
                                                    {message.status === 'sending' && <Clock className="h-3 w-3 text-gray-400" />}
                                                    {message.status === 'sent' && <Check className="h-3 w-3 text-green-400" />}
                                                    {message.status === 'error' && <span className="text-red-400 text-xs">✗</span>}
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}

                    {isTyping && (
                        <div className="flex justify-start">
                            <div className="bg-white text-gray-900 border border-gray-200 rounded-lg p-3 shadow-sm">
                                <div className="flex items-center space-x-2">
                                    <div className="h-6 w-6 bg-blue-100 rounded-full flex items-center justify-center">
                                        <Bot className="h-3 w-3 text-blue-600" />
                                    </div>
                                    <div className="flex space-x-1">
                                        <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                                        <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                                        <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}

                    <div ref={messagesEndRef} />
                </div>

                {/* Input Area */}
                <div className="bg-shadedbackground border-t border-gray-200 p-4">
                    <div className="flex items-end space-x-2">
                        <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
                            <Paperclip className="h-5 w-5 text-gray-600" />
                        </button>
                        <div className="flex-1 relative">
                            <textarea
                                value={inputMessage}
                                onChange={(e) => setInputMessage(e.target.value)}
                                onKeyPress={handleKeyPress}
                                placeholder="Type your message..."
                                rows={1}
                                className="w-full px-4 py-2 border border-gray-300 rounded-lg resize-none focus:outline-none focus:ring-2 focus:ring-blue-500"
                                style={{ minHeight: '40px', maxHeight: '120px' }}
                            />
                        </div>
                        <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
                            <Smile className="h-5 w-5 text-gray-600" />
                        </button>
                        <button
                            onClick={handleSendMessage}
                            disabled={!inputMessage.trim()}
                            className="p-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            <Send className="h-5 w-5" />
                        </button>
                    </div>
                </div>
            </div>

            {/* FAQ Section */}
            <div className="w-80 bg-shadedbackground border-l border-white overflow-y-auto">
                <div className="p-4 border-b border-white">
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">Frequently Asked Questions</h3>

                    {/* Search */}
                    <div className="relative mb-4">
                        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                        <input
                            type="text"
                            placeholder="Search FAQs..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                    </div>

                    {/* Category Filter */}
                    <select
                        value={selectedCategory}
                        onChange={(e) => setSelectedCategory(e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 mb-4"
                    >
                        {categories.map(category => (
                            <option key={category} value={category}>
                                {category === 'all' ? 'All Categories' : category}
                            </option>
                        ))}
                    </select>
                </div>

                {/* FAQ List */}
                <div className="p-4 space-y-3">
                    {filteredFAQs.map((faq) => (
                        <div key={faq.id} className="border border-white rounded-lg p-3 hover:bg-gray-50 transition-colors">
                            <div className="flex items-start justify-between mb-2">
                                <h4 className="text-sm font-medium text-gray-900 flex-1">{faq.question}</h4>
                                <span className="text-xs text-gray-500 ml-2">{faq.helpful} helpful</span>
                            </div>
                            <p className="text-xs text-gray-600">{faq.answer}</p>
                            <div className="flex items-center justify-between mt-2">
                                <span className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded">{faq.category}</span>
                                <button className="text-xs text-blue-600 hover:text-blue-800 font-medium">
                                    View More
                                </button>
                            </div>
                        </div>
                    ))}

                    {filteredFAQs.length === 0 && (
                        <div className="text-center py-8">
                            <HelpCircle className="h-12 w-12 text-gray-400 mx-auto mb-3" />
                            <p className="text-gray-600">No FAQs found matching your search.</p>
                        </div>
                    )}
                </div>

                {/* Contact Options */}
                <div className="p-4 border-t border-white text-gray-600">
                    <h4 className="text-sm font-semibold text-gray-900 mb-3">Still need help?</h4>
                    <div className="space-y-2">
                        <button className="w-full flex items-center space-x-3 px-3 py-2 text-left text-sm hover:bg-gray-50 rounded-lg transition-colors">
                            <Mail className="h-4 w-4 text-gray-600" />
                            <span>Email Support</span>
                        </button>
                        <button className="w-full flex items-center space-x-3 px-3 py-2 text-left text-sm hover:bg-gray-50 rounded-lg transition-colors">
                            <Phone className="h-4 w-4 text-gray-600" />
                            <span>Call 1-800-SUPPORT</span>
                        </button>
                        <button className="w-full flex items-center space-x-3 px-3 py-2 text-left text-sm hover:bg-gray-50 rounded-lg transition-colors">
                            <FileText className="h-4 w-4 text-gray-600" />
                            <span>View Documentation</span>
                        </button>
                    </div>
                </div>
            </div>
        </div>
    )
}
