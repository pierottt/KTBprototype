"use client";

import { useState, useRef, useEffect } from "react";
import { Send, Phone, Video, MoreVertical, Paperclip, Smile, User } from "lucide-react";

export default function ChatPage() {
  const [messages, setMessages] = useState([
    {
      id: 1,
      sender: "staff",
      name: "Sarah Chen",
      text: "Hello! Welcome to KTB Support. How can I assist you today?",
      time: "10:30 AM",
      avatar: "SC"
    },
    {
      id: 2,
      sender: "user",
      text: "Hi! I have a question about my recent transaction.",
      time: "10:31 AM"
    },
    {
      id: 3,
      sender: "staff",
      name: "Sarah Chen",
      text: "Of course! I'd be happy to help you with that. Could you please provide me with your transaction ID or reference number?",
      time: "10:31 AM",
      avatar: "SC"
    },
    {
      id: 4,
      sender: "user",
      text: "Sure, it's TXN-2024-45892",
      time: "10:32 AM"
    },
    {
      id: 5,
      sender: "staff",
      name: "Sarah Chen",
      text: "Thank you! Let me look that up for you. This will just take a moment.",
      time: "10:32 AM",
      avatar: "SC"
    }
  ]);
  
  const [inputValue, setInputValue] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = () => {
    if (inputValue.trim()) {
      const newMessage = {
        id: messages.length + 1,
        sender: "user",
        text: inputValue,
        time: new Date().toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' })
      };
      
      setMessages([...messages, newMessage]);
      setInputValue("");
      
      // Simulate staff typing
      setIsTyping(true);
      setTimeout(() => {
        setIsTyping(false);
        const staffReply = {
          id: messages.length + 2,
          sender: "staff",
          name: "Sarah Chen",
          text: "Thanks for your message! I'm looking into this for you right now.",
          time: new Date().toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' }),
          avatar: "SC"
        };
        setMessages(prev => [...prev, staffReply]);
      }, 2000);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="h-screen flex flex-col bg-gradient-to-br from-slate-50 to-slate-100">
      {/* Header */}
      <div className="bg-white border-b border-slate-200 shadow-sm">
        <div className="max-w-5xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="relative">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center text-white font-semibold shadow-md">
                  SC
                </div>
                <div className="absolute bottom-0 right-0 w-3.5 h-3.5 bg-green-500 rounded-full border-2 border-white"></div>
              </div>
              <div>
                <h1 className="text-lg font-semibold text-slate-900">KTB Support Team</h1>
                <p className="text-sm text-green-600 font-medium">● Online</p>
              </div>
            </div>
            
            <div className="flex items-center gap-2">
              <button className="p-2.5 hover:bg-slate-100 rounded-full transition-colors">
                <Phone className="w-5 h-5 text-slate-600" />
              </button>
              <button className="p-2.5 hover:bg-slate-100 rounded-full transition-colors">
                <Video className="w-5 h-5 text-slate-600" />
              </button>
              <button className="p-2.5 hover:bg-slate-100 rounded-full transition-colors">
                <MoreVertical className="w-5 h-5 text-slate-600" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Messages Area */}
      <div className="flex-1 overflow-y-auto">
        <div className="max-w-5xl mx-auto px-6 py-6 space-y-4">
          {/* Welcome Banner */}
          <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-2xl p-6 border border-blue-100 shadow-sm">
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-full bg-blue-500 flex items-center justify-center flex-shrink-0">
                <User className="w-5 h-5 text-white" />
              </div>
              <div>
                <h3 className="font-semibold text-slate-900 mb-1">Welcome to KTB Support Chat</h3>
                <p className="text-sm text-slate-600">Get help and advice from our expert staff in real time. We're here to assist you Monday - Friday, 9 AM - 6 PM.</p>
              </div>
            </div>
          </div>

          {/* Messages */}
          {messages.map((message) => (
            <div
              key={message.id}
              className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'} animate-in fade-in slide-in-from-bottom-4 duration-300`}
            >
              <div className={`flex gap-3 max-w-2xl ${message.sender === 'user' ? 'flex-row-reverse' : 'flex-row'}`}>
                {message.sender === 'staff' && (
                  <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center text-white text-xs font-semibold flex-shrink-0 shadow-sm">
                    {message.avatar}
                  </div>
                )}
                
                <div className={`flex flex-col ${message.sender === 'user' ? 'items-end' : 'items-start'}`}>
                  {message.sender === 'staff' && (
                    <span className="text-xs font-medium text-slate-600 mb-1 px-1">{message.name}</span>
                  )}
                  <div
                    className={`px-4 py-3 rounded-2xl shadow-sm ${
                      message.sender === 'user'
                        ? 'bg-gradient-to-br from-blue-600 to-blue-700 text-white rounded-br-md'
                        : 'bg-white text-slate-800 border border-slate-200 rounded-bl-md'
                    }`}
                  >
                    <p className="text-sm leading-relaxed">{message.text}</p>
                  </div>
                  <span className="text-xs text-slate-500 mt-1 px-1">{message.time}</span>
                </div>
              </div>
            </div>
          ))}

          {/* Typing Indicator */}
          {isTyping && (
            <div className="flex justify-start animate-in fade-in slide-in-from-bottom-2 duration-200">
              <div className="flex gap-3 max-w-2xl">
                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center text-white text-xs font-semibold flex-shrink-0 shadow-sm">
                  SC
                </div>
                <div className="bg-white border border-slate-200 px-5 py-3 rounded-2xl rounded-bl-md shadow-sm">
                  <div className="flex gap-1">
                    <div className="w-2 h-2 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
                    <div className="w-2 h-2 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
                    <div className="w-2 h-2 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
                  </div>
                </div>
              </div>
            </div>
          )}
          
          <div ref={messagesEndRef} />
        </div>
      </div>

      {/* Input Area */}
      <div className="bg-white border-t border-slate-200 shadow-lg">
        <div className="max-w-5xl mx-auto px-6 py-4">
          <div className="flex items-end gap-3">
            <button className="p-2.5 hover:bg-slate-100 rounded-full transition-colors flex-shrink-0 mb-1">
              <Paperclip className="w-5 h-5 text-slate-600" />
            </button>
            
            <div className="flex-1 bg-slate-50 rounded-2xl border border-slate-200 focus-within:border-blue-500 focus-within:ring-2 focus-within:ring-blue-100 transition-all">
              <textarea
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Type your message..."
                rows="1"
                className="w-full px-4 py-3 bg-transparent resize-none focus:outline-none text-sm text-slate-900 placeholder-slate-400"
                style={{ minHeight: '44px', maxHeight: '120px' }}
              />
            </div>

            <button className="p-2.5 hover:bg-slate-100 rounded-full transition-colors flex-shrink-0 mb-1">
              <Smile className="w-5 h-5 text-slate-600" />
            </button>
            
            <button
              onClick={handleSend}
              disabled={!inputValue.trim()}
              className="px-5 py-3 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-xl hover:from-blue-700 hover:to-blue-800 disabled:opacity-50 disabled:cursor-not-allowed transition-all shadow-md hover:shadow-lg disabled:hover:shadow-md flex items-center gap-2 font-medium mb-1"
            >
              <Send className="w-4 h-4" />
            </button>
          </div>
          
          <p className="text-xs text-slate-500 mt-3 text-center">
            Press Enter to send • Shift + Enter for new line
          </p>
        </div>
      </div>
    </div>
  );
}