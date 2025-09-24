
import React from 'react';

interface StatCardProps {
    title: string;
    value: string | number;
    icon: React.ReactNode;
    trend?: 'up' | 'down';
}

const StatCard: React.FC<StatCardProps> = ({ title, value, icon, trend }) => {
    const trendColor = trend === 'up' ? 'text-red-400' : 'text-green-400';
    
    return (
        <div className="bg-gray-800 p-4 rounded-lg shadow-lg border border-gray-700 flex items-center space-x-4">
            <div className="bg-gray-700 p-3 rounded-full">
                {icon}
            </div>
            <div>
                <p className="text-sm text-gray-400">{title}</p>
                <p className={`text-2xl font-bold ${trend ? trendColor : 'text-white'}`}>{value}</p>
            </div>
        </div>
    );
};

export default StatCard;
