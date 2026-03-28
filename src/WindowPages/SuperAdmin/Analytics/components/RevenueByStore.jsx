import React from 'react';
import { PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer } from 'recharts';

const RevenueByStore = () => {
  // Data matching the reference image: Jayanagar, Koramangala, HSR
  const data = [
    { name: 'Jayanagar', value: 40, color: '#0088FE' },      // Blue
    { name: 'Koramangala', value: 35, color: '#00C49F' },    // Green
    { name: 'HSR', value: 25, color: '#FFBB28' },            // Yellow
  ];

  // Custom label for the center (optional - to show total)
  const renderTotalLabel = () => {
    const total = data.reduce((sum, entry) => sum + entry.value, 0);
    return (
      <text
        x="50%"
        y="50%"
        textAnchor="middle"
        dominantBaseline="middle"
        fontSize={20}
        fontWeight="bold"
        fill="#333"
      >
        ₹{total}K
      </text>
    );
  };

  return (
    <div className="w-full bg-white rounded-lg p-4 shadow-lg">
      <h3 className="m-0 mb-4 text-lg font-semibold text-gray-800">
        Revenue by Store (Today)
      </h3>
      <div className="h-[85%] min-h-[300px]">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              cx="50%"
              cy="50%"
              innerRadius={60}
              outerRadius={90}
              paddingAngle={2}
              dataKey="value"
              labelLine={false}
              label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
            >
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} stroke="#fff" strokeWidth={2} />
              ))}
            </Pie>
            <Tooltip 
              formatter={(value) => [`₹${value}K`, 'Revenue']}
              contentStyle={{ 
                borderRadius: '8px', 
                border: 'none', 
                boxShadow: '0 2px 8px rgba(0,0,0,0.15)',
                padding: '8px 12px',
                backgroundColor: '#fff'
              }}
            />
            <Legend 
              verticalAlign="bottom" 
              align="center"
              iconType="circle"
              wrapperStyle={{ fontSize: '12px', paddingTop: '16px' }}
            />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default RevenueByStore;