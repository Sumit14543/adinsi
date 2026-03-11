import React from 'react'
import Card from '../../../StoreAdmin/DeliveryPartners/components/Card'

const DailyOrders = () => {
    const ordersData = [
        { date: '8 Jan', value: 4609 },
        { date: '9 Jan', value: 540 },
        { date: '10 Jan', value: 490 },
        { date: '11 Jan', value: 610 },
        { date: '12 Jan', value: 580 },
        { date: '13 Jan', value: 740 },
        { date: '14 Jan', value: 750 }
    ]

    // Find max value for scaling the bars
    const maxValue = Math.max(...ordersData.map(item => item.value))

    return (
        <Card title={'Daily Orders'}>
            <div className="daily-orders-container">
                <div className="bars-container">
                    {ordersData.map((order, index) => (
                        <div key={index} className="bar-item">
                            <div className="bar-label">{order.date}</div>
                            <div 
                                className="bar"
                                style={{
                                    height: '100px',
                                    width: `${(order.value / maxValue) * 100}%`,
                                    backgroundColor: '#4CAF50',
                                    marginBottom: '5px'
                                }}
                            >
                                <span className="bar-value">{order.value.toLocaleString()}</span>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
            
            <style jsx>{`
                .daily-orders-container {
                    padding: 15px;
                }
                .orders-table {
                    width: 100%;
                    border-collapse: collapse;
                }
                .orders-table th,
                .orders-table td {
                    padding: 8px;
                    text-align: left;
                    border-bottom: 1px solid #ddd;
                }
                .orders-table th {
                    background-color: #f5f5f5;
                    font-weight: 600;
                }
                .bars-container {
                    display: flex;
                    flex-direction: column;
                    gap: 10px;
                }
                .bar-item {
                    display: flex;
                    flex-direction: column;
                }
                .bar-label {
                    font-size: 12px;
                    margin-bottom: 2px;
                }
                .bar {
                    position: relative;
                    min-width: 30px;
                    border-radius: 4px;
                    transition: width 0.3s ease;
                }
                .bar-value {
                    position: absolute;
                    left: 105%;
                    white-space: nowrap;
                    font-size: 12px;
                    color: #666;
                }
            `}</style>
        </Card>
    )
}

export default DailyOrders