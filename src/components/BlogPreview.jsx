import React from 'react';
import { BLOG_POSTS } from '../data/mockData';
import { Clock, ArrowRight, BookOpen } from 'lucide-react';

export default function BlogPreview({ onSelectPost }) {
  return (
    <section id="blog" className="py-20 lg:py-28 bg-white border-b border-[#ECECEC]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-[#C8A96A] block mb-2">
              WEDDING INSIGHTS & GUIDES
            </span>
            <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-[#1B1B1B]">
              Latest Articles from Our Editors
            </h2>
          </div>
          <p className="mt-4 md:mt-0 text-sm text-[#666666] font-light max-w-md">
            Tips on digital invite etiquette, luxury palace venue logistics, and modern guest experience design.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {BLOG_POSTS.map((post) => (
            <div
              key={post.id}
              onClick={() => onSelectPost && onSelectPost(post)}
              className="bg-[#FAF8F5] rounded-3xl overflow-hidden border border-[#ECECEC] hover:border-[#C8A96A] transition-all duration-500 group hover:-translate-y-2 hover:shadow-luxury cursor-pointer flex flex-col justify-between"
            >
              <div>
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-gray-100">
                  <img
                    src={post.image}
                    alt={post.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute top-4 left-4 px-3 py-1 bg-white/90 backdrop-blur-md text-[#1B1B1B] text-[10px] font-bold uppercase tracking-widest rounded-full shadow-sm">
                    {post.tag}
                  </div>
                </div>

                <div className="p-6">
                  <div className="flex items-center gap-3 text-xs text-[#666666] mb-2 font-medium">
                    <span>{post.date}</span>
                    <span>•</span>
                    <span className="flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5 text-[#C8A96A]" />
                      {post.readTime}
                    </span>
                  </div>

                  <h3 className="font-heading text-xl font-bold text-[#1B1B1B] mb-2 group-hover:text-[#C8A96A] transition-colors leading-snug">
                    {post.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#666666] font-light leading-relaxed">
                    {post.excerpt}
                  </p>
                </div>
              </div>

              <div className="p-6 pt-0 flex items-center justify-between text-xs font-bold text-[#1B1B1B] group-hover:text-[#C8A96A]">
                <span>Read Full Article</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
