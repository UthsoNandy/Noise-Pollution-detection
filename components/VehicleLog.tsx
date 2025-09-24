
import React from 'react';
import { VehicleSighting, NoiseLevel } from '../types';
import { CarIcon, TruckIcon, MotorcycleIcon } from './Icons';

interface VehicleLogProps {
    sightings: VehicleSighting[];
}

const VehicleIcon: React.FC<{ type: string }> = ({ type }) => {
    switch (type) {
        case 'Car':
        case 'Van':
            return <CarIcon />;
        case 'Truck':
        case 'Bus':
            return <TruckIcon />;
        case 'Motorcycle':
            return <MotorcycleIcon />;
        default:
            return <CarIcon />;
    }
};

const NoiseBadge: React.FC<{ level: NoiseLevel }> = ({ level }) => {
    const levelStyles = {
        [NoiseLevel.NORMAL]: 'bg-green-500/20 text-green-300 border-green-500/30',
        [NoiseLevel.LOUD]: 'bg-yellow-500/20 text-yellow-300 border-yellow-500/30',
        [NoiseLevel.EXCESSIVE]: 'bg-red-500/20 text-red-300 border-red-500/30',
    };
    return (
        <span className={`px-2 py-1 text-xs font-semibold rounded-full border ${levelStyles[level]}`}>
            {level}
        </span>
    );
};

const VehicleLog: React.FC<VehicleLogProps> = ({ sightings }) => {
    return (
        <div className="h-96 overflow-y-auto pr-2">
            {sightings.length === 0 ? (
                 <div className="flex flex-col items-center justify-center h-full text-gray-500">
                    <p>Awaiting vehicle detections...</p>
                </div>
            ) : (
                <ul className="space-y-2">
                    {sightings.map((sighting) => (
                        <li key={sighting.id} className="bg-gray-700/50 p-3 rounded-lg flex justify-between items-center">
                            <div className="flex items-center space-x-3">
                                <VehicleIcon type={sighting.vehicleType} />
                                <div>
                                    <p className="font-semibold text-white">{sighting.vehicleType}</p>
                                    <p className="text-sm text-gray-400">{new Date(sighting.timestamp).toLocaleTimeString()}</p>
                                </div>
                            </div>
                            <div className="text-right">
                                <p className="font-mono text-lg text-cyan-400">{sighting.decibels} dB</p>
                                <NoiseBadge level={sighting.noiseLevel} />
                            </div>
                        </li>
                    ))}
                </ul>
            )}
        </div>
    );
};

export default VehicleLog;
