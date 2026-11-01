import React from 'react'
import Card from '../../DeliveryPartners/components/Card'

const QuickSummary = ({ batch, status, batchId }) => {
    return (
        <Card className="p-6">
            <h2 className="text-[20px] font-bold text-dark mb-4">Quick Summary</h2>

            <div className="space-y-3">
                <div className="flex flex-col pb-4 border-b border-bordrColor">
                    <span className="text-[#4A5565] font-normal text-xs">Batch ID</span>
                    <span className="font-bold text-[18px] mt-1  text-dark">{batchId}</span>
                </div>
                {status && (
                    <div className="flex relative flex-col pb-4 border-b border-bordrColor">
                        <span className="text-[#4A5565] font-normal text-xs">Status</span>

                        <span className={`self-start mt-1 border mt-2 px-3 py-1.5 rounded-lg text-xs font-medium inline-flex items-center gap-1 ${status.color}`}>
                            {status.icon}
                            {status.label}
                        </span>
                    </div>
                )}
                <div className="flex flex-col border-b border-bordrColor pb-4">
                    <span className="text-[#4A5565] font-normal text-xs">Current Quantity</span>
                    <span className="font-bold text-3xl mt-1 text-[#9810FA]">{batch.quantity} {batch.unit}</span>
                </div>
                <div className="flex flex-col">
                    <span className="text-[#4A5565] font-normal text-xs">Batch Number</span>
                    <span className="font-bold text-[16px] mt-1 font-Inconsolata text-dark">{batch.batchNumber}</span>
                </div>
            </div>
        </Card>
    )
}

export default QuickSummary