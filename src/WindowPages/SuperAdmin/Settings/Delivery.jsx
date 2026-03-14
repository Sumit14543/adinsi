import { HardDriveIcon, Loader2 } from "lucide-react";
import React, { useState } from "react";
import { toast } from 'sonner';

const Delivery = () => {
    const initialValues = {
        defaultRadius: 5,
        maxOrdersPerSlot: 50,
        minOrderValue: 99,
        standardDeliveryFee: 25,
        freeDeliveryThreshold: 499,
        peakHourSurcharge: 10,
    };

    const [formData, setFormData] = useState(initialValues);
    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({
            ...prev,
            [name]: value === "" ? "" : parseFloat(value) || 0,
        }));
    };

    const validate = () => {
        const { defaultRadius, maxOrdersPerSlot, minOrderValue, standardDeliveryFee, freeDeliveryThreshold, peakHourSurcharge } = formData;
        if (!defaultRadius || defaultRadius < 0) return "Default Delivery Radius must be a positive number";
        if (!maxOrdersPerSlot || maxOrdersPerSlot < 1) return "Max Orders Per Slot must be at least 1";
        if (!minOrderValue || minOrderValue < 0) return "Minimum Order Value must be a positive number";
        if (!standardDeliveryFee || standardDeliveryFee < 0) return "Standard Delivery Fee must be a positive number";
        if (!freeDeliveryThreshold || freeDeliveryThreshold < 0) return "Free Delivery Threshold must be a positive number";
        if (!peakHourSurcharge || peakHourSurcharge < 0) return "Peak Hour Surcharge must be a positive number";
        return null;
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        const error = validate();
        if (error) {
            toast.error(error);
            return;
        }

        setLoading(true);

        // Simulate 2-second API call
        setTimeout(() => {
            toast.success("Delivery configuration saved successfully!");
            setFormData(initialValues); // reset to initial values
            setLoading(false);
        }, 2000);
    };

    return (
        <div className="mx-auto p-8 bg-white border-2 border-bordrColor rounded-xl ">
            <h1 className="text-3xl font-semibold text-gray-800 mb-1">
                Delivery Configuration
            </h1>
            <p className="text-gray-500 mb-6 pb-4 border-b border-gray-100">
                Configure delivery zones, fees, and limits
            </p>

            <form onSubmit={handleSubmit}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Column 1 */}
                    <div className="space-y-6">
                        {/* Default Delivery Radius */}
                        <div>
                            <label htmlFor="defaultRadius" className="block font-medium text-gray-700">
                                Default Delivery Radius (km)
                            </label>
                            <span className="text-sm text-gray-400 block mb-1">
                                Maximum distance for delivery from store
                            </span>
                            <input
                                type="number"
                                id="defaultRadius"
                                name="defaultRadius"
                                placeholder="e.g., 5"
                                value={formData.defaultRadius}
                                onChange={handleChange}
                                step="0.1"
                                min="0"
                                disabled={loading}
                                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none placeholder-gray-400 disabled:opacity-50 disabled:cursor-not-allowed"
                            />
                        </div>

                        {/* Minimum Order Value */}
                        <div>
                            <label htmlFor="minOrderValue" className="block font-medium text-gray-700">
                                Minimum Order Value (£)
                            </label>
                            <input
                                type="number"
                                id="minOrderValue"
                                name="minOrderValue"
                                placeholder="e.g., 99"
                                value={formData.minOrderValue}
                                onChange={handleChange}
                                step="0.01"
                                min="0"
                                disabled={loading}
                                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none placeholder-gray-400 disabled:opacity-50 disabled:cursor-not-allowed"
                            />
                        </div>

                        {/* Free Delivery Threshold */}
                        <div>
                            <label htmlFor="freeDeliveryThreshold" className="block font-medium text-gray-700">
                                Free Delivery Threshold (£)
                            </label>
                            <input
                                type="number"
                                id="freeDeliveryThreshold"
                                name="freeDeliveryThreshold"
                                placeholder="e.g., 499"
                                value={formData.freeDeliveryThreshold}
                                onChange={handleChange}
                                step="0.01"
                                min="0"
                                disabled={loading}
                                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none placeholder-gray-400 disabled:opacity-50 disabled:cursor-not-allowed"
                            />
                        </div>
                    </div>

                    {/* Column 2 */}
                    <div className="space-y-6">
                        {/* Max Orders Per Slot */}
                        <div>
                            <label htmlFor="maxOrdersPerSlot" className="block font-medium text-gray-700">
                                Max Orders Per Slot
                            </label>
                            <span className="text-sm text-gray-400 block mb-1">
                                Maximum orders per delivery time slot
                            </span>
                            <input
                                type="number"
                                id="maxOrdersPerSlot"
                                name="maxOrdersPerSlot"
                                placeholder="e.g., 50"
                                value={formData.maxOrdersPerSlot}
                                onChange={handleChange}
                                min="1"
                                disabled={loading}
                                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none placeholder-gray-400 disabled:opacity-50 disabled:cursor-not-allowed"
                            />
                        </div>

                        {/* Standard Delivery Fee */}
                        <div>
                            <label htmlFor="standardDeliveryFee" className="block font-medium text-gray-700">
                                Standard Delivery Fee (£)
                            </label>
                            <input
                                type="number"
                                id="standardDeliveryFee"
                                name="standardDeliveryFee"
                                placeholder="e.g., 25"
                                value={formData.standardDeliveryFee}
                                onChange={handleChange}
                                step="0.01"
                                min="0"
                                disabled={loading}
                                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none placeholder-gray-400 disabled:opacity-50 disabled:cursor-not-allowed"
                            />
                        </div>

                        {/* Peak Hour Surcharge */}
                        <div>
                            <label htmlFor="peakHourSurcharge" className="block font-medium text-gray-700">
                                Peak Hour Surcharge (£)
                            </label>
                            <input
                                type="number"
                                id="peakHourSurcharge"
                                name="peakHourSurcharge"
                                placeholder="e.g., 10"
                                value={formData.peakHourSurcharge}
                                onChange={handleChange}
                                step="0.01"
                                min="0"
                                disabled={loading}
                                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none placeholder-gray-400 disabled:opacity-50 disabled:cursor-not-allowed"
                            />
                        </div>
                    </div>
                </div>

                {/* Save Button */}
                <div className="flex justify-end mt-8">
                    <button
                        type="submit"
                        disabled={loading}
                        className="inline-flex items-center gap-2 justify-center py-2 px-6 border border-transparent text-sm font-medium rounded-md text-white bg-[#00A63E] hover:bg-green-700 focus:outline-none disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        {loading ? (
                            <Loader2 width={16} height={16} className="animate-spin" stroke="#fff" />
                        ) : (
                            <HardDriveIcon width={16} height={16} stroke={'#fff'} />
                        )}
                        {loading ? 'Saving...' : 'Save Changes'}
                    </button>
                </div>
            </form>
        </div>
    );
};

export default Delivery;