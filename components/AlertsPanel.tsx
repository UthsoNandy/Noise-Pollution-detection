
import React from 'react';
import { Alert } from '../types';
import { AlertIcon } from './Icons';

interface AlertsPanelProps {
    alerts: Alert[];
}

const AlertsPanel: React.FC<AlertsPanelProps> = ({ alerts }) => {
    return (
        <div className="h-96 overflow-y-auto pr-2">
            {alerts.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-full text-gray-500">
                    <svg className="w-12 h-12 mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                    <p>No high noise alerts.</p>
                    <p>System is operating normally.</p>
                </div>
            ) : (
                <ul className="space-y-3">
                    {alerts.map((alert) => (
                        <li key={alert.alertId} className="bg-red-900/30 border border-red-700/50 p-3 rounded-lg flex items-start space-x-3 animate-pulse-once">
                            <div className="flex-shrink-0 pt-1">
                                <AlertIcon color="text-red-400" />
                            </div>
                            <div>
                                <p className="font-bold text-red-400">
                                    EXCESSIVE NOISE: {alert.decibels} dB
                                </p>
                                <p className="text-sm text-gray-300">
                                    Detected a {alert.vehicleType} at {new Date(alert.timestamp).toLocaleTimeString()}
                                </p>
                            </div>
                        </li>
                    ))}
                </ul>
            )}
            <style>{`
                @keyframes pulse-once {
                    0% { transform: scale(1); }
                    50% { transform: scale(1.02); }
                    100% { transform: scale(1); }
                }
                .animate-pulse-once {
                    animation: pulse-once 0.5s ease-in-out;
                }
            `}</style>
        </div>
    );
};

export default AlertsPanel;
