// AssignPartnerModal.jsx
import React, { useState } from 'react';
import { UserIcon, StarIcon, PhoneIcon } from '../../assets/SvgIcons/SvgIcons';

const AssignPartnerModal = ({ partners, currentPartner, onAssign, onClose }) => {
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedPartner, setSelectedPartner] = useState(currentPartner);

    const filteredPartners = partners.filter(partner =>
        partner.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        partner.phone.includes(searchTerm)
    );

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-white rounded-2xl w-full max-w-2xl max-h-[80vh] overflow-hidden">
                {/* Header */}
                <div className="flex items-center justify-between p-6 border-b border-bordrColor">
                    <h2 className="font-inter font-semibold text-xl text-dark">
                        {currentPartner ? 'Reassign Delivery Partner' : 'Assign Delivery Partner'}
                    </h2>
                    <button 
                        onClick={onClose}
                        className="p-2 hover:bg-gray-100 rounded-full transition-colors"
                    >
                        <PhoneIcon width={20} height={20} />
                    </button>
                </div>

                {/* Search Bar */}
                <div className="p-4 border-b border-bordrColor">
                    <input
                        type="text"
                        placeholder="Search by name or phone..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="w-full px-4 py-2 border border-bordrColor rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                </div>

                {/* Partners List */}
                <div className="overflow-y-auto p-4 max-h-[400px]">
                    {filteredPartners.length > 0 ? (
                        <div className="space-y-3">
                            {filteredPartners.map(partner => (
                                <div
                                    key={partner.id}
                                    onClick={() => setSelectedPartner(partner)}
                                    className={`flex items-center gap-4 p-4 border rounded-xl cursor-pointer transition-all ${
                                        selectedPartner?.id === partner.id
                                            ? 'border-blue-500 bg-blue-50'
                                            : 'border-bordrColor hover:border-blue-300 hover:bg-gray-50'
                                    }`}
                                >
                                    <div className="w-12 h-12 rounded-full overflow-hidden bg-[#6789CE33]">
                                        {partner.image ? (
                                            <img 
                                                src={partner.image} 
                                                alt={partner.name}
                                                className="w-full h-full object-cover"
                                            />
                                        ) : (
                                            <UserIcon width={48} height={48} />
                                        )}
                                    </div>
                                    <div className="flex-1">
                                        <div className="flex items-center justify-between">
                                            <h3 className="font-inter font-medium text-dark text-[16px]">
                                                {partner.name}
                                            </h3>
                                            <div className="flex items-center gap-1">
                                                <StarIcon width={16} height={16} fill="#FBBF24" />
                                                <span className="text-sm text-[#7E6F67]">{partner.rating}</span>
                                            </div>
                                        </div>
                                        <p className="font-inter text-sm text-[#7E6F67]">{partner.phone}</p>
                                        <div className="flex items-center gap-3 mt-1">
                                            <span className="text-xs text-[#7E6F67]">{partner.vehicle}</span>
                                            <span className="text-xs text-[#7E6F67]">{partner.email}</span>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <div className="text-center py-8">
                            <p className="text-[#7E6F67]">No delivery partners found</p>
                        </div>
                    )}
                </div>

                {/* Footer */}
                <div className="flex items-center justify-end gap-3 p-6 border-t border-bordrColor">
                    <button
                        onClick={onClose}
                        className="px-6 py-2 border-2 border-bordrColor rounded-xl font-inter text-dark hover:bg-gray-50 transition-colors"
                    >
                        Cancel
                    </button>
                    <button
                        onClick={() => onAssign(selectedPartner)}
                        disabled={!selectedPartner}
                        className={`px-6 py-2 rounded-xl font-inter text-white transition-colors ${
                            selectedPartner
                                ? 'bg-blue-600 hover:bg-blue-700'
                                : 'bg-gray-400 cursor-not-allowed'
                        }`}
                    >
                        {currentPartner ? 'Reassign' : 'Assign'}
                    </button>
                </div>
            </div>
        </div>
    );
};

export default AssignPartnerModal;