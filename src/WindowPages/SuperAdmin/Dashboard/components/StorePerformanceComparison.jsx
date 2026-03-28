import React from 'react';
import { StarIcon } from '../../../../assets/SvgIcons/SvgIcons';

const StorePerformanceComparison = () => {
  // Color variables for easy customization
  const colors = {
    // Card colors
    cardBg: '#FFFFFF',
    cardBorder: '#E5E7EB',
    
    // Text colors
    title: '#1F2937',
    subtitle: '#6B7280',
    tableHeader: '#374151',
    tableText: '#4B5563',
    tableRowHover: '#F9FAFB',
    
    // Status colors
    ratingHigh: '#10B981',
    ratingMedium: '#F59E0B',
    ratingLow: '#EF4444',
    
    // Rank colors
    gold: '#F59E0B',
    silver: '#9CA3AF',
    bronze: '#CD7F32',
    
    // Revenue text
    revenue: '#059669',
    
    // Border colors
    border: '#E5E7EB',
  };

  // Store performance data
  const storeData = [
    {
      rank: 1,
      store: 'Koramangala 5th Block',
      orders: 234,
      revenue: 72300,
      rating: 4.8,
      deliveryTime: 24,
      conversion: 78,
    },
    {
      rank: 2,
      store: 'HSR Layout Sector 2',
      orders: 189,
      revenue: 58900,
      rating: 4.5,
      deliveryTime: 26,
      conversion: 78,
    },
    {
      rank: 3,
      store: 'Jayanagar 4th Block',
      orders: 156,
      revenue: 45600,
      rating: 4.6,
      deliveryTime: 28,
      conversion: 78,
    },
    
  ];

  // Format currency
  const formatCurrency = (value) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(value);
  };

  // Format number with commas
  const formatNumber = (value) => {
    return new Intl.NumberFormat('en-IN').format(value);
  };

  // Get rating color
  const getRatingColor = (rating) => {
    if (rating >= 4.5) return colors.ratingHigh;
    if (rating >= 4.0) return colors.ratingMedium;
    return colors.ratingLow;
  };

  // Get rank badge
  const getRankBadge = (rank) => {
    switch(rank) {
      case 1:
        return (
          <div className="w-8 h-8 bg-[#FEF9C3] rounded-full flex items-center justify-center font-bold text-[#854D0E]" 
               >
            1
          </div>
        );
      case 2:
        return (
          <div className="w-8 h-8 bg-[#F3F4F6] rounded-full flex items-center justify-center font-bold text-[#1F2937]" 
               >
            2
          </div>
        );
      case 3:
        return (
          <div className="w-8 h-8 bg-[#FFEDD5] rounded-full flex items-center justify-center font-bold text-[#9A3412]" 
               >
            3
          </div>
        );
      default:
        return (
          <div className="w-8 h-8 rounded-full flex items-center justify-center font-semibold" 
               style={{ backgroundColor: '#F3F4F6', color: colors.tableText }}>
            {rank}
          </div>
        );
    }
  };

  // Get rating stars
  const getRatingStars = (rating) => {
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 >= 0.5;
    const stars = [];
    
    for (let i = 0; i < fullStars; i++) {
      stars.push('★');
    }
    if (hasHalfStar) {
      stars.push('½');
    }
    
    return (
      <span className="flex items-center gap-0.5">
        {stars.map((star, index) => (
          <span key={index} style={{ color: getRatingColor(rating) }}>{star}</span>
        ))}
        <span className="ml-1 font-semibold" style={{ color: colors.tableText }}>
          {rating.toFixed(1)}
        </span>
      </span>
    );
  };

  // Calculate totals
  const totalOrders = storeData.reduce((sum, store) => sum + store.orders, 0);
  const totalRevenue = storeData.reduce((sum, store) => sum + store.revenue, 0);
  const avgRating = (storeData.reduce((sum, store) => sum + store.rating, 0) / storeData.length).toFixed(1);
  const avgDelivery = Math.round(storeData.reduce((sum, store) => sum + store.deliveryTime, 0) / storeData.length);

  return (
    <div className="rounded-xl shadow-lg mt-4 pb-3 overflow-hidde bg-white" s>
      {/* Header */}
      <div className="p-6 " >
        <div className="flex justify-between items-center">
          <div>
            <h2 className="text-2xl font-bold" style={{ color: colors.title }}>Store Performance Comparison</h2>
          </div>
       
        </div>
      </div>

      {/* Table */}
      <div className="overflow-x-auto m-4 ">
        <table className="w-full">
          <thead style={{ backgroundColor: '#fff' }}>
            <tr>
              <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider" style={{ color: colors.tableHeader }}>
                Rank
              </th>
              <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider" style={{ color: colors.tableHeader }}>
                Store
              </th>
              <th className="px-6 py-4 text-right text-xs font-semibold uppercase tracking-wider" style={{ color: colors.tableHeader }}>
                Orders
              </th>
              <th className="px-6 py-4 text-right text-xs font-semibold uppercase tracking-wider" style={{ color: colors.tableHeader }}>
                Revenue
              </th>
              <th className="px-6 py-4 text-center text-xs font-semibold uppercase tracking-wider" style={{ color: colors.tableHeader }}>
                Avg Rating
              </th>
              <th className="px-6 py-4 text-center text-xs font-semibold uppercase tracking-wider" style={{ color: colors.tableHeader }}>
                Avg Delivery
              </th>
              <th className="px-6 py-4 text-right text-xs font-semibold uppercase tracking-wider" style={{ color: colors.tableHeader }}>
                Conversion
              </th>
            </tr>
          </thead>
          <tbody>
            {storeData.map((store, index) => (
              <tr 
                key={store.rank}
                className="hover:transition-colors duration-150 bg-white"
               
              >
                <td className="px-6 py-4 whitespace-nowrap">
                  {getRankBadge(store.rank)}
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className="font-medium" style={{ color: colors.tableText }}>{store.store}</span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-right">
                  <span className="font-semibold" style={{ color: colors.tableText }}>{formatNumber(store.orders)}</span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-right">
                  <span className="font-semibold" style={{ color: colors.tableText }}>{formatCurrency(store.revenue)}</span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-center">
                  <div className="flex items-center justify-center gap-1">
                    <StarIcon fill={'yellow'} width={20} height={20}/>
                    {store.rating}
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-center">
                  <span style={{ color: colors.tableText }}>{store.deliveryTime} min</span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-right">
                  <div className="flex items-center justify-end gap-2">
                    <div className="w-16 bg-gray-200 rounded-full h-2 overflow-hidden">
                      <div 
                        className="h-full rounded-full transition-all duration-500"
                        style={{ width: `${store.conversion}%`, backgroundColor: colors.revenue }}
                      />
                    </div>
                    <span className="font-semibold" style={{ color: colors.tableText }}>{store.conversion}%</span>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

    
    </div>
  );
};

export default StorePerformanceComparison;