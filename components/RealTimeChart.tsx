
import React from 'react';
import { ResponsiveContainer, LineChart, Line, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';

interface ChartData {
    time: string;
    dB: number;
}

interface RealTimeChartProps {
    data: ChartData[];
}

const RealTimeChart: React.FC<RealTimeChartProps> = ({ data }) => {
    return (
        <ResponsiveContainer width="100%" height="100%">
            <LineChart data={data} margin={{ top: 5, right: 20, left: -10, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#2A344A" />
                <XAxis dataKey="time" stroke="#9ca3af" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="#9ca3af" fontSize={12} tickLine={false} axisLine={false} domain={[30, 120]} />
                <Tooltip
                    contentStyle={{
                        backgroundColor: '#1A2233',
                        borderColor: '#2A344A',
                        borderRadius: '0.5rem',
                    }}
                    labelStyle={{ color: '#e5e7eb' }}
                />
                <Line
                    type="monotone"
                    dataKey="dB"
                    stroke="#06b6d4"
                    strokeWidth={2}
                    dot={false}
                    isAnimationActive={false}
                />
                 <defs>
                    <linearGradient id="colorUv" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#06b6d4" stopOpacity={0.8}/>
                        <stop offset="95%" stopColor="#06b6d4" stopOpacity={0}/>
                    </linearGradient>
                </defs>
            </LineChart>
        </ResponsiveContainer>
    );
};

export default RealTimeChart;
