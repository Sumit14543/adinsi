import React, { useState } from 'react';
import { toast } from 'sonner';
import { HardDriveIcon, Loader2 } from 'lucide-react';

const Security = () => {
    // Initial values from the image
    const initialValues = {
        twoFactorEnabled: false,
        ipWhitelistEnabled: false,
        sessionTimeout: 60,
        maxLoginAttempts: 5,
        passwordExpiry: 90,
    };

    const [twoFactorEnabled, setTwoFactorEnabled] = useState(initialValues.twoFactorEnabled);
    const [ipWhitelistEnabled, setIpWhitelistEnabled] = useState(initialValues.ipWhitelistEnabled);
    const [sessionTimeout, setSessionTimeout] = useState(initialValues.sessionTimeout);
    const [maxLoginAttempts, setMaxLoginAttempts] = useState(initialValues.maxLoginAttempts);
    const [passwordExpiry, setPasswordExpiry] = useState(initialValues.passwordExpiry);
    const [loading, setLoading] = useState(false);

    // Validation
    const validate = () => {
        if (sessionTimeout < 1) return 'Session Timeout must be at least 1 minute';
        if (maxLoginAttempts < 1) return 'Max Login Attempts must be at least 1';
        if (passwordExpiry < 1) return 'Password Expiry must be at least 1 day';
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

        // Simulate API call
        setTimeout(() => {
            toast.success('Security settings saved successfully!');
            // Reset to initial values
            setTwoFactorEnabled(initialValues.twoFactorEnabled);
            setIpWhitelistEnabled(initialValues.ipWhitelistEnabled);
            setSessionTimeout(initialValues.sessionTimeout);
            setMaxLoginAttempts(initialValues.maxLoginAttempts);
            setPasswordExpiry(initialValues.passwordExpiry);
            setLoading(false);
        }, 2000);
    };

    // Reusable toggle component with disabled state
    const Toggle = ({ enabled, setEnabled, label, description }) => (
        <div className="flex items-center justify-between py-2">
            <div className="pr-4">
                <p className="font-medium">{label}</p>
                <p className="text-sm text-gray-500">{description}</p>
            </div>
            <button
                type="button"
                disabled={loading}
                className={`relative inline-flex h-6 w-11 flex-shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none  ${
                    enabled ? 'bg-[#00A63E]' : 'bg-gray-200'
                } ${loading ? 'opacity-50 cursor-not-allowed' : ''}`}
                role="switch"
                aria-checked={enabled}
                onClick={() => !loading && setEnabled(!enabled)}
            >
                <span
                    aria-hidden="true"
                    className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out ${
                        enabled ? 'translate-x-5' : 'translate-x-0'
                    }`}
                />
            </button>
        </div>
    );

    return (
        <form onSubmit={handleSubmit}>
            <div className=" mx-auto bg-white rounded-lg border border-gray-200 p-6">
                <h2 className="text-2xl font-bold mb-2">Security Configuration</h2>
                <p className="text-gray-600 mb-6">Configure security and access settings</p>

                {/* Toggle switches */}
                <div className="divide-y divide-gray-200 mb-6">
                    <Toggle
                        enabled={twoFactorEnabled}
                        setEnabled={setTwoFactorEnabled}
                        label="Two-Factor Authentication"
                        description="Require 2FA for all admin accounts"
                    />
                    <Toggle
                        enabled={ipWhitelistEnabled}
                        setEnabled={setIpWhitelistEnabled}
                        label="IP Whitelist"
                        description="Restrict admin access to specific IP addresses"
                    />
                </div>

                <hr className="my-4 text-gray-300" />

                {/* Numeric settings table */}
                <div className="mb-6">
                    <div className="grid grid-cols-3 gap-4 mb-2">
                        <div className="text-sm font-medium text-gray-700">Session Timeout (minutes)</div>
                        <div className="text-sm font-medium text-gray-700">Max Login Attempts</div>
                        <div className="text-sm font-medium text-gray-700">Password Expiry (days)</div>
                    </div>
                    <div className="grid grid-cols-3 gap-4">
                        <input
                            type="number"
                            placeholder="e.g., 60"
                            className="border border-gray-300 rounded-md p-2 w-full focus:outline-none  placeholder-gray-400 disabled:opacity-50 disabled:cursor-not-allowed"
                            value={sessionTimeout}
                            onChange={(e) => setSessionTimeout(parseInt(e.target.value) || 0)}
                            min="1"
                            disabled={loading}
                        />
                        <input
                            type="number"
                            placeholder="e.g., 5"
                            className="border border-gray-300 rounded-md p-2 w-full focus:outline-none  placeholder-gray-400 disabled:opacity-50 disabled:cursor-not-allowed"
                            value={maxLoginAttempts}
                            onChange={(e) => setMaxLoginAttempts(parseInt(e.target.value) || 0)}
                            min="1"
                            disabled={loading}
                        />
                        <input
                            type="number"
                            placeholder="e.g., 90"
                            className="border border-gray-300 rounded-md p-2 w-full focus:outline-none  placeholder-gray-400 disabled:opacity-50 disabled:cursor-not-allowed"
                            value={passwordExpiry}
                            onChange={(e) => setPasswordExpiry(parseInt(e.target.value) || 0)}
                            min="1"
                            disabled={loading}
                        />
                    </div>
                </div>

                {/* Save button */}
                <div className="flex justify-end">
                    <button
                        type="submit"
                        disabled={loading}
                        className="inline-flex items-center gap-2 justify-center py-2 px-6 border border-transparent text-sm font-medium rounded-md text-white bg-[#00A63E] hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        {loading ? (
                            <Loader2 width={16} height={16} className="animate-spin" stroke="#fff" />
                        ) : (
                            <HardDriveIcon width={16} height={16} stroke="#fff" />
                        )}
                        {loading ? 'Saving...' : 'Save Changes'}
                    </button>
                </div>
            </div>
        </form>
    );
};

export default Security;