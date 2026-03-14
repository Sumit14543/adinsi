import React, { useState } from 'react';
import { toast } from 'sonner';
// import toast, { Toaster } from 'react-hot-toad'; // Note: correct import is 'react-hot-toast'
// If you haven't installed react-hot-toast, run: npm install react-hot-toast
// Then import the CSS in your root component or here: import 'react-hot-toast/dist/react-hot-toast.css';

const Notifications = () => {
  // Notification items grouped by section
  const notificationItems = {
    'order-confirmation-email': {
      section: 'customer-email',
      label: 'Order Confirmation',
      description: 'Send email when order is placed',
    },
    'delivery-updates-email': {
      section: 'customer-email',
      label: 'Delivery Updates',
      description: 'Send email for delivery status changes',
    },
    'promotional-email': {
      section: 'customer-email',
      label: 'Promotional Emails',
      description: 'Send promotional offers and discounts',
    },
    'order-confirmation-sms': {
      section: 'customer-sms',
      label: 'Order Confirmation SMS',
      description: 'Send SMS when order is placed',
    },
    'delivery-updates-sms': {
      section: 'customer-sms',
      label: 'Delivery Updates SMS',
      description: 'Send SMS for delivery status changes',
    },
    'promotional-sms': {
      section: 'customer-sms',
      label: 'Promotional SMS',
      description: 'Send promotional offers via SMS',
    },
    'new-order-alerts': {
      section: 'admin',
      label: 'New Order Alerts',
      description: 'Push notification for new orders',
    },
    'low-stock-alerts': {
      section: 'admin',
      label: 'Low Stock Alerts',
      description: 'Alert when inventory is running low',
    },
    'compliance-alerts': {
      section: 'admin',
      label: 'Compliance Alerts',
      description: 'Alert for expiring documents',
    },
    'daily-digest-email': {
      section: 'admin',
      label: 'Daily Digest Email',
      description: 'Daily summary of orders and performance',
    },
    'weekly-report-email': {
      section: 'admin',
      label: 'Weekly Report Email',
      description: 'Weekly analytics and insights report',
    },
  };

  // Initialize all toggles as 'off' (false)
  const initialToggleState = Object.keys(notificationItems).reduce(
    (acc, id) => ({ ...acc, [id]: false }),
    {}
  );
  const [toggleState, setToggleState] = useState(initialToggleState);

  // Loading states for each card's save button
  const [customerLoading, setCustomerLoading] = useState(false);
  const [adminLoading, setAdminLoading] = useState(false);

  const handleToggle = (id) => (e) => {
    setToggleState((prev) => ({ ...prev, [id]: e.target.checked }));
  };

  // Group items for rendering
  const customerEmailItems = Object.entries(notificationItems).filter(
    ([_, item]) => item.section === 'customer-email'
  );
  const customerSmsItems = Object.entries(notificationItems).filter(
    ([_, item]) => item.section === 'customer-sms'
  );
  const adminItems = Object.entries(notificationItems).filter(
    ([_, item]) => item.section === 'admin'
  );

  // Reusable toggle switch component
  const ToggleSwitch = ({ checked, onChange }) => (
    <label className="relative inline-flex items-center cursor-pointer">
      <input
        type="checkbox"
        checked={checked}
        onChange={onChange}
        className="sr-only peer"
      />
      <div className="w-11 h-6 bg-gray-300 rounded-full peer peer-checked:bg-[#00A63E] transition-colors"></div>
      <div className="absolute left-0.5 top-0.5 w-5 h-5 bg-white rounded-full transition-transform peer-checked:translate-x-5"></div>
    </label>
  );

  // Save handler with 2-second loading and toast
  const handleSave = async (section) => {
    if (section === 'customer') {
      setCustomerLoading(true);
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 2000));
      setCustomerLoading(false);
      toast.success('Customer notification settings saved!');
    } else {
      setAdminLoading(true);
      await new Promise((resolve) => setTimeout(resolve, 2000));
      setAdminLoading(false);
      toast.success('Admin notification settings saved!');
    }
  };

  return (
    <div className=" mx-auto space-y-8">
      {/* Toast container – renders notifications */}
      {/* <Toaster position="top-right" reverseOrder={false} /> */}

      {/* Customer Notifications Card */}
      <div className="bg-white rounded-2xl border-2 border-bordrColor p-8">
        <h1 className="text-2xl font-semibold text-gray-900 mb-1">
          Customer Notifications
        </h1>
        <p className="text-sm text-gray-500 mb-6">
          Configure notifications sent to customers
        </p>

        {/* Email Notifications */}
        <section className="mb-8">
          <h2 className="text-lg font-semibold text-gray-800 border-b border-gray-200 pb-2 mb-3">
            Email Notifications
          </h2>
          <ul className="divide-y divide-gray-100">
            {customerEmailItems.map(([id, item]) => (
              <li key={id} className="flex justify-between items-center py-3">
                <div>
                  <strong className="block text-gray-800">{item.label}</strong>
                  <p className="text-sm text-gray-500">{item.description}</p>
                </div>
                <ToggleSwitch
                  checked={toggleState[id]}
                  onChange={handleToggle(id)}
                />
              </li>
            ))}
          </ul>
        </section>

        {/* SMS Notifications */}
        <section className="mb-8">
          <h2 className="text-lg font-semibold text-gray-800 border-b border-gray-200 pb-2 mb-3">
            SMS Notifications
          </h2>
          <ul className="divide-y divide-gray-100">
            {customerSmsItems.map(([id, item]) => (
              <li key={id} className="flex justify-between items-center py-3">
                <div>
                  <strong className="block text-gray-800">{item.label}</strong>
                  <p className="text-sm text-gray-500">{item.description}</p>
                </div>
                <ToggleSwitch
                  checked={toggleState[id]}
                  onChange={handleToggle(id)}
                />
              </li>
            ))}
          </ul>
        </section>

        {/* Save Changes Button for Customer Card */}
        <div className="flex justify-end">
          <button
            type="button"
            onClick={() => handleSave('customer')}
            disabled={customerLoading}
            className="inline-flex items-center gap-2 justify-center py-2 px-6 border border-transparent text-sm font-medium rounded-md text-white bg-[#00A63E] hover:bg-green-700 focus:outline-none disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {customerLoading ? (
              <>
                <svg
                  className="animate-spin h-4 w-4 text-white"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                >
                  <circle
                    className="opacity-25"
                    cx="12"
                    cy="12"
                    r="10"
                    stroke="currentColor"
                    strokeWidth="4"
                  ></circle>
                  <path
                    className="opacity-75"
                    fill="currentColor"
                    d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                  ></path>
                </svg>
                Saving...
              </>
            ) : (
              <>
                {/* Hard drive icon SVG */}
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="text-white"
                >
                  <path d="M21 16v2a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-2" />
                  <path d="M3 10h18" />
                  <path d="M12 3v7" />
                  <line x1="9" y1="7" x2="15" y2="7" />
                </svg>
                Save Changes
              </>
            )}
          </button>
        </div>
      </div>

      {/* Admin Notifications Card */}
      <div className="bg-white rounded-2xl border-2 border-bordrColor p-8">
        <h1 className="text-2xl font-semibold text-gray-900 mb-1">
          Admin Notifications
        </h1>
        <p className="text-sm text-gray-500 mb-6">
          Configure notifications for store admins and super admins
        </p>

        <section className="mb-8">
          <ul className="divide-y divide-gray-100">
            {adminItems.map(([id, item]) => (
              <li key={id} className="flex justify-between items-center py-3">
                <div>
                  <strong className="block text-gray-800">{item.label}</strong>
                  <p className="text-sm text-gray-500">{item.description}</p>
                </div>
                <ToggleSwitch
                  checked={toggleState[id]}
                  onChange={handleToggle(id)}
                />
              </li>
            ))}
          </ul>
        </section>

        {/* Save Changes Button for Admin Card */}
        <div className="flex justify-end">
          <button
            type="button"
            onClick={() => handleSave('admin')}
            disabled={adminLoading}
            className="inline-flex items-center gap-2 justify-center py-2 px-6 border border-transparent text-sm font-medium rounded-md text-white bg-[#00A63E] hover:bg-green-700 focus:outline-none disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {adminLoading ? (
              <>
                <svg
                  className="animate-spin h-4 w-4 text-white"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                >
                  <circle
                    className="opacity-25"
                    cx="12"
                    cy="12"
                    r="10"
                    stroke="currentColor"
                    strokeWidth="4"
                  ></circle>
                  <path
                    className="opacity-75"
                    fill="currentColor"
                    d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                  ></path>
                </svg>
                Saving...
              </>
            ) : (
              <>
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="text-white"
                >
                  <path d="M21 16v2a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-2" />
                  <path d="M3 10h18" />
                  <path d="M12 3v7" />
                  <line x1="9" y1="7" x2="15" y2="7" />
                </svg>
                Save Changes
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};

export default Notifications;