import React from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from 'recharts';

const DailyOrders = () => {
  // Color variables for easy customization
//   const colors = {
//     // Bar colors
//     barHigh: '#3B82F6',      // Orders >= 700
//     barMedium: '#60A5FA',    // Orders 600-699
//     barLow: '#93C5FD',       // Orders 500-599
//     barLowest: '#BFDBFE',    // Orders < 500
    
//     // Text colors
//     title: '#1F2937',        // Main title color
//     subtitle: '#6B7280',     // Subtitle text color
//     axisLabel: '#4B5563',    // X and Y axis label color
//     axisLine: '#9CA3AF',     // Axis line and tick color
    
//     // Chart elements
//     gridStroke: '#E5E7EB',   // Grid line color
//     tooltipBg: '#FFFFFF',    // Tooltip background
//     tooltipBorder: '#E5E7EB', // Tooltip border
//     tooltipText: '#1F2937',  // Tooltip text color
//     tooltipValue: '#3B82F6', // Tooltip value color
//     cursorFill: '#F3F4F6',   // Cursor fill color on hover
    
//     // Card background
//     cardBg: '#FFFFFF',       // Card background color
//   };
  const colors = {
  // Bar colors
   barHigh: '#00A63E',      // Green for high values
  barMedium: '#34ad61',    // Light green for medium
  barLow: '#6dd694',       // Lighter green for low
  barLowest: '#b6fad0',    // Very light green for lowest
//   tooltipValue: '#10B981',  // Change this for lowest value bars (<500)
  
  // Text colors
  title: '#1F2937',        // Change main title color
  subtitle: '#6B7280',     // Change subtitle text color
  axisLabel: '#4B5563',    // Change axis label color
  axisLine: '#9CA3AF',     // Change axis line and tick color
  
  // Chart elements
  gridStroke: '#E5E7EB',   // Change grid line color
  tooltipBg: '#FFFFFF',    // Change tooltip background
  tooltipBorder: '#E5E7EB', // Change tooltip border
  tooltipText: '#1F2937',  // Change tooltip text color
  tooltipValue: '#34ad61', // Change tooltip value color
  cursorFill: '#F3F4F6',   // Change cursor fill color on hover
  
  // Card background
  cardBg: '#FFFFFF',       // Change card background color
};

  // Dummy data for daily orders
  const data = [
    { date: '8 Jan', orders: 460 },
    { date: '9 Jan', orders: 530 },
    { date: '10 Jan', orders: 490 },
    { date: '11 Jan', orders: 620 },
    { date: '12 Jan', orders: 580 },
    { date: '13 Jan', orders: 740 },
    { date: '14 Jan', orders: 760 },
  ];

  // Custom tooltip
  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      return (
        <div className="p-3 shadow-lg rounded-lg border" style={{
          backgroundColor: colors.tooltipBg,
          borderColor: colors.tooltipBorder
        }}>
          <p className="font-semibold" style={{ color: colors.tooltipText }}>{label}</p>
          <p className="font-bold text-lg mt-1" style={{ color: colors.tooltipValue }}>
            {payload[0].value} orders
          </p>
        </div>
      );
    }
    return null;
  };

  // Get bar color based on value
  const getBarColor = (orders) => {
    if (orders >= 700) return colors.barHigh;
    if (orders >= 600) return colors.barMedium;
    if (orders >= 500) return colors.barLow;
    return colors.barLowest;
  };

  return (
    <div className="rounded-xl border border-bordrColor shadow-lg p-6 w-full max-w-4xl" style={{ backgroundColor: colors.cardBg }}>
      {/* Header */}
      <div className="mb-6">
        <div className="flex justify-between items-center">
          <div>
            <h2 className="text-2xl font-bold" style={{ color: colors.title }}>Daily Orders</h2>
            <p className="text-sm mt-1" style={{ color: colors.subtitle }}>Last 7 days performance</p>
          </div>
        </div>
      </div>

      {/* Chart */}
      <div className="h-70">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={data}
            margin={{
              top: 20,
              right: 10,
              left: 0,
              bottom: 5,
            }}
            barSize={45}
          >
            <CartesianGrid 
              strokeDasharray="5 5" 
              stroke={colors.gridStroke}
              vertical={true}
            />
            
            <XAxis
              dataKey="date"
              axisLine={{ stroke: colors.axisLine, strokeWidth: 1 }}
              tickLine={{ stroke: colors.axisLine, strokeWidth: 1 }}
              tick={{ fill: colors.axisLabel, fontSize: 12, fontWeight: 500 }}
              padding={{ left: 10, right: 10 }}
            />
            
            <YAxis
              axisLine={{ stroke: colors.axisLine, strokeWidth: 1 }}
              tickLine={{ stroke: colors.axisLine, strokeWidth: 1 }}
              tick={{ fill: colors.axisLabel, fontSize: 12, fontWeight: 300 }}
              domain={[0, 800]}
              ticks={[0, 200, 400, 600, 800]}
              label={{
                value: 'Number of Orders',
                angle: -90,
                position: 'insideLeft',
                style: { fill: colors.subtitle, fontSize: 12 },
                offset: -10,
              }}
            />
            
            <Tooltip content={<CustomTooltip />} cursor={{ fill: colors.cursorFill }} />
            
            <Bar
              dataKey="orders"
              radius={[8, 8, 0, 0]}
              animationDuration={1500}
            >
              {data.map((entry, index) => (
                <Cell 
                  key={`cell-${index}`} 
                  fill={getBarColor(entry.orders)}
                  className="transition-all duration-300 hover:opacity-80"
                />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default DailyOrders;