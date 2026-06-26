// components/BlogSection.jsx
import React from 'react';
import { Link } from 'react-router';
import { 
  Calendar,
  Clock,
  ArrowRight,
  User,
  Tag
} from 'lucide-react';

const BlogSection = () => {
  const blogPosts = [
    {
      id: 1,
      category: "Citizenship",
      title: "The 2026 guide to Turkish citizenship by investment",
      excerpt: "Everything an international investor needs to know about qualifying for Turkish citizenship through property investment — from minimum investment to application timeline.",
      date: "May 20, 2026",
      readTime: "8 min read",
      image: "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?w=600&h=400&fit=crop",
      author: "PQT Team"
    },
    {
      id: 2,
      category: "Market",
      title: "Five Istanbul districts to watch in 2026",
      excerpt: "From Beşiktaş waterfront to Başakşehir's new metro corridor — where the smart money is moving and why these neighborhoods offer the best ROI potential.",
      date: "May 6, 2026",
      readTime: "6 min read",
      image: "https://images.unsplash.com/photo-1587474260584-136574528ed5?w=600&h=400&fit=crop",
      author: "PQT Team"
    },
    {
      id: 3,
      category: "Economy",
      title: "The lira, inflation, and what they mean for your investment",
      excerpt: "How currency movements affect dollar-denominated property returns — and how to structure your investment to hedge against volatility.",
      date: "Apr 18, 2026",
      readTime: "5 min read",
      image: "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=600&h=400&fit=crop",
      author: "PQT Team"
    }
  ];

  return (
    <section className="relative overflow-hidden bg-base-200 py-24 sm:py-28 lg:py-32">
      {/* Glow orbs */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 -right-32 h-[500px] w-[500px] rounded-full bg-accent/10 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-32 -left-32 h-[500px] w-[500px] rounded-full bg-primary/10 blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
        {/* Section Header */}
        <div className="mx-auto max-w-3xl text-center">
          <div className="inline-block">
            <span className="text-xs font-bold tracking-[0.2em] text-secondary">
              THE PQT BLOG
            </span>
            <div className="mx-auto mt-2 h-0.5 w-12 bg-secondary" />
          </div>
          
          <h2 className="mt-6 font-serif text-3xl font-bold text-primary sm:text-4xl lg:text-5xl">
            From the blog
          </h2>
          
          <p className="mx-auto mt-4 max-w-2xl text-base text-neutral-600">
            Practical articles on Turkish property, citizenship and markets — written by the PQT team.
          </p>
        </div>

        {/* Blog Grid - 3 columns like reference image */}
        <div className="mx-auto mt-16 grid max-w-6xl grid-cols-1 gap-8 sm:mt-20 md:grid-cols-2 lg:grid-cols-3">
          {blogPosts.map((post) => (
            <article
              key={post.id}
              className="group flex flex-col overflow-hidden rounded-2xl border border-base-200 bg-base-100 transition-all duration-300 hover:shadow-xl hover:shadow-primary/5 hover:-translate-y-1"
            >
              {/* Image */}
              <div className="relative overflow-hidden h-48">
                <img
                  src={post.image}
                  alt={post.title}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                {/* Category Badge */}
                <div className="absolute top-4 left-4">
                  <span className="inline-block rounded-full bg-primary px-3 py-1 text-xs font-bold text-white">
                    {post.category}
                  </span>
                </div>
              </div>

              {/* Content */}
              <div className="flex flex-1 flex-col p-6">
                {/* Category - Mobile/Alt */}
                <div className="flex items-center gap-2 text-xs text-accent font-medium">
                  <Tag className="h-3.5 w-3.5" />
                  {post.category}
                </div>

                {/* Title */}
                <h3 className="mt-2 font-serif text-lg font-bold text-primary group-hover:text-accent transition-colors duration-300 line-clamp-2">
                  <Link to={`/blog/${post.id}`} className="hover:no-underline">
                    {post.title}
                  </Link>
                </h3>

                {/* Excerpt */}
                <p className="mt-2 text-sm text-neutral-600 line-clamp-3 flex-1">
                  {post.excerpt}
                </p>

                {/* Meta Info */}
                <div className="mt-4 flex items-center justify-between border-t border-base-200 pt-4">
                  <div className="flex items-center gap-4 text-xs text-neutral-500">
                    <span className="flex items-center gap-1">
                      <Calendar className="h-3.5 w-3.5" />
                      {post.date}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="h-3.5 w-3.5" />
                      {post.readTime}
                    </span>
                  </div>
                </div>

                {/* Author */}
                <div className="mt-3 flex items-center gap-2 text-xs text-neutral-400">
                  <User className="h-3.5 w-3.5" />
                  {post.author}
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Read All Articles CTA */}
        <div className="mx-auto mt-16 max-w-3xl text-center sm:mt-20">
          <Link
            to="/blog"
            className="group inline-flex items-center gap-3 rounded-full border-2 border-accent/30 bg-base-100 px-8 py-3.5 font-bold text-primary transition-all hover:border-accent hover:bg-accent hover:text-primary hover:shadow-lg hover:shadow-accent/20"
          >
            <span>Read all articles</span>
            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default BlogSection;