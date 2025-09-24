
import React, { useState } from 'react';

interface DeviceConnectorProps {
    onConnect: (deviceId: string) => void;
}

const DeviceConnector: React.FC<DeviceConnectorProps> = ({ onConnect }) => {
    const [deviceId, setDeviceId] = useState<string>('');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (deviceId.trim()) {
            onConnect(deviceId.trim());
        }
    };

    return (
        <div className="flex items-center justify-center min-h-[calc(100vh-200px)]">
            <div className="w-full max-w-md bg-gray-800 rounded-2xl shadow-lg p-8 border border-gray-700">
                <div className="text-center mb-8">
                    <svg className="w-16 h-16 text-cyan-400 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 9l3 3-3 3m5 0h3M5 20h14a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
                    <h2 className="mt-4 text-3xl font-extrabold text-white">Connect to IoT Device</h2>
                    <p className="mt-2 text-gray-400">Enter your device's IP address or phone number to begin monitoring.</p>
                </div>
                <form onSubmit={handleSubmit}>
                    <div className="mb-6">
                        <label htmlFor="deviceId" className="block text-sm font-medium text-gray-300 mb-2">Device ID</label>
                        <input
                            type="text"
                            id="deviceId"
                            value={deviceId}
                            onChange={(e) => setDeviceId(e.target.value)}
                            placeholder="e.g., 192.168.1.100 or +15551234567"
                            className="w-full px-4 py-3 bg-gray-900 border border-gray-700 rounded-lg text-white focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 outline-none transition duration-200"
                            required
                        />
                    </div>
                    <button
                        type="submit"
                        className="w-full bg-cyan-500 hover:bg-cyan-600 text-white font-bold py-3 px-4 rounded-lg transition duration-200 ease-in-out transform hover:scale-105"
                    >
                        Start Monitoring
                    </button>
                </form>
            </div>
        </div>
    );
};

export default DeviceConnector;
