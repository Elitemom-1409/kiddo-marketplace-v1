'use client';

import { useState, useRef, useEffect, useMemo } from 'react';
import { Send, Bot, User, TrendingUp, Loader2 } from 'lucide-react';
import { getRagStore } from '@/lib/rag-store';

interface RagMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  confidence?: number;
  source?: string;
}

export default function RagSection() {
  const [messages, setMessages] = useState<RagMessage[]>([
    {
      id: 'welcome',
      role: 'assistant',
      content: "👋 Hi! I'm Kiddo Kount's AI assistant. I can answer questions about our products, prices, categories, and more! Try asking:\n\n• \"What toys do you have?\"\n• \"Tell me about the Unicorn Rainbow T-Shirt\"\n• \"How much does the Coding Robot cost?\"\n• \"What's the best gift for a 5-year-old?\"",
    },
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [popularQuestions, setPopularQuestions] = useState<string[]>([]);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Initialize RAG store once (client-side singleton)
  const ragStore = useMemo(() => getRagStore(), []);

  useEffect(() => {
    // Load popular questions directly from the RAG store
    const popular = ragStore.getPopularQuestions(6);
    setPopularQuestions(popular.map((q) => q.question));
  }, [ragStore]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const sendMessage = async (question: string) => {
    if (!question.trim() || isLoading) return;

    const userMsg: RagMessage = {
      id: `user-${Date.now()}`,
      role: 'user',
      content: question,
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setIsLoading(true);

    // Simulate a short delay for UX
    await new Promise((r) => setTimeout(r, 400));

    try {
      // Query the RAG store directly (no API call needed!)
      const result = ragStore.query(question.trim());

      const assistantMsg: RagMessage = {
        id: `assistant-${Date.now()}`,
        role: 'assistant',
        content: result.answer || "I'm sorry, I couldn't find an answer to that. Please try rephrasing your question.",
        confidence: result.confidence,
        source: result.source,
      };

      setMessages((prev) => [...prev, assistantMsg]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          id: `assistant-${Date.now()}`,
          role: 'assistant',
          content: 'Sorry, I encountered an error. Please try again.',
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    sendMessage(input);
  };

  return (
    <div className="mx-auto flex max-w-4xl flex-col">
      {/* Chat messages */}
      <div className="flex-1 space-y-4 overflow-y-auto px-4 py-6">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex items-start gap-3 ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}
          >
            <div
              className={`flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-full ${
                msg.role === 'user'
                  ? 'bg-gradient-to-br from-kiddo-pink to-kiddo-purple text-white'
                  : 'bg-gradient-to-br from-kiddo-blue to-kiddo-mint text-white'
              }`}
            >
              {msg.role === 'user' ? <User className="h-5 w-5" /> : <Bot className="h-5 w-5" />}
            </div>
            <div
              className={`max-w-[80%] rounded-2xl px-4 py-3 text-sm leading-relaxed ${
                msg.role === 'user'
                  ? 'bg-gradient-to-r from-kiddo-pink to-kiddo-purple text-white'
                  : 'glass text-gray-800'
              }`}
            >
              <div className="whitespace-pre-wrap">{msg.content}</div>
              {msg.role === 'assistant' && msg.confidence !== undefined && msg.confidence > 0 && (
                <div className="mt-2 flex items-center gap-2 text-xs text-gray-400">
                  <span>Confidence: {Math.round(msg.confidence * 100)}%</span>
                  {msg.source && msg.source !== 'fallback' && (
                    <>
                      <span>&bull;</span>
                      <span>Source: {msg.source}</span>
                    </>
                  )}
                </div>
              )}
            </div>
          </div>
        ))}
        {isLoading && (
          <div className="flex items-start gap-3">
            <div className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-kiddo-blue to-kiddo-mint text-white">
              <Bot className="h-5 w-5" />
            </div>
            <div className="glass flex items-center gap-2 rounded-2xl px-4 py-3">
              <Loader2 className="h-4 w-4 animate-spin text-kiddo-purple" />
              <span className="text-sm text-gray-500">Thinking...</span>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Popular questions */}
      {popularQuestions.length > 0 && messages.length <= 2 && (
        <div className="border-t border-white/20 px-4 py-4">
          <div className="mb-3 flex items-center gap-2 text-xs font-medium text-gray-500 uppercase tracking-wider">
            <TrendingUp className="h-3 w-3" />
            Popular Questions
          </div>
          <div className="flex flex-wrap gap-2">
            {popularQuestions.map((q, i) => (
              <button
                key={i}
                onClick={() => sendMessage(q)}
                className="rounded-full border border-kiddo-pink/20 bg-white/50 px-3 py-1.5 text-xs text-gray-600 transition-all hover:border-kiddo-pink/50 hover:bg-kiddo-pink/5 hover:text-kiddo-pink"
              >
                {q.length > 50 ? q.slice(0, 50) + '...' : q}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Input */}
      <div className="border-t border-white/20 px-4 py-4">
        <form onSubmit={handleSubmit} className="flex gap-3">
          <input
            ref={inputRef}
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask about products, prices, categories..."
            className="flex-1 rounded-xl border border-gray-200 bg-white/80 px-4 py-2.5 text-sm outline-none transition-all placeholder:text-gray-400 focus:border-kiddo-pink focus:ring-2 focus:ring-kiddo-pink/20"
            disabled={isLoading}
          />
          <button
            type="submit"
            disabled={isLoading || !input.trim()}
            className="flex items-center gap-2 rounded-xl bg-gradient-to-r from-kiddo-pink to-kiddo-purple px-5 py-2.5 text-sm font-medium text-white shadow-lg transition-all hover:scale-105 hover:shadow-xl disabled:opacity-50 disabled:hover:scale-100"
          >
            {isLoading ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <>
                <Send className="h-4 w-4" />
                Ask
              </>
            )}
          </button>
        </form>
      </div>
    </div>
  );
}
