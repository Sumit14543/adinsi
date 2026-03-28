import React from 'react';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';

const RevenueTrendCard = () => {
  // Dummy data for revenue trend
  const data = [
    { date: '8 Jan', revenue: 120000 },
    { date: '9 Jan', revenue: 165000 },
    { date: '10 Jan', revenue: 142000 },
    { date: '11 Jan', revenue: 185000 },
    { date: '12 Jan', revenue: 168000 },
    { date: '13 Jan', revenue: 205000 },
    { date: '14 Jan', revenue: 220000 },
  ];

  // Format currency with Indian Rupee and K for thousands
  const formatCurrency = (value) => {
    if (value >= 1000) {
      return `₹${(value / 1000).toFixed(0)}k`;
    }
    return `₹${value}`;
  };

  // Format tooltip value
  const formatTooltipValue = (value) => {
    if (value >= 100000) {
      return `₹${(value / 100000).toFixed(1)}L`;
    } else if (value >= 1000) {
      return `₹${(value / 1000).toFixed(0)}k`;
    }
    return `₹${value}`;
  };

  // Custom tooltip
  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white p-4 shadow-lg rounded-lg border border-gray-200">
          <p className="font-semibold text-gray-800">{label}</p>
          <p className="text-green-600 font-bold mt-1">
            {formatTooltipValue(payload[0].value)}
          </p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="bg-white rounded-xl shadow-lg  border border-bordrColor p-6 w-full max-w-4xl">
      {/* Header */}
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-gray-800">Revenue Trend</h2>
        <p className="text-gray-500 text-sm mt-1">Last 7 days performance</p>
      </div>

      {/* Chart */}
      <div className="h-70">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart
            data={data}
            margin={{
              top: 10,
              right: 30,
              left: 10,
              bottom: 5,
            }}
          >
            <defs>
              <linearGradient id="revenueGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="30%" stopColor="#00A63E" stopOpacity={0.8} />
                <stop offset="95%" stopColor="#10B981" stopOpacity={0} />
              </linearGradient>
            </defs>
            
            <CartesianGrid 
              strokeDasharray="5 5" 
              stroke="#E9E6E2"
              vertical={true}
            />
            
            <XAxis
              dataKey="date"
              axisLine={{ stroke: '#9CA3AF', strokeWidth: 1.5 }}
              tickLine={{ stroke: '#9CA3AF', strokeWidth: 1 }}
              tick={{ fill: '#4B5563', fontSize: 12, fontWeight: 500 }}
            />
            
            <YAxis
              axisLine={{ stroke: '#9CA3AF', strokeWidth: 1.5 }}
              tickLine={{ stroke: '#9CA3AF', strokeWidth: 1 }}
              tick={{ fill: '#4B5563', fontSize: 12, fontWeight: 500 }}
              tickFormatter={formatCurrency}
              width={60}
            />
            
            <Tooltip content={<CustomTooltip />} />
            
            <Area
              type="monotone"
              dataKey="revenue"
              stroke="#10B981"
              strokeWidth={3}
              fill="url(#revenueGradient)"
             
              activeDot={{
                fill: '#10B981',
                stroke: '#FFFFFF',
                strokeWidth: 2,
                r: 6,
              }}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>

     
    </div>
  );
};

export default RevenueTrendCard;