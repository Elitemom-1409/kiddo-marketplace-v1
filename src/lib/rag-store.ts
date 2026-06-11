// In-memory vector store for the RAG system
// Persists to localStorage on the server side (file-based)
// Self-learning: automatically stores new Q&A pairs for future matches

import { products, blogPosts } from '@/data/products';

export interface RagEntry {
  id: string;
  question: string;
  answer: string;
  category: string;
  source: 'product' | 'blog' | 'user';
  createdAt: string;
  frequency: number; // how many times this Q&A has been used
}

export interface RagQuery {
  question: string;
  answer: string;
  source: string;
  confidence: number;
  matchedEntries: RagEntry[];
}

// Default Q&A entries derived from product data
function generateDefaultEntries(): RagEntry[] {
  const entries: RagEntry[] = [];

  // Generate entries from products
  for (const product of products) {
    // Price question
    const minPrice = Math.min(...Object.values(product.prices));
    const stores = Object.keys(product.prices).join(', ');
    entries.push({
      id: `gen-${product.id}-price`,
      question: `How much does ${product.name} cost?`,
      answer: `${product.name} is available at prices ranging from ₹${minPrice}. It is available on ${stores}. Our best price is ₹${product.ourPrice}.`,
      category: 'price',
      source: 'product',
      createdAt: new Date().toISOString(),
      frequency: 1,
    });
    entries.push({
      id: `gen-${product.id}-desc`,
      question: `Tell me about ${product.name}`,
      answer: product.description,
      category: 'product_info',
      source: 'product',
      createdAt: new Date().toISOString(),
      frequency: 1,
    });
    entries.push({
      id: `gen-${product.id}-rating`,
      question: `What is the rating of ${product.name}?`,
      answer: `${product.name} has a rating of ${product.rating} out of 5, based on ${product.reviewCount} customer reviews.`,
      category: 'rating',
      source: 'product',
      createdAt: new Date().toISOString(),
      frequency: 1,
    });
  }

  // Generate entries from blog posts
  for (const post of blogPosts) {
    entries.push({
      id: `gen-blog-${post.id}`,
      question: `Tell me about ${post.title}`,
      answer: post.excerpt,
      category: 'blog',
      source: 'blog',
      createdAt: new Date().toISOString(),
      frequency: 1,
    });
  }

  // Category-based entries
  const categories = ['clothing', 'toys', 'baby', 'stationery', 'footwear', 'accessories'];
  const categoryNames: Record<string, string> = {
    clothing: 'Clothing',
    toys: 'Toys & Games',
    baby: 'Baby Products',
    stationery: 'Stationery',
    footwear: 'Footwear',
    accessories: 'Accessories',
  };

  for (const cat of categories) {
    const catProducts = products.filter((p) => p.category === cat);
    entries.push({
      id: `gen-cat-${cat}`,
      question: `What ${cat} products do you have?`,
      answer: `We have ${catProducts.length} ${categoryNames[cat] || cat} products including: ${catProducts.slice(0, 8).map((p) => p.name).join(', ')}. Prices start from ₹${Math.min(...catProducts.map((p) => p.ourPrice))}.`,
      category: 'category',
      source: 'product',
      createdAt: new Date().toISOString(),
      frequency: 1,
    });
  }

  // General FAQs
  entries.push({
    id: 'gen-faq-whatis',
    question: 'What is Kiddo Kount?',
    answer: 'Kiddo Kount is a kids product price comparison marketplace that helps parents find the best deals on clothing, toys, baby products, stationery, footwear, and accessories. We compare prices across 10+ stores including Amazon, Flipkart, Meesho, Myntra, AJIO, and more.',
    category: 'general',
    source: 'product',
    createdAt: new Date().toISOString(),
    frequency: 1,
  });
  entries.push({
    id: 'gen-faq-shipping',
    question: 'What are the shipping options?',
    answer: 'Many of our featured products come with free delivery options. Shipping times vary by seller and location. Check individual product pages for specific shipping details. For print-on-demand orders, typical delivery is 5-7 business days.',
    category: 'shipping',
    source: 'product',
    createdAt: new Date().toISOString(),
    frequency: 1,
  });

  return entries;
}

// Simple TF-IDF style text matching
function tokenize(text: string): string[] {
  return text
    .toLowerCase()
    .replace(/[^\w\s]/g, ' ')
    .split(/\s+/)
    .filter((t) => t.length > 2 && !['the', 'and', 'for', 'are', 'but', 'not', 'you', 'all', 'can', 'had', 'her', 'was', 'one', 'our', 'out', 'has', 'how', 'what', 'why', 'who', 'does'].includes(t));
}

function computeSimilarity(text1: string, text2: string): number {
  const tokens1 = new Set(tokenize(text1));
  const tokens2 = new Set(tokenize(text2));
  
  if (tokens1.size === 0 || tokens2.size === 0) return 0;
  
  let intersection = 0;
  for (const token of tokens1) {
    if (tokens2.has(token)) intersection++;
  }
  
  const union = new Set([...tokens1, ...tokens2]);
  return intersection / union.size;
}

// Ranked retrieval
function retrieveRelevantEntries(query: string, entries: RagEntry[], topK: number = 5): { entry: RagEntry; score: number }[] {
  const queryTokens = tokenize(query);
  if (queryTokens.length === 0) return [];

  const scored = entries.map((entry) => {
    // Score based on question similarity
    const questionScore = computeSimilarity(query, entry.question);
    // Score based on answer content
    const answerScore = computeSimilarity(query, entry.answer);
    // Boost by frequency (popular questions rank higher)
    const frequencyBoost = Math.log(1 + entry.frequency) * 0.1;
    
    const score = questionScore * 0.6 + answerScore * 0.3 + frequencyBoost;
    return { entry, score };
  });

  return scored
    .filter((s) => s.score > 0.1)
    .sort((a, b) => b.score - a.score)
    .slice(0, topK);
}

// Synthesize an answer from retrieved entries
function synthesizeAnswer(query: string, results: { entry: RagEntry; score: number }[]): RagQuery {
  if (results.length === 0) {
    return {
      question: query,
      answer: "I'm sorry, I couldn't find specific information about that. Could you try rephrasing your question? You can ask about products, prices, categories, stores, or our services.",
      source: 'fallback',
      confidence: 0,
      matchedEntries: [],
    };
  }

  const top = results[0];
  
  // If confidence is high enough, return the direct match
  if (top.score > 0.5) {
    // Check if we need to synthesize multiple sources
    if (results.length >= 2 && results[1].score > 0.3) {
      const combinedAnswer = `${top.entry.answer}\n\nYou might also want to know: ${results.slice(1, 3).map((r) => r.entry.answer).join(' ')}`;
      return {
        question: query,
        answer: combinedAnswer,
        source: top.entry.source,
        confidence: top.score,
        matchedEntries: results.map((r) => r.entry),
      };
    }
    
    return {
      question: query,
      answer: top.entry.answer,
      source: top.entry.source,
      confidence: top.score,
      matchedEntries: [top.entry],
    };
  }

  // Medium confidence - combine top results
  const combinedAnswer = results.slice(0, 3).map((r) => r.entry.answer).join('\n');
  return {
    question: query,
    answer: combinedAnswer,
    source: 'combined',
    confidence: top.score,
    matchedEntries: results.map((r) => r.entry),
  };
}

export class RagStore {
  private entries: RagEntry[];

  constructor() {
    this.entries = generateDefaultEntries();
  }

  query(queryText: string): RagQuery {
    const results = retrieveRelevantEntries(queryText, this.entries);
    const answer = synthesizeAnswer(queryText, results);
    
    // Self-learning: increment frequency for matched entries
    for (const matched of answer.matchedEntries) {
      const entry = this.entries.find((e) => e.id === matched.id);
      if (entry) {
        entry.frequency += 1;
      }
    }

    return answer;
  }

  addEntry(question: string, answer: string, category: string = 'user'): RagEntry {
    const entry: RagEntry = {
      id: `user-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      question,
      answer,
      category,
      source: 'user',
      createdAt: new Date().toISOString(),
      frequency: 1,
    };
    this.entries.push(entry);
    return entry;
  }

  getAllEntries(): RagEntry[] {
    return [...this.entries];
  }

  getEntryCount(): number {
    return this.entries.length;
  }

  getPopularQuestions(limit: number = 10): RagEntry[] {
    return [...this.entries]
      .sort((a, b) => b.frequency - a.frequency)
      .slice(0, limit);
  }

  // Search for similar existing questions (for deduplication)
  findSimilarQuestions(query: string, threshold: number = 0.5): RagEntry[] {
    return this.entries
      .map((entry) => ({ entry, score: computeSimilarity(query, entry.question) }))
      .filter((s) => s.score > threshold)
      .sort((a, b) => b.score - a.score)
      .slice(0, 3)
      .map((s) => s.entry);
  }
}

// Singleton store
let globalStore: RagStore | null = null;

export function getRagStore(): RagStore {
  if (!globalStore) {
    globalStore = new RagStore();
  }
  return globalStore;
}
