import React, { useState, useEffect, useRef } from 'react';
import Dialog from '../../../components/DeshBoardComponents/common/Dialog';

const RequestPO = ({ isOpen, onClose, product, onSubmit, showToast }) => {
  const [quantity, setQuantity] = useState(50);
  const [loading, setLoading] = useState(false);
  const timeoutRef = useRef(null);

  // Reset quantity when product changes (dialog opens for a new product)
  useEffect(() => {
    if (product) {
      setQuantity(50);
    }
  }, [product]);

  // Cleanup timeout on unmount
  useEffect(() => {
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  const handleClose = () => {
    // Cancel any pending timeout
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
      timeoutRef.current = null;
    }
    setLoading(false);
    onClose();
  };

  const handleSubmit = () => {
    if (loading) return; // prevent double click

    setLoading(true);

    // Simulate 2-second loading
    timeoutRef.current = setTimeout(() => {
      // Call the parent's onSubmit callback
      onSubmit(product, quantity);

      // Show toast (if provided)
      if (showToast) {
        showToast(`PO requested for ${product.product} (${quantity} ${product.unit})`);
      } else {
        // Fallback: alert or console
        console.log('PO requested:', product.product, quantity);
      }

      // Close dialog
      handleClose(); // this also clears timeout and sets loading false

      // Note: handleClose sets loading false, but we also need to clear timeout.
      // handleClose already clears timeout, so we can call it.
    }, 2000);
  };

  // Don't render anything if no product is selected
  if (!product) return null;

  return (
    <Dialog
      isOpen={isOpen}
      onClose={handleClose}
      title="Request PO"
      size="sm"
      footer={
        <div className="flex justify-end gap-2">
          <button
            onClick={handleClose}
            disabled={loading}
            className="px-4 py-3 border border-bordrColor text-sm font-medium text-gray-700 bg-gray-100 rounded-lg hover:bg-gray-200 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Cancel
          </button>
          <button
            onClick={handleSubmit}
            disabled={loading}
            className="px-8 py-3 text-sm font-medium text-white bg-green-600 rounded-lg hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
          >
            {loading && (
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
            )}
            {loading ? 'Requesting...' : 'Request'}
          </button>
        </div>
      }
    >
      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Product
          </label>
          <div className="p-2 bg-gray-50 border border-gray-200 rounded-lg text-gray-900">
            {product.product}
          </div>
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Restock Quantity
          </label>
          <div className="flex items-center">
            <input
              type="number"
              min="1"
              value={quantity}
              onChange={(e) => setQuantity(parseInt(e.target.value) || 1)}
              disabled={loading}
              className="p-2 w-full border border-gray-300 rounded-l-lg focus:outline-none focus:ring-2 focus:ring-green-500 disabled:bg-gray-100"
            />
            <span className="text-gray-700 border p-2 border-gray-300 rounded-r-lg border-l-0 px-5 bg-gray-50">
              {product.unit}
            </span>
          </div>
        </div>
      </div>
    </Dialog>
  );
};

export default RequestPO;