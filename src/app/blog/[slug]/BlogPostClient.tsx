'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Calendar, Clock, User, Share2, Twitter, Facebook, Linkedin, Link as LinkIcon, ArrowLeft } from 'lucide-react';
import { blogPosts } from '@/data/products';

interface BlogPostClientProps {
  params: Promise<{ slug: string }>;
}

export default function BlogPostClient({ params }: BlogPostClientProps) {
  const resolvedParams = React.use(params);
  const post = blogPosts.find((p) => p.slug === resolvedParams.slug);

  if (!post) {
    notFound();
  }

  const relatedPosts = blogPosts
    .filter((p) => p.id !== post.id && p.category === post.category)
    .slice(0, 3);

  // Simple markdown-to-HTML conversion for headings, bold, italic, lists
  const renderContent = (content: string) => {
    const lines = content.split('\n');
    const htmlLines: string[] = [];

    for (const line of lines) {
      if (line.startsWith('### ')) {
        htmlLines.push(`<h3 class="text-xl font-bold text-gray-800 mt-8 mb-3">${line.slice(4)}</h3>`);
      } else if (line.startsWith('## ')) {
        htmlLines.push(`<h2 class="text-2xl font-bold text-gray-800 mt-10 mb-4">${line.slice(3)}</h2>`);
      } else if (line.startsWith('# ')) {
        htmlLines.push(`<h1 class="text-3xl font-bold text-gray-800 mt-10 mb-4">${line.slice(2)}</h1>`);
      } else if (line.startsWith('- ')) {
        htmlLines.push(`<li class="text-gray-600 ml-6 list-disc">${line.slice(2)}</li>`);
      } else if (line.startsWith('* ')) {
        htmlLines.push(`<li class="text-gray-600 ml-6 list-disc">${line.slice(2)}</li>`);
      } else if (line === '') {
        htmlLines.push('<br />');
      } else {
        // Process inline formatting: **bold**, *italic*
        let processed = line
          .replace(/\*\*(.*?)\*\*/g, '<strong class="font-semibold text-gray-800">$1</strong>')
          .replace(/\*(.*?)\*/g, '<em>$1</em>');
        htmlLines.push(`<p class="text-gray-600 leading-relaxed mb-4">${processed}</p>`);
      }
    }

    return htmlLines.join('\n');
  };

  return (
    <div className="max-w-5xl mx-auto px-4 py-8">
      {/* Back Link */}
      <Link
        href="/blog"
        className="inline-flex items-center gap-2 text-gray-500 hover:text-pink-600 transition-colors mb-8 group"
      >
        <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
        Back to Blog
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        {/* Main Content */}
        <article className="lg:col-span-2">
          {/* Category & Meta */}
          <div className="flex items-center gap-3 mb-4">
            <span className="px-3 py-1.5 bg-pink-100 text-pink-600 text-xs font-semibold rounded-full">
              {post.category}
            </span>
            <span className="flex items-center gap-1.5 text-sm text-gray-400">
              <Calendar className="w-4 h-4" />
              {new Date(post.date).toLocaleDateString('en-US', {
                month: 'long',
                day: 'numeric',
                year: 'numeric',
              })}
            </span>
            <span className="flex items-center gap-1.5 text-sm text-gray-400">
              <Clock className="w-4 h-4" />
              {post.readTime}
            </span>
          </div>

          {/* Title */}
          <h1 className="text-3xl md:text-4xl font-bold text-gray-800 mb-6 leading-tight">
            {post.title}
          </h1>

          {/* Featured Image */}
          <div className="relative h-64 md:h-80 rounded-2xl overflow-hidden mb-8">
            <Image
              src={post.image}
              alt={post.title}
              fill
              className="object-cover"
              priority
              sizes="(max-width: 1024px) 100vw, 66vw"
            />
          </div>

          {/* Content */}
          <div
            className="prose prose-pink max-w-none"
            dangerouslySetInnerHTML={{ __html: renderContent(post.content) }}
          />

          {/* Author Box */}
          <div className="bg-gradient-to-r from-pink-50 to-purple-50 rounded-2xl p-6 mt-10 flex items-center gap-4">
            <div className="w-16 h-16 rounded-full bg-gradient-to-br from-pink-400 to-purple-400 flex items-center justify-center text-white text-2xl font-bold">
              {post.author.split(' ').map((n) => n[0]).join('')}
            </div>
            <div>
              <p className="font-bold text-gray-800">{post.author}</p>
              <p className="text-sm text-gray-500">Parenting & Product Expert at Kiddo Kount</p>
            </div>
          </div>

          {/* Share Buttons */}
          <div className="mt-8 pt-8 border-t border-gray-100">
            <div className="flex items-center gap-4">
              <span className="flex items-center gap-2 text-gray-600 font-medium">
                <Share2 className="w-4 h-4" />
                Share this article
              </span>
              <div className="flex items-center gap-2">
                <button className="p-2 rounded-full bg-gray-100 text-gray-500 hover:bg-blue-100 hover:text-blue-600 transition-colors">
                  <Twitter className="w-4 h-4" />
                </button>
                <button className="p-2 rounded-full bg-gray-100 text-gray-500 hover:bg-blue-100 hover:text-blue-600 transition-colors">
                  <Facebook className="w-4 h-4" />
                </button>
                <button className="p-2 rounded-full bg-gray-100 text-gray-500 hover:bg-blue-100 hover:text-blue-600 transition-colors">
                  <Linkedin className="w-4 h-4" />
                </button>
                <button className="p-2 rounded-full bg-gray-100 text-gray-500 hover:bg-pink-100 hover:text-pink-600 transition-colors">
                  <LinkIcon className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </article>

        {/* Sidebar */}
        <aside className="lg:col-span-1">
          <div className="sticky top-24">
            {/* Related Posts */}
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
              <h3 className="text-lg font-bold text-gray-800 mb-5">Related Posts</h3>
              <div className="space-y-5">
                {relatedPosts.length > 0 ? (
                  relatedPosts.map((rp) => (
                    <Link
                      key={rp.id}
                      href={`/blog/${rp.slug}`}
                      className="group flex gap-3"
                    >
                      <div className="relative w-20 h-20 rounded-xl overflow-hidden flex-shrink-0">
                        <Image
                          src={rp.image}
                          alt={rp.title}
                          fill
                          className="object-cover"
                          sizes="80px"
                        />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-semibold text-gray-800 line-clamp-2 group-hover:text-pink-600 transition-colors">
                          {rp.title}
                        </p>
                        <p className="text-xs text-gray-400 mt-1">{rp.readTime} read</p>
                      </div>
                    </Link>
                  ))
                ) : (
                  <p className="text-gray-400 text-sm">No related posts found.</p>
                )}
              </div>
            </div>

            {/* Category Tags */}
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 mt-6">
              <h3 className="text-lg font-bold text-gray-800 mb-4">Topics</h3>
              <div className="flex flex-wrap gap-2">
                {post.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1.5 bg-gray-100 text-gray-600 text-xs rounded-full hover:bg-pink-100 hover:text-pink-600 transition-colors cursor-pointer"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
