
import React, { useState, useEffect, useCallback } from 'react';
import { VehicleSighting, Alert, AppStats, NoiseLevel, VehicleType } from '../types';
import StatCard from './StatCard';
import RealTimeChart from './RealTimeChart';
import AlertsPanel from './AlertsPanel';
import VehicleLog from './VehicleLog';
import Map from './Map';
import LiveFeed from './LiveFeed';
import { ChartIcon, AlertIcon, ListIcon, GlobeIcon, MaxDbIcon, AvgDbIcon } from './Icons';

const MAX_LOG_ENTRIES = 50;
const MAX_CHART_POINTS = 30;

const Dashboard: React.FC<{ deviceId: string }> = ({ deviceId }) => {
    const [sightings, setSightings] = useState<VehicleSighting[]>([]);
    const [alerts, setAlerts] = useState<Alert[]>([]);
    const [stats, setStats] = useState<AppStats>({ averageDb: 0, maxDb: 0, totalAlerts: 0, totalSightings: 0 });

    const getNoiseLevel = (db: number): NoiseLevel => {
        if (db > 90) return NoiseLevel.EXCESSIVE;
        if (db > 75) return NoiseLevel.LOUD;
        return NoiseLevel.NORMAL;
    };

    const processNewSighting = useCallback((newSighting: VehicleSighting) => {
        setSightings(prev => [newSighting, ...prev.slice(0, MAX_LOG_ENTRIES - 1)]);

        if (newSighting.noiseLevel === NoiseLevel.EXCESSIVE) {
            const newAlert: Alert = { ...newSighting, alertId: `alert-${newSighting.id}` };
            setAlerts(prev => [newAlert, ...prev.slice(0, MAX_LOG_ENTRIES - 1)]);
        }

        setStats(prev => {
            const newTotalSightings = prev.totalSightings + 1;
            const newAverageDb = ((prev.averageDb * prev.totalSightings) + newSighting.decibels) / newTotalSightings;
            return {
                totalSightings: newTotalSightings,
                averageDb: parseFloat(newAverageDb.toFixed(1)),
                maxDb: Math.max(prev.maxDb, newSighting.decibels),
                totalAlerts: prev.totalAlerts + (newSighting.noiseLevel === NoiseLevel.EXCESSIVE ? 1 : 0),
            };
        });
    }, []);

    useEffect(() => {
        const vehicleTypes = Object.values(VehicleType);
        const interval = setInterval(() => {
            const decibels = Math.floor(Math.random() * 55) + 40 + (Math.random() > 0.9 ? Math.random() * 20 : 0); // 40-95, with spikes up to 115
            const newSighting: VehicleSighting = {
                id: `v-${Date.now()}-${Math.random().toString(36).substr(2, 5)}`,
                timestamp: Date.now(),
                vehicleType: vehicleTypes[Math.floor(Math.random() * vehicleTypes.length)],
                decibels: parseFloat(decibels.toFixed(1)),
                noiseLevel: getNoiseLevel(decibels),
                location: {
                    lat: 40.7128 + (Math.random() - 0.5) * 0.1,
                    lng: -74.0060 + (Math.random() - 0.5) * 0.1,
                },
            };
            processNewSighting(newSighting);
        }, 2000);

        return () => clearInterval(interval);
    // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [processNewSighting]);

    const chartData = sightings.slice(0, MAX_CHART_POINTS).reverse().map(s => ({
        time: new Date(s.timestamp).toLocaleTimeString(),
        dB: s.decibels
    }));

    return (
        <div className="grid grid-cols-1 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {/* Main Column */}
            <div className="lg:col-span-2 xl:col-span-3 space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
                    <StatCard title="Total Detections" value={stats.totalSightings.toLocaleString()} icon={<ListIcon />} />
                    <StatCard title="High Noise Alerts" value={stats.totalAlerts.toLocaleString()} icon={<AlertIcon />} trend="up" />
                    <StatCard title="Average Noise" value={`${stats.averageDb} dB`} icon={<AvgDbIcon />} />
                    <StatCard title="Peak Noise" value={`${stats.maxDb} dB`} icon={<MaxDbIcon />} />
                </div>

                <div className="bg-gray-800 p-4 rounded-lg shadow-lg border border-gray-700">
                    <h3 className="text-lg font-semibold mb-4 flex items-center"><ChartIcon /> Real-time Noise Levels (dB)</h3>
                    <div className="h-64">
                       <RealTimeChart data={chartData} />
                    </div>
                </div>

                <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
                    <div className="bg-gray-800 p-4 rounded-lg shadow-lg border border-gray-700">
                         <h3 className="text-lg font-semibold mb-4 flex items-center"><ListIcon /> Vehicle Sighting Log</h3>
                        <VehicleLog sightings={sightings} />
                    </div>
                    <div className="bg-gray-800 p-4 rounded-lg shadow-lg border border-gray-700">
                        <h3 className="text-lg font-semibold mb-4 flex items-center"><AlertIcon /> High Noise Alerts</h3>
                        <AlertsPanel alerts={alerts} />
                    </div>
                </div>
            </div>

            {/* Side Column */}
            <div className="lg:col-span-1 xl:col-span-1 space-y-6">
                 <div className="bg-gray-800 p-4 rounded-lg shadow-lg border border-gray-700">
                    <h3 className="text-lg font-semibold mb-4 flex items-center"><GlobeIcon /> Noise Hotspot Map</h3>
                    <Map sightings={sightings.slice(0, 20)} />
                </div>
                <div className="bg-gray-800 p-4 rounded-lg shadow-lg border border-gray-700">
                    <h3 className="text-lg font-semibold mb-4 flex items-center">
                        <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 10l4.55a2.5 2.5 0 010 4.04l-4.55 2.45M4 10v4m11-4v4m-7 4h2a2 2 0 002-2V8a2 2 0 00-2-2H8a2 2 0 00-2 2v8a2 2 0 002 2z" /></svg>
                        Live Camera Feed
                    </h3>
                    <LiveFeed deviceId={deviceId} />
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
