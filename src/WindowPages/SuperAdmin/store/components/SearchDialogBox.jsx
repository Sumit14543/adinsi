import React, { useState, useEffect } from 'react';
import Dialog from '../../../../components/DeshBoardComponents/common/Dialog';

const SearchDialogBox = ({ isOpen, onClose, onConfirm, initialValues }) => {
  const [formData, setFormData] = useState({
    cs_code_name: '',
    cs_addr: '',
    user_name: '',
    mobile: '',
    email: '',
  });

  // Pre-populate with initial values if provided
  useEffect(() => {
    if (initialValues) {
      setFormData(initialValues);
    } else {
      setFormData({ cs_code_name: '', cs_addr: '', user_name: '', mobile: '', email: '' });
    }
  }, [initialValues, isOpen]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = () => {
    onConfirm(formData);
    onClose();
  };

  return (
    <Dialog size='lg' isOpen={isOpen} onClose={onClose} title="Advanced Filters">
      <div className="space-y-4 p-4">

        <div className='flex items-center gap-3'>
        <div className='w-full'>
          <label className="block text-sm font-medium text-gray-700">Store Name</label>
          <input
            type="text"
            name="cs_code_name"
            value={formData.cs_code_name}
            onChange={handleChange}
            className="mt-1 block w-full border border-gray-300  outline-none rounded-md  p-2"
            placeholder="Enter store name"
          />
        </div>
        <div className='w-full'>
          <label className="block text-sm font-medium text-gray-700">Username</label>
          <input
            type="text"
            name="user_name"
            value={formData.user_name}
            onChange={handleChange}
            className="mt-1 block w-full border border-gray-300 rounded-md outline-none p-2"
            placeholder="Enter username"
          />
        </div>

        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700">Store Address</label>
          <input
            type="text"
            name="cs_addr"
            value={formData.cs_addr}
            onChange={handleChange}
            
            className="mt-1 block w-full border border-gray-300 rounded-md outline-none p-2"
            placeholder="Enter address"
          />
        </div>


        <div className='flex items-center gap-3'>

          <div className='w-full'>
            <label className="block text-sm font-medium text-gray-700">Mobile</label>
            <input
              type="text"
              name="mobile"
              value={formData.mobile}
              onChange={handleChange}
              className="mt-1 block w-full border border-gray-300 rounded-md outline-none p-2"
              placeholder="Enter mobile number"
            />
          </div>

          <div className='w-full'>
            <label className="block text-sm font-medium text-gray-700">Email</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              className="mt-1 block w-full border border-gray-300 rounded-md outline-none  p-2"
              placeholder="Enter email"
            />
          </div>

        </div>
        <div className="flex justify-end gap-2 mt-4">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50 cursor-pointer"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={handleSubmit}
            className="px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 cursor-pointer"
          >
            Confirm
          </button>
        </div>
      </div>
    </Dialog>
  );
};

export default SearchDialogBox;