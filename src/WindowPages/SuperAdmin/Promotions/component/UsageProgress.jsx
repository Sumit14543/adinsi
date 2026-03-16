import React from 'react';
import Card from '../../../StoreAdmin/DeliveryPartners/components/Card';

const UsageProgress = () => {
  const used = 456;
  const total = 1000;
  const percentage = (used / total) * 100;
  const remaining = total - used;

  return (
    <Card title="Usage Progress">
      <div className="space-y-2">
        {/* Top row: used count and percentage */}
        <div className="flex justify-between items-center mt-3">
          <span className="text-sm text-[#6B7280]">
            {used} of {total} used
          </span>
          <span className="text-sm font-inter font-medium text-gray-900">
            {percentage.toFixed(1)}%
          </span>
        </div>

        {/* Progress bar */}
        <div className="w-full bg-[#F3F4F6] rounded-full h-2.5">
          <div
            className="bg-[#00A63E] h-2.5 rounded-full"
            style={{ width: `${percentage}%` }}
          ></div>
        </div>

        {/* Remaining count */}
        <div className="text-xs font-inter text-[#9ca3af]">{remaining} remaining</div>
      </div>
    </Card>
  );
};

export default UsageProgress;