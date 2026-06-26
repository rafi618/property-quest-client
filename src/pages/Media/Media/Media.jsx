// pages/Media/Media.jsx
import React from 'react';

import { Headphones, Music } from 'lucide-react';
import MediaTopSection from '../MediaTopSection/MediaTopSection';
import YouTubeVideos from '../YouTubeVideos/YouTubeVideos';
import PodcastSection from '../PodcastSection/PodcastSection';

const Media = () => {
  return (
    <section>
      
        {/* Top Section */}
        <MediaTopSection></MediaTopSection>

        {/* YouTube Videos Section */}
        <YouTubeVideos></YouTubeVideos>

        {/* Podcast Section */}
        <PodcastSection></PodcastSection>

        
      
    </section>
  );
};

export default Media;