import React, { useState } from 'react';
import { Loader2, HardDriveIcon } from 'lucide-react';
import { CardIcon, ClockIcon, EmailIcon, GloabIcon, PhoneIcon, PlatFormIcon } from '../../../assets/SvgIcons/SvgIcons';
import { toast } from 'sonner';

const General = () => {
    const initialValues = {
        platformName: 'Fresh Basket',
        tagline: 'Fresh groceries delivered in 30 minutes',
        supportEmail: 'support@freshbasket.com',
        supportPhone: '+91 1800 123 4567',
        currency: 'INR (₹)',
        timezone: 'Asia/Kolkata (IST)',
        language: 'English',
    };

    const [platformName, setPlatformName] = useState(initialValues.platformName);
    const [tagline, setTagline] = useState(initialValues.tagline);
    const [supportEmail, setSupportEmail] = useState(initialValues.supportEmail);
    const [supportPhone, setSupportPhone] = useState(initialValues.supportPhone);
    const [currency, setCurrency] = useState(initialValues.currency);
    const [timezone, setTimezone] = useState(initialValues.timezone);
    const [language, setLanguage] = useState(initialValues.language);
    const [loading, setLoading] = useState(false);

    const currencyOptions = [
        'INR (₹)', 'USD ($)', 'EUR (€)', 'GBP (£)', 'JPY (¥)', 'CAD (C$)', 'AUD (A$)',
    ];
    const timezoneOptions = [
        'Asia/Kolkata (IST)', 'America/New_York (EST)', 'America/Los_Angeles (PST)',
        'Europe/London (GMT)', 'Europe/Paris (CET)', 'Asia/Dubai (GST)',
        'Australia/Sydney (AEST)', 'Asia/Tokyo (JST)',
    ];
    const languageOptions = [
        'English', 'Spanish', 'French', 'German', 'Hindi', 'Chinese', 'Arabic', 'Portuguese',
    ];

    const validate = () => {
        if (!platformName.trim()) return 'Platform name is required';
        if (!tagline.trim()) return 'Tagline is required';
        if (!supportEmail.trim()) return 'Support email is required';
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(supportEmail)) return 'Please enter a valid email address';
        if (!supportPhone.trim()) return 'Support phone is required';
        return null;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        const error = validate();
        if (error) {
            toast.error(error);
            return;
        }

        setLoading(true);

        setTimeout(() => {
            toast.success('Settings saved successfully!');
            setPlatformName(initialValues.platformName);
            setTagline(initialValues.tagline);
            setSupportEmail(initialValues.supportEmail);
            setSupportPhone(initialValues.supportPhone);
            setCurrency(initialValues.currency);
            setTimezone(initialValues.timezone);
            setLanguage(initialValues.language);
            setLoading(false);
        }, 2000);
    };

    return (
        <div className="mx-auto p-6 bg-white border-2 border-bordrColor rounded-xl">
            <div className='flex items-start gap-2'>
                <PlatFormIcon className='mt-2' />
                <div>
                    <h2 className="text-2xl font-semibold text-gray-800">Platform Information</h2>
                    <p className="text-sm font-normal text-[#9B9B9B] mb-6">Basic platform configuration and branding</p>
                </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
                {/* Row 1: Platform Name and Tagline */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                        <label htmlFor="platformName" className="block text-sm font-medium text-gray-700">
                            Platform Name
                        </label>
                        <input
                            type="text"
                            id="platformName"
                            placeholder="Enter platform name"
                            value={platformName}
                            onChange={(e) => setPlatformName(e.target.value)}
                            disabled={loading}
                            className="mt-1 block w-full border placeholder-gray-400 border-gray-300 rounded-md py-2 px-3 focus:outline-none sm:text-sm disabled:opacity-50 disabled:cursor-not-allowed"
                        />
                    </div>
                    <div>
                        <label htmlFor="tagline" className="block text-sm font-medium text-gray-700">
                            Tagline
                        </label>
                        <input
                            type="text"
                            id="tagline"
                            placeholder="Enter tagline"
                            value={tagline}
                            onChange={(e) => setTagline(e.target.value)}
                            disabled={loading}
                            className="mt-1 block w-full border placeholder-gray-400 border-gray-300 rounded-md py-2 px-3 focus:outline-none sm:text-sm disabled:opacity-50 disabled:cursor-not-allowed"
                        />
                    </div>
                </div>

                {/* Row 2: Support Email and Support Phone */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                        <div className='flex items-center gap-2'>
                            <EmailIcon width={16} height={16} stroke={'#000'} />
                            <label htmlFor="supportEmail" className="block text-sm font-medium text-gray-700">
                                Support Email
                            </label>
                        </div>
                        <input
                            type="email"
                            id="supportEmail"
                            placeholder="Enter support email"
                            value={supportEmail}
                            onChange={(e) => setSupportEmail(e.target.value)}
                            disabled={loading}
                            className="mt-1 block w-full border placeholder-gray-400 border-gray-300 rounded-md py-2 px-3 focus:outline-none sm:text-sm disabled:opacity-50 disabled:cursor-not-allowed"
                        />
                    </div>
                    <div>
                        <div className='flex items-center gap-2'>
                            <PhoneIcon width={16} height={16} stroke={'#000'} />
                            <label htmlFor="supportPhone" className="block text-sm font-medium text-gray-700">
                                Support Phone
                            </label>
                        </div>
                        <input
                            type="tel"
                            id="supportPhone"
                            placeholder="Enter support phone"
                            value={supportPhone}
                            onChange={(e) => setSupportPhone(e.target.value)}
                            disabled={loading}
                            className="mt-1 block w-full border placeholder-gray-400 border-gray-300 rounded-md py-2 px-3 focus:outline-none sm:text-sm disabled:opacity-50 disabled:cursor-not-allowed"
                        />
                    </div>
                </div>

                {/* Row 3: Currency, Timezone, Language (Dropdowns) */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div>
                        <div className='flex items-center gap-2'>
                            <CardIcon width={16} height={16} stroke={'#000'} />
                            <label htmlFor="currency" className="block text-sm font-medium text-gray-700">
                                Default Currency
                            </label>
                        </div>
                        <select
                            id="currency"
                            value={currency}
                            onChange={(e) => setCurrency(e.target.value)}
                            disabled={loading}
                            className="mt-1 block w-full border border-gray-300 rounded-md py-2 px-3 focus:outline-none sm:text-sm bg-white disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            {currencyOptions.map((option) => (
                                <option key={option} value={option}>{option}</option>
                            ))}
                        </select>
                    </div>
                    <div>
                        <div className='flex items-center gap-2'>
                            <ClockIcon width={16} height={16} stroke={'#000'} />
                            <label htmlFor="timezone" className="block text-sm font-medium text-gray-700">
                                Timezone
                            </label>
                        </div>
                        <select
                            id="timezone"
                            value={timezone}
                            onChange={(e) => setTimezone(e.target.value)}
                            disabled={loading}
                            className="mt-1 block w-full border border-gray-300 rounded-md py-2 px-3 focus:outline-none sm:text-sm bg-white disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            {timezoneOptions.map((option) => (
                                <option key={option} value={option}>{option}</option>
                            ))}
                        </select>
                    </div>
                    <div>
                        <div className='flex items-center gap-2'>
                            <GloabIcon width={16} height={16} stroke={'#000'} />
                            <label htmlFor="language" className="block text-sm font-medium text-gray-700">
                                Default Language
                            </label>
                        </div>
                        <select
                            id="language"
                            value={language}
                            onChange={(e) => setLanguage(e.target.value)}
                            disabled={loading}
                            className="mt-1 block w-full border border-gray-300 rounded-md py-2 px-3 focus:outline-none sm:text-sm bg-white disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            {languageOptions.map((option) => (
                                <option key={option} value={option}>{option}</option>
                            ))}
                        </select>
                    </div>
                </div>

                {/* Save Button */}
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
            </form>
        </div>
    );
};

export default General;