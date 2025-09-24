
import React from 'react';
import { VehicleSighting, NoiseLevel } from '../types';

interface MapProps {
    sightings: VehicleSighting[];
}

// Simple hash function to get a deterministic "random" position for a location
const getPositionFromCoords = (lat: number, lng: number) => {
    const latStr = lat.toFixed(4).replace('.', '');
    const lngStr = lng.toFixed(4).replace('.', '');
    const combined = parseInt(latStr) + parseInt(lngStr);
    
    const x = (combined * 13) % 90 + 5; // % range + offset
    const y = (combined * 31) % 90 + 5;

    return { top: `${y}%`, left: `${x}%` };
};

const Map: React.FC<MapProps> = ({ sightings }) => {
    const getDotStyle = (level: NoiseLevel) => {
        switch (level) {
            case NoiseLevel.EXCESSIVE:
                return {
                    className: 'bg-red-500/50 border-red-400',
                    size: '1.5rem'
                };
            case NoiseLevel.LOUD:
                return {
                    className: 'bg-yellow-500/50 border-yellow-400',
                    size: '1.25rem'
                };
            default:
                return {
                    className: 'bg-cyan-500/50 border-cyan-400',
                    size: '1rem'
                };
        }
    };
    
    return (
        <div className="h-64 bg-gray-700 rounded-lg relative overflow-hidden">
             <img src="https://picsum.photos/seed/mapbg/800/400" alt="City map background" className="w-full h-full object-cover opacity-20" />
             <div className="absolute inset-0 bg-gradient-to-t from-gray-800 to-transparent"></div>
            {sightings.map(sighting => {
                const position = getPositionFromCoords(sighting.location.lat, sighting.location.lng);
                const { className, size } = getDotStyle(sighting.noiseLevel);
                
                return (
                    <div
                        key={sighting.id}
                        className={`absolute rounded-full border-2 transform -translate-x-1/2 -translate-y-1/2 transition-opacity duration-500 ${className}`}
                        style={{ ...position, width: size, height: size, animation: 'fadeIn 0.5s ease' }}
                        title={`${sighting.vehicleType} - ${sighting.decibels}dB`}
                    >
                         {sighting.noiseLevel === NoiseLevel.EXCESSIVE && <div className="absolute inset-0 rounded-full bg-red-500 animate-ping"></div>}
                    </div>
                );
            })}
             <style>{`
                @keyframes fadeIn {
                    from { opacity: 0; }
                    to { opacity: 1; }
                }
            `}</style>
        </div>
    );
};

export default Map;
