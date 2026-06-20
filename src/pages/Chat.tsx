/**
 * Chat Page
 * AI Chatbot interface
 */

import { useState } from 'react'
import { Send, Plus } from 'lucide-react'

export default function Chat() {
  const [messages, setMessages] = useState<{ id: string; text: string; sender: 'user' | 'bot' }[]>([
    { id: '1', text: 'Hello! How can I help you with school information?', sender: 'bot' },
  ])
  const [input, setInput] = useState('')

  const handleSend = () => {
    if (!input.trim()) return

    setMessages((prev) => [...prev, { id: String(prev.length + 1), text: input, sender: 'user' }])

    setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        {
          id: String(prev.length + 1),
          text: 'I can help you with information about school events, exams, fees, assignments, and more. What would you like to know?',
          sender: 'bot',
        },
      ])
    }, 500)

    setInput('')
  }

  return (
    <div className="h-screen flex flex-col bg-background">
      {/* Header */}
      <div className="border-b border-border p-4">
        <div className="container-max flex items-center justify-between">
          <div>
            <h1 className="heading-3">Petra AI Assistant</h1>
            <p className="text-muted text-sm">Ask anything about school</p>
          </div>
          <button className="btn-ghost rounded-full p-2">
            <Plus size={20} />
          </button>
        </div>
      </div>

      {/* Chat Area */}
      <div className="flex-1 overflow-y-auto p-4">
        <div className="container-max space-y-4">
          {messages.map((msg) => (
            <div key={msg.id} className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
              <div
                className={`max-w-md rounded-lg p-4 ${
                  msg.sender === 'user' ? 'bg-primary text-white' : 'bg-accent text-foreground'
                }`}
              >
                {msg.text}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Input Area */}
      <div className="border-t border-border p-4 bg-accent">
        <div className="container-max">
          <div className="flex gap-2">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSend()}
              placeholder="Ask me anything..."
              className="flex-1 px-4 py-3 rounded-lg border border-border input-focus"
            />
            <button onClick={handleSend} className="btn-primary rounded-lg p-3">
              <Send size={20} />
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
