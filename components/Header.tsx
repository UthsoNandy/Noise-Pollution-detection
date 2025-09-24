
import React from 'react';

interface HeaderProps {
    connectedDevice: string | null;
    onDisconnect: () => void;
}

export const Header: React.FC<HeaderProps> = ({ connectedDevice, onDisconnect }) => {
    return (
        <header className="bg-gray-800/50 backdrop-blur-sm border-b border-gray-700 p-4 flex justify-between items-center sticky top-0 z-50">
            <div className="flex items-center space-x-3">
                <svg className="w-8 h-8 text-cyan-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
                <h1 className="text-xl md:text-2xl font-bold text-white tracking-tight">Acoustic Guard</h1>
            </div>
            {connectedDevice && (
                <div className="flex items-center space-x-4">
                    <div className="text-right hidden sm:block">
                        <p className="text-sm text-gray-400">Monitoring Device</p>
                        <p className="font-mono text-cyan-400">{connectedDevice}</p>
                    </div>
                    <button
                        onClick={onDisconnect}
                        className="bg-red-500 hover:bg-red-600 text-white font-bold py-2 px-4 rounded-lg transition duration-200"
                    >
                        Disconnect
                    </button>
                </div>
            )}
        </header>
    );
};
