'use client';

import { useState, useEffect, useMemo } from 'react';
import { BarChart3, MessageSquare, TrendingUp, Package, Eye, MousePointerClick, Sparkles } from 'lucide-react';
import { getRagStore } from '@/lib/rag-store';
import { products } from '@/data/products';
import { adBanners } from '@/data/ads';

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState<'overview' | 'ads' | 'rag'>('overview');
  const [adLocalStats, setAdLocalStats] = useState<Record<string, Record<string, number>>>({});
  const ragStore = useMemo(() => getRagStore(), []);

  useEffect(() => {
    // Read ad stats from localStorage
    try {
      const stats: Record<string, Record<string, number>> = {};
      for (const ad of adBanners) {
        const impressions = parseInt(localStorage.getItem(`kiddo_ad_impression_${ad.id}`) || '0', 10);
        const clicks = parseInt(localStorage.getItem(`kiddo_ad_click_${ad.id}`) || '0', 10);
        stats[ad.id] = { impressions, clicks };
      }
      setAdLocalStats(stats);
    } catch {}
  }, []);

  const totalImpressions = Object.values(adLocalStats).reduce((sum, s) => sum + (s.impressions || 0), 0);
  const totalClicks = Object.values(adLocalStats).reduce((sum, s) => sum + (s.clicks || 0), 0);
  const totalEntries = ragStore.getEntryCount();
  const popularQuestions = ragStore.getPopularQuestions(5);

  const tabs = [
    { id: 'overview', label: 'Overview', icon: BarChart3 },
    { id: 'ads', label: 'Advertisements', icon: Eye },
    { id: 'rag', label: 'RAG System', icon: MessageSquare },
  ] as const;

  return (
    <div className="min-h-[calc(100vh-4rem)] bg-gradient-to-br from-gray-50 to-gray-100">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="font-display text-3xl font-bold text-gray-900">Admin Dashboard</h1>
          <p className="mt-2 text-gray-600">Monitor your store, ads, and AI Q&A system</p>
        </div>

        {/* Tab Navigation */}
        <div className="mb-6 flex gap-2 border-b border-gray-200">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 border-b-2 px-4 py-3 text-sm font-medium transition-colors ${
                  activeTab === tab.id
                    ? 'border-kiddo-pink text-kiddo-pink'
                    : 'border-transparent text-gray-500 hover:border-gray-300 hover:text-gray-700'
                }`}
              >
                <Icon className="h-4 w-4" />
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Overview Tab */}
        {activeTab === 'overview' && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              <StatCard icon={Package} label="Products" value={products.length.toString()} color="blue" />
              <StatCard icon={BarChart3} label="Stores Tracked" value="10+" color="green" />
              <StatCard icon={MessageSquare} label="RAG Entries" value={totalEntries.toLocaleString()} color="purple" />
              <StatCard icon={Eye} label="Ad Impressions" value={totalImpressions.toString()} color="amber" />
            </div>

            <div className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-gray-200">
              <h2 className="font-display text-lg font-semibold text-gray-900 mb-4">
                <TrendingUp className="mr-2 inline h-5 w-5 text-kiddo-pink" />
                Popular Q&A Questions
              </h2>
              <div className="space-y-3">
                {popularQuestions.length === 0 ? (
                  <p className="text-sm text-gray-400">No questions asked yet.</p>
                ) : (
                  popularQuestions.map((q, i) => (
                    <div key={q.id} className="flex items-center justify-between rounded-lg bg-gray-50 p-3">
                      <div className="flex items-center gap-3">
                        <span className="flex h-6 w-6 items-center justify-center rounded-full bg-kiddo-purple/10 text-xs font-bold text-kiddo-purple">
                          {i + 1}
                        </span>
                        <span className="text-sm text-gray-700">{q.question}</span>
                      </div>
                      <span className="flex items-center gap-1 text-xs font-medium text-kiddo-purple">
                        <Sparkles className="h-3 w-3" />
                        {q.frequency} uses
                      </span>
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>
        )}

        {/* Ads Tab */}
        {activeTab === 'ads' && (
          <div className="space-y-4">
            <h2 className="font-display text-lg font-semibold text-gray-900">Advertisement Performance</h2>
            <p className="text-sm text-gray-500">
              Ad tracking data is stored locally in your browser. Data is per-device and resets when cache is cleared.
            </p>
            <div className="overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-gray-200">
              <table className="w-full text-left text-sm">
                <thead className="border-b border-gray-200 bg-gray-50">
                  <tr>
                    <th className="px-4 py-3 font-medium text-gray-700">Ad</th>
                    <th className="px-4 py-3 font-medium text-gray-700">Position</th>
                    <th className="px-4 py-3 font-medium text-gray-700">
                      <Eye className="mr-1 inline h-3 w-3" /> Impressions
                    </th>
                    <th className="px-4 py-3 font-medium text-gray-700">
                      <MousePointerClick className="mr-1 inline h-3 w-3" /> Clicks
                    </th>
                    <th className="px-4 py-3 font-medium text-gray-700">CTR</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {adBanners.filter((a) => a.active).map((ad) => {
                    const stats = adLocalStats[ad.id] || { impressions: 0, clicks: 0 };
                    const ctr = stats.impressions > 0 ? ((stats.clicks / stats.impressions) * 100).toFixed(1) : '0.0';
                    return (
                      <tr key={ad.id} className="hover:bg-gray-50">
                        <td className="px-4 py-3 font-medium text-gray-900">{ad.title}</td>
                        <td className="px-4 py-3 text-gray-600 capitalize">{ad.position}</td>
                        <td className="px-4 py-3 text-gray-700">{stats.impressions}</td>
                        <td className="px-4 py-3 text-gray-700">{stats.clicks}</td>
                        <td className="px-4 py-3 text-gray-700">{ctr}%</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* RAG Tab */}
        {activeTab === 'rag' && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              <StatCard
                icon={MessageSquare}
                label="Total Q&A Entries"
                value={totalEntries.toLocaleString()}
                color="purple"
              />
              <StatCard
                icon={Package}
                label="Product Sources"
                value={products.length.toString()}
                color="blue"
              />
              <StatCard
                icon={TrendingUp}
                label="Unique Questions"
                value={popularQuestions.length.toString()}
                color="green"
              />
            </div>

            <div className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-gray-200">
              <h2 className="font-display text-lg font-semibold text-gray-900 mb-2">Self-Learning RAG System</h2>
              <p className="mb-4 text-sm text-gray-500">
                The RAG system starts with {totalEntries} pre-built Q&A entries. Every time a question is answered, the matched entry&apos;s frequency counter increases, making it rank higher in future searches. The system runs entirely in the browser — no server needed.
              </p>
              <div className="rounded-lg bg-gradient-to-r from-purple-50 to-blue-50 p-4">
                <h3 className="text-sm font-semibold text-gray-800 mb-2">How it works:</h3>
                <ol className="ml-4 list-decimal space-y-1 text-sm text-gray-600">
                  <li>Your question is tokenized and compared against all {totalEntries} entries</li>
                  <li>Top matches are scored by Jaccard similarity + frequency boost</li>
                  <li>High-confidence matches get a direct answer</li>
                  <li>Medium-confidence answers are synthesized from multiple sources</li>
                  <li>Each answer increments the frequency counter — the system learns</li>
                </ol>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function StatCard({ icon: Icon, label, value, color }: { icon: any; label: string; value: string; color: string }) {
  const colorClasses: Record<string, string> = {
    blue: 'from-blue-500 to-blue-600',
    green: 'from-emerald-500 to-teal-500',
    purple: 'from-purple-500 to-pink-500',
    amber: 'from-amber-400 to-orange-500',
  };

  const bgColors: Record<string, string> = {
    blue: 'bg-blue-50',
    green: 'bg-emerald-50',
    purple: 'bg-purple-50',
    amber: 'bg-amber-50',
  };

  return (
    <div className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-gray-200 transition-all hover:shadow-md">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-medium text-gray-500">{label}</p>
          <p className="mt-1 font-display text-3xl font-bold text-gray-900">{value}</p>
        </div>
        <div className={`rounded-xl ${bgColors[color] || 'bg-gray-50'} p-3`}>
          <Icon className={`h-6 w-6 text-${color === 'blue' ? 'blue' : color}-600`} />
        </div>
      </div>
    </div>
  );
}
