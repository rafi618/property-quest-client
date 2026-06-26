// components/Media/YouTubeVideos.jsx
import React from 'react';
import { Link } from 'react-router';
import { 
  Play, 
  Video, 
  ArrowRight, 
  Calendar,
  User
} from 'lucide-react';

const YouTubeVideos = () => {
  const videos = [
    {
      id: 1,
      title: "Bosphorus Waterfront Property Tour",
      embed: "https://www.youtube.com/embed/rJ2c8MPQb5w",
      duration: "12:34",
      date: "May 15, 2026",
      views: "2.4K"
    },
    {
      id: 2,
      title: "Turkish Citizenship Investment Guide 2026",
      embed: "https://www.youtube.com/embed/Phjo-n7wzVA",
      duration: "18:20",
      date: "May 8, 2026",
      views: "1.8K"
    },
    {
      id: 3,
      title: "Istanbul Real Estate Market Outlook",
      embed: "https://www.youtube.com/embed/8UQkBC5W7Pc",
      duration: "15:45",
      date: "Apr 28, 2026",
      views: "3.1K"
    }
  ];

  return (
    <div className="mt-16 sm:mt-20">
      <div className="mb-8 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="rounded-full bg-secondary/10 p-2 text-secondary">
            <Video className="h-6 w-6" />
          </div>
          <h2 className="font-serif text-2xl font-bold text-primary">
            Latest videos
          </h2>
        </div>
        <Link
          to="/media/videos"
          className="group inline-flex items-center gap-1 text-sm font-bold text-accent hover:text-secondary transition-colors"
        >
          View all
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
        </Link>
      </div>

      <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
        {videos.map((video) => (
          <div
            key={video.id}
            className="group overflow-hidden rounded-2xl border border-base-200 bg-base-100 transition-all duration-300 hover:shadow-xl hover:shadow-primary/5 hover:-translate-y-1"
          >
            <div className="relative aspect-video overflow-hidden bg-primary">
              <iframe
                src={video.embed}
                title={video.title}
                className="h-full w-full"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
                loading="lazy"
                referrerPolicy="strict-origin-when-cross-origin"
              ></iframe>
              <div className="absolute bottom-3 right-3 rounded-md bg-primary/90 px-2 py-1 text-xs font-bold text-white backdrop-blur-sm">
                {video.duration}
              </div>
              <div className="absolute inset-0 flex items-center justify-center bg-primary/40 opacity-0 transition-opacity duration-300 group-hover:opacity-100 pointer-events-none">
                <div className="rounded-full bg-accent p-4 text-primary transition-transform duration-300 group-hover:scale-110">
                  <Play className="h-8 w-8" fill="currentColor" />
                </div>
              </div>
            </div>

            <div className="p-4">
              <h3 className="font-serif text-base font-bold text-primary group-hover:text-accent transition-colors duration-300 line-clamp-2">
                {video.title}
              </h3>
              
              <div className="mt-3 flex items-center gap-4 text-xs text-neutral-500">
                <span className="flex items-center gap-1">
                  <Calendar className="h-3.5 w-3.5" />
                  {video.date}
                </span>
                <span className="flex items-center gap-1">
                  <User className="h-3.5 w-3.5" />
                  {video.views} views
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default YouTubeVideos;