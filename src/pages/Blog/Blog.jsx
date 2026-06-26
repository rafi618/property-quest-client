// pages/Blog/Blog.jsx
import React, { useState } from 'react';
import { Link } from 'react-router';
import { 
  Calendar, 
  Clock, 
  ArrowRight, 
  Tag,
  Search
} from 'lucide-react';

const Blog = () => {
  const [activeCategory, setActiveCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  const blogPosts = [
    {
      id: 1,
      category: "Citizenship",
      title: "The 2026 guide to Turkish citizenship by investment",
      excerpt: "Everything an international investor needs to know about qualifying for Turkish citizenship through property investment — from minimum investment to application timeline.",
      date: "May 20, 2026",
      readTime: "8 min read",
      author: "PQT Team",
      image: "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?w=600&h=400&fit=crop"
    },
    {
      id: 2,
      category: "Market",
      title: "Five Istanbul districts to watch in 2026",
      excerpt: "From Beşiktaş waterfront to Başakşehir's new metro corridor — where the smart money is moving and why these neighborhoods offer the best ROI potential.",
      date: "May 6, 2026",
      readTime: "6 min read",
      author: "PQT Team",
      image: "https://images.unsplash.com/photo-1587474260584-136574528ed5?w=600&h=400&fit=crop"
    },
    {
      id: 3,
      category: "Economy",
      title: "The lira, inflation, and what they mean for your investment",
      excerpt: "How currency movements affect dollar-denominated property returns — and how to structure your investment to hedge against volatility.",
      date: "Apr 18, 2026",
      readTime: "5 min read",
      author: "PQT Team",
      image: "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=600&h=400&fit=crop"
    },
    {
      id: 4,
      category: "Citizenship",
      title: "Dual citizenship: What Turkish investors need to know",
      excerpt: "Understanding the benefits and requirements of holding dual citizenship with Turkey — from tax implications to travel freedoms.",
      date: "Apr 10, 2026",
      readTime: "7 min read",
      author: "PQT Team",
      image: "https://images.unsplash.com/photo-1450101499163-c8848c66ca85?w=600&h=400&fit=crop"
    },
    {
      id: 5,
      category: "Market",
      title: "The rise of waterfront properties in Istanbul",
      excerpt: "Why Bosphorus and Marmara Sea front properties are becoming the most sought-after investments in Turkey's luxury real estate market.",
      date: "Mar 28, 2026",
      readTime: "5 min read",
      author: "PQT Team",
      image: "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=600&h=400&fit=crop"
    },
    {
      id: 6,
      category: "Economy",
      title: "Turkey's economic outlook for 2026-2027",
      excerpt: "Expert analysis on Turkey's economic trajectory, inflation forecasts, and what it means for international property investors.",
      date: "Mar 15, 2026",
      readTime: "6 min read",
      author: "PQT Team",
      image: "https://images.unsplash.com/photo-1535320903710-d993d3d77d29?w=600&h=400&fit=crop"
    }
  ];

  const categories = ['All', 'Citizenship', 'Market', 'Economy'];

  // Filter posts by category and search
  const filteredPosts = blogPosts.filter(post => {
    const matchCategory = activeCategory === 'All' || post.category === activeCategory;
    const matchSearch = post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                        post.excerpt.toLowerCase().includes(searchQuery.toLowerCase());
    return matchCategory && matchSearch;
  });

  // Get category color
  const getCategoryColor = (category) => {
    if (category === 'Citizenship') return 'bg-secondary text-white';
    if (category === 'Market') return 'bg-primary text-white';
    return 'bg-accent text-primary';
  };

  return (
    <section className="">
      
      
    <section className="relative overflow-hidden bg-primary py-16 sm:py-20 lg:py-24">
      {/* Glow orbs */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 -right-32 h-[500px] w-[500px] rounded-full bg-accent blur-3xl opacity-5"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-32 -left-32 h-[500px] w-[500px] rounded-full bg-secondary blur-3xl opacity-5"
      />

      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center">
          {/* Section Label */}
          <div className="inline-block">
            <span className="text-xs font-bold tracking-[0.2em] text-accent">
              THE PQT BLOG
            </span>
            <div className="mt-2 h-0.5 w-12 bg-accent mx-auto" />
          </div>

          {/* Heading */}
          <h2 className="mt-6 font-serif text-3xl font-bold text-white sm:text-4xl lg:text-5xl">
            Guidance <span className="text-accent">before</span> you invest
          </h2>

          {/* Description */}
          <p className="mt-4 max-w-2xl mx-auto text-base text-white sm:text-lg">
            Practical articles on Turkish property, citizenship and markets — written by the PQT team.
          </p>
        </div>
      </div>
    </section>
  

        {/* Search and Filter Bar */}
        <div className="mx-auto mt-10 max-w-4xl">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            {/* Search */}
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-neutral-400" />
              <input
                type="text"
                placeholder="Search articles..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full rounded-lg border border-base-300 bg-base-100 py-2.5 pl-10 pr-4 text-sm text-primary placeholder-neutral-400 focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20"
              />
            </div>

            {/* Category Filter */}
            <div className="flex flex-wrap gap-2">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setActiveCategory(category)}
                  className={`rounded-full px-4 py-1.5 text-xs font-bold transition-all ${
                    activeCategory === category
                      ? 'bg-accent text-primary'
                      : 'bg-base-100 text-primary hover:bg-accent/10'
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Blog Grid */}
        <div className="mx-auto mt-12 grid max-w-6xl grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {filteredPosts.map((post) => (
            <article
              key={post.id}
              className="group overflow-hidden rounded-2xl border border-base-200 bg-base-100 transition-all duration-300 hover:shadow-xl hover:shadow-primary/5 hover:-translate-y-1"
            >
              {/* Image */}
              <div className="relative h-48 overflow-hidden">
                <img
                  src={post.image}
                  alt={post.title}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                {/* Category Badge */}
                <div className={`absolute top-3 left-3 rounded-full ${getCategoryColor(post.category)} px-3 py-1 text-xs font-bold`}>
                  {post.category}
                </div>
              </div>

              {/* Content */}
              <div className="p-5">
                {/* Title */}
                <h3 className="font-serif text-lg font-bold text-primary group-hover:text-accent transition-colors duration-300 line-clamp-2">
                  <Link to={`/blog/${post.id}`} className="hover:no-underline">
                    {post.title}
                  </Link>
                </h3>

                {/* Excerpt */}
                <p className="mt-2 text-sm text-neutral-600 line-clamp-3">
                  {post.excerpt}
                </p>

                {/* Meta Info */}
                <div className="mt-4 flex items-center gap-4 text-xs text-neutral-500">
                  <span className="flex items-center gap-1">
                    <Calendar className="h-3.5 w-3.5" />
                    {post.date}
                  </span>
                  <span className="flex items-center gap-1">
                    <Clock className="h-3.5 w-3.5" />
                    {post.readTime}
                  </span>
                </div>

                {/* Read More */}
                <div className="mt-4 border-t border-base-200 pt-4">
                  <Link
                    to={`/blog/${post.id}`}
                    className="group/link inline-flex items-center gap-1 text-sm font-bold text-accent transition-all hover:text-secondary"
                  >
                    Read More
                    <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover/link:translate-x-1" />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* No Results */}
        {filteredPosts.length === 0 && (
          <div className="mx-auto mt-12 max-w-2xl rounded-2xl border border-base-200 bg-base-100 p-12 text-center">
            <p className="text-neutral-500">No articles found matching your search.</p>
          </div>
        )}

        {/* View All Articles CTA */}
        {filteredPosts.length > 0 && (
          <div className="mx-auto mt-16 max-w-3xl text-center">
            <Link
              to="/blog/all"
              className="group inline-flex items-center gap-2 rounded-md border-2 border-accent/30 bg-transparent px-8 py-3.5 font-bold text-primary transition-all hover:border-accent hover:bg-accent hover:text-primary hover:shadow-lg hover:shadow-accent/20"
            >
              <span>View all articles</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </div>
        )}
      
    </section>
  );
};

export default Blog;