
import React from 'react';

interface LiveFeedProps {
    deviceId: string;
}

const LiveFeed: React.FC<LiveFeedProps> = ({ deviceId }) => {
    // Use a hash of the deviceId to get a consistent but unique image
    const seed = deviceId.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);

    return (
        <div className="aspect-video bg-gray-900 rounded-lg overflow-hidden relative">
            <img 
                src={`https://picsum.photos/seed/${seed}/400/225`} 
                alt="Live camera feed placeholder" 
                className="w-full h-full object-cover"
            />
            <div className="absolute top-2 left-2 bg-red-600 text-white text-xs font-bold px-2 py-1 rounded flex items-center">
                <span className="w-2 h-2 bg-white rounded-full mr-2 animate-pulse"></span>
                LIVE
            </div>
             <div className="absolute bottom-0 left-0 w-full p-2 bg-black/30 text-white text-xs">
                <p>Feed from: <span className="font-mono">{deviceId}</span></p>
            </div>
        </div>
    );
};

export default LiveFeed;
