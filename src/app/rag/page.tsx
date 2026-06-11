import type { Metadata } from 'next';
import { Sparkles } from 'lucide-react';
import RagSection from '@/components/rag/RagSection';
import { FAQPageJsonLd } from '@/components/geo/JsonLd';

export const metadata: Metadata = {
  title: 'AI Product Q&A',
  description: 'Ask our AI assistant anything about kids products, prices, and recommendations. Smart product discovery powered by RAG (Retrieval-Augmented Generation).',
  openGraph: {
    title: 'AI Product Q&A - Kiddo Kount',
    description: 'Get instant answers about kids products, compare prices, and find the perfect items with our AI assistant.',
  },
};

export default function RagPage() {
  return (
    <>
      <FAQPageJsonLd />
      <div className="min-h-[calc(100vh-4rem)]">
        {/* Header */}
        <section className="bg-gradient-to-br from-kiddo-pink/10 via-kiddo-purple/5 to-kiddo-blue/10 px-4 py-12 sm:py-16">
          <div className="mx-auto max-w-4xl text-center">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-white/60 px-4 py-1.5 text-sm font-medium text-kiddo-purple shadow-sm">
              <span className="text-base">🤖</span>
              AI-Powered Assistant
            </div>
            <h1 className="font-display text-4xl font-bold text-gray-900 sm:text-5xl">
              Ask{' '}
              <span className="bg-gradient-to-r from-kiddo-pink to-kiddo-purple bg-clip-text text-transparent">
                Anything
              </span>
            </h1>
            <p className="mx-auto mt-4 max-w-2xl text-lg text-gray-600">
              Our AI assistant uses smart search to answer your questions about products, prices,
              categories, and more. It learns from every question to get better over time.
            </p>
          </div>
        </section>

        {/* Self-learning badge */}
        <div className="mx-auto -mt-4 mb-6 flex max-w-4xl items-center justify-center gap-4 px-4">
          <div className="flex items-center gap-2 rounded-full bg-gradient-to-r from-emerald-50 to-teal-50 px-4 py-2 text-xs font-medium text-emerald-700 shadow-sm ring-1 ring-emerald-200/50">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
            </span>
            Self-Learning System — Gets smarter with every question
          </div>
        </div>

        {/* Chat section */}
        <div className="mx-auto max-w-4xl px-4 pb-16">
          <div className="glass overflow-hidden rounded-2xl shadow-lg">
            <div className="border-b border-white/20 bg-white/40 px-4 py-3">
              <div className="flex items-center gap-2">
                <Sparkles className="h-4 w-4 text-kiddo-purple" />
                <span className="text-sm font-medium text-gray-700">Kiddo Kount AI</span>
              </div>
            </div>
            <RagSection />
          </div>

          {/* Features */}
          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div className="glass rounded-xl p-4 text-center">
              <div className="text-2xl">🔍</div>
              <h3 className="mt-2 text-sm font-semibold text-gray-800">Smart Retrieval</h3>
              <p className="mt-1 text-xs text-gray-500">
                Searches through 1000+ data points across products & blogs
              </p>
            </div>
            <div className="glass rounded-xl p-4 text-center">
              <div className="text-2xl">🧠</div>
              <h3 className="mt-2 text-sm font-semibold text-gray-800">Self-Learning</h3>
              <p className="mt-1 text-xs text-gray-500">
                Each Q&A improves future answers with frequency-based ranking
              </p>
            </div>
            <div className="glass rounded-xl p-4 text-center">
              <div className="text-2xl">📊</div>
              <h3 className="mt-2 text-sm font-semibold text-gray-800">Confidence Scoring</h3>
              <p className="mt-1 text-xs text-gray-500">
                See how confident we are in each answer with similarity scores
              </p>
            </div>
          </div>

          {/* Self-Learning explanation */}
          <div className="mt-8 rounded-xl bg-gradient-to-r from-amber-50 to-orange-50 p-6 ring-1 ring-amber-200/50">
            <h3 className="font-display text-lg font-semibold text-gray-900">
              How the Self-Learning RAG System Works
            </h3>
            <div className="mt-4 space-y-3 text-sm leading-relaxed text-gray-600">
              <div className="flex gap-3">
                <span className="flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full bg-amber-200 text-xs font-bold text-amber-800">1</span>
                <p><strong>Ingestion:</strong> The system starts with 1000+ pre-built Q&A entries derived from every product, blog post, and category on Kiddo Kount.</p>
              </div>
              <div className="flex gap-3">
                <span className="flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full bg-amber-200 text-xs font-bold text-amber-800">2</span>
                <p><strong>Retrieval:</strong> When you ask a question, the system tokenizes it and compares word similarity (Jaccard index) against all stored questions and answers.</p>
              </div>
              <div className="flex gap-3">
                <span className="flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full bg-amber-200 text-xs font-bold text-amber-800">3</span>
                <p><strong>Synthesis:</strong> The top matches are combined into a comprehensive answer. If confidence is high, a direct answer is given. For broader questions, multiple sources are synthesized.</p>
              </div>
              <div className="flex gap-3">
                <span className="flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full bg-amber-200 text-xs font-bold text-amber-800">4</span>
                <p><strong>Self-Improvement:</strong> Every time an answer is served, the matched entries' frequency counter increments. Popular questions naturally rise to the top of future searches — the system literally learns what people ask most.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
