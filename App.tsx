
import React, { useState, useCallback } from 'react';
import Dashboard from './components/Dashboard';
import DeviceConnector from './components/DeviceConnector';
import { Header } from './components/Header';

const App: React.FC = () => {
    const [connectedDevice, setConnectedDevice] = useState<string | null>(null);

    const handleConnect = useCallback((deviceId: string) => {
        setConnectedDevice(deviceId);
    }, []);

    const handleDisconnect = useCallback(() => {
        setConnectedDevice(null);
    }, []);

    return (
        <div className="min-h-screen bg-gray-900 font-sans">
            <Header 
                connectedDevice={connectedDevice} 
                onDisconnect={handleDisconnect} 
            />
            <main className="p-4 sm:p-6 lg:p-8">
                {connectedDevice ? (
                    <Dashboard deviceId={connectedDevice} />
                ) : (
                    <DeviceConnector onConnect={handleConnect} />
                )}
            </main>
        </div>
    );
};

export default App;
