// components/Media/PodcastSection.jsx
import React from 'react';
import { Link } from 'react-router';
import { 
  Play, 
  Music, 
  ArrowRight, 
  Clock,
  Headphones,
  Calendar,
  User
} from 'lucide-react';

const PodcastSection = () => {
  const podcasts = [
    {
      id: 1,
      title: "The Future of Turkish Real Estate",
      description: "Expert panel discussion on market trends, investment opportunities, and citizenship pathways in 2026 and beyond.",
      date: "May 12, 2026",
      duration: "45:00",
      host: "PQT Team"
    },
    {
      id: 2,
      title: "Navigating Turkish Citizenship by Investment",
      description: "Deep dive into the application process, legal requirements, and common pitfalls to avoid when applying for Turkish citizenship.",
      date: "May 5, 2026",
      duration: "38:00",
      host: "PQT Team"
    },
    {
      id: 3,
      title: "Istanbul's Emerging Neighborhoods",
      description: "Exploring the up-and-coming districts in Istanbul that offer the best investment potential for international buyers.",
      date: "Apr 22, 2026",
      duration: "42:00",
      host: "PQT Team"
    }
  ];

  return (
    <div className="mt-20">
      <div className="mb-8 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="rounded-full bg-accent/10 p-2 text-accent">
            <Headphones className="h-6 w-6" />
          </div>
          <h2 className="font-serif text-2xl font-bold text-primary">
            The PQT Podcast
          </h2>
        </div>
        <Link
          to="/media/podcasts"
          className="group inline-flex items-center gap-1 text-sm font-bold text-accent hover:text-secondary transition-colors"
        >
          View all
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
        </Link>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {podcasts.map((podcast) => (
          <div
            key={podcast.id}
            className="group relative overflow-hidden rounded-2xl border border-base-200 bg-base-100 p-6 transition-all duration-300 hover:shadow-xl hover:shadow-primary/5 hover:-translate-y-1"
          >
            {/* Decorative gradient background on hover */}
            <div className="absolute inset-0 bg-gradient-to-br from-accent/0 via-accent/0 to-accent/0 transition-all duration-500 group-hover:from-accent/5 group-hover:via-accent/5 group-hover:to-accent/10" />
            
            <div className="relative">
              {/* Icon and Badge */}
              <div className="flex items-center gap-3">
                <div className="rounded-full bg-accent/10 p-3 text-accent">
                  <Music className="h-5 w-5" />
                </div>
                <span className="rounded-full bg-accent/10 px-3 py-1 text-xs font-bold text-accent">
                  Podcast
                </span>
              </div>

              {/* Title */}
              <h3 className="mt-4 font-serif text-lg font-bold text-primary group-hover:text-accent transition-colors duration-300">
                {podcast.title}
              </h3>

              {/* Description */}
              <p className="mt-2 text-sm text-neutral-600 line-clamp-3">
                {podcast.description}
              </p>

              {/* Meta Info */}
              <div className="mt-4 flex items-center gap-4 text-xs text-neutral-500">
                <span className="flex items-center gap-1">
                  <Calendar className="h-3.5 w-3.5" />
                  {podcast.date}
                </span>
                <span className="flex items-center gap-1">
                  <Clock className="h-3.5 w-3.5" />
                  {podcast.duration}
                </span>
              </div>

              {/* Host and Listen Button */}
              <div className="mt-4 flex items-center justify-between border-t border-base-200 pt-4">
                <span className="flex items-center gap-1.5 text-xs text-neutral-500">
                  <User className="h-3.5 w-3.5" />
                  {podcast.host}
                </span>
                <button className="group/btn inline-flex items-center gap-1 rounded-full bg-accent px-4 py-1.5 text-xs font-bold text-primary transition-all hover:bg-accent/90 hover:shadow-lg hover:shadow-accent/20">
                  <Play className="h-3.5 w-3.5" fill="currentColor" />
                  Listen
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default PodcastSection;