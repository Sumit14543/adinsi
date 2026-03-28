import React from 'react';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from 'recharts';

const CustomerGrowth = () => {
  // Color variables for easy customization
  const colors = {
    // Line colors
    linePrimary: '#16A34A',      // Primary line color (purple)
    lineGradient: '#16A34A',      // Gradient/hover color
    dotFill:"#B84F0A",
    
    // Text colors
    title: '#1F2937',             // Main title color
    subtitle: '#6B7280',          // Subtitle text color
    axisLabel: '#4B5563',         // X and Y axis label color
    axisLine: '#9CA3AF',          // Axis line and tick color
    legendText: '#6B7280',        // Legend text color
    
    // Chart elements
    gridStroke: '#E5E7EB',        // Grid line color
    tooltipBg: '#FFFFFF',         // Tooltip background
    tooltipBorder: '#E5E7EB',     // Tooltip border
    tooltipText: '#1F2937',       // Tooltip text color
    tooltipValue: '#16A34A',      // Tooltip value color
    cursorFill: '#F3F4F6',        // Cursor fill color on hover
    dotStroke: '#FFFFFF',         // Dot stroke color
    
    // Card background
    cardBg: '#FFFFFF',            // Card background color
  };

  // Dummy data for customer growth
  const data = [
    { date: '8 Jan', customers: 5600},
    { date: '9 Jan', customers: 5600 },
    { date: '10 Jan', customers: 5600 },
    { date: '11 Jan', customers: 5600 },
    { date: '12 Jan', customers: 5600 },
    { date: '13 Jan', customers: 5600 },
    { date: '14 Jan', customers: 5600 },
  ];

  // Format numbers for display
  const formatNumber = (value) => {
    if (value >= 1000) {
      return `${(value / 1000).toFixed(0)}k`;
    }
    return value.toString();
  };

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
            {formatNumber(payload[0].value)} customers
          </p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="rounded-xl shadow-lg px-6 py-4 w-full max-w-4xl" style={{ backgroundColor: colors.cardBg }}>
      {/* Header */}
      <div className="mb-6">
        <div className="flex justify-between items-center">
          <div>
            <h2 className="text-2xl font-bold" style={{ color: colors.title }}>Customer Growth</h2>
            <p className="text-sm mt-1" style={{ color: colors.subtitle }}>New customers acquired (Last 7 days)</p>
          </div>
         
        </div>
      </div>

      {/* Chart */}
      <div className="h-70">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart
            data={data}
            margin={{
              top: 0,
              right: 20,
              left: 0,
              bottom: 5,
            }}
          >
            <defs>
              <linearGradient id="customerGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor={colors.linePrimary} stopOpacity={0.1} />
                <stop offset="95%" stopColor={colors.linePrimary} stopOpacity={0} />
              </linearGradient>
            </defs>
            
            <CartesianGrid 
              strokeDasharray="3 3" 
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
              tick={{ fill: colors.axisLabel, fontSize: 12, fontWeight: 500 }}
              domain={[0, 10000]}
              ticks={[0, 2500, 5000, 7500, 10000]}
              tickFormatter={formatNumber}
              label={{
                // value: 'Number of Customers',
                angle: -90,
                position: 'insideLeft',
                style: { fill: colors.subtitle, fontSize: 12 },
                offset: -10,
              }}
            />
            
            <Tooltip content={<CustomTooltip />} cursor={{ fill: colors.cursorFill }} />
            
            <Legend 
              verticalAlign="top" 
              height={36}
              iconType="circle"
              wrapperStyle={{ fontSize: 12, color: colors.legendText, paddingBottom: '10px' }}
            />
            
            <Line
              type="monotone"
              dataKey="customers"
              name="New Customers"
              stroke={colors.linePrimary}
              strokeWidth={3}
              dot={{
                fill: colors.dotFill,
                stroke: colors.dotStroke,
                strokeWidth: 2,
                r: 4,
              }}
              activeDot={{
                fill: colors.linePrimary,
                stroke: colors.dotStroke,
                strokeWidth: 2,
                r: 6,
              }}
              fill="url(#customerGradient)"
              animationDuration={1500}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>

      

     
    </div>
  );
};

export default CustomerGrowth;