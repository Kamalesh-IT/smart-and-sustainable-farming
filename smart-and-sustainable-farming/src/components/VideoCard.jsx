import React from 'react';

const VideoCard = ({ video }) => {
  return (
    <div className="bg-white rounded-lg shadow-md hover:shadow-xl transition-shadow overflow-hidden">
      <div className="relative">
        <div className="aspect-video bg-gradient-to-br from-primary-400 to-primary-600 flex items-center justify-center">
          {video.thumbnail ? (
            <img src={video.thumbnail} alt={video.title} className="w-full h-full object-cover" />
          ) : (
            <div className="text-white text-center">
              <div className="text-6xl mb-2">🎥</div>
              <p className="text-sm">Video Tutorial</p>
            </div>
          )}
        </div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
          <button className="w-16 h-16 bg-white rounded-full flex items-center justify-center shadow-lg hover:scale-110 transition-transform">
            <span className="text-3xl text-primary-600 ml-1">▶</span>
          </button>
        </div>
        {video.duration && (
          <div className="absolute bottom-2 right-2 bg-black bg-opacity-75 text-white px-2 py-1 rounded text-sm">
            {video.duration}
          </div>
        )}
      </div>
      <div className="p-4">
        <h3 className="font-bold text-gray-900 mb-2">{video.title}</h3>
        <p className="text-sm text-gray-600 mb-3">{video.description}</p>
        <div className="flex items-center justify-between text-sm text-gray-500">
          <span>👁️ {video.views || '1.2K'} views</span>
          <span>📅 {video.date || 'Recently'}</span>
        </div>
      </div>
    </div>
  );
};

export default VideoCard;
