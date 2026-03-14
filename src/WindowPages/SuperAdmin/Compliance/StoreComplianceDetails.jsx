import React, { useState } from "react";
import BackButton from "../../../components/DeshBoardComponents/BackButton";
import Title from "../../../components/DeshBoardComponents/common/Title";
import DataTable from "../../../components/DeshBoardComponents/DataTable";
import {
  CheckCircleIcon,
  ClockIcon,
  CrossCircleIcon,
  FileIcon,
  PercentageIcon,
  AlertIcon,
  CrossCeircleIcon,
  EditIcon,
  DownloadIcon,
  DusterbeenIcon,
} from "../../../assets/SvgIcons/SvgIcons";
import { Eye, MoreHorizontal } from "lucide-react";
import { toast } from "sonner";

const StoreComplianceDetails = () => {
  const [openDropdownId, setOpenDropdownId] = useState(null);

  // Raw data (would come from API)
  const rawData = [
    { id: 1, type: "GST Certificate", number: "29AABCU9603R1ZM", issue: "2023-04-01", expiry: "2025-12-31", updated: "2025-01-15" },
    { id: 2, type: "FSSAI License", number: "11521999000123", issue: "2023-06-15", expiry: "2024-06-14", updated: "2024-05-20" },
    { id: 3, type: "Trade License", number: "TL/BLR/2023/12345", issue: "2024-01-01", expiry: "2025-01-01", updated: "2024-12-01" },
    { id: 4, type: "Fire Safety", number: "29AABCU9603R1ZM", issue: "2024-01-20", expiry: "2025-02-01", updated: "2025-01-10" },
    { id: 5, type: "Pollution Certificate", number: "PCB/2024/789", issue: "2024-03-10", expiry: "2025-03-09", updated: "2025-02-28" },
  ];

  const getStatus = (expiryDate) => {
    const today = new Date();
    const expiry = new Date(expiryDate);
    const diffDays = Math.ceil((expiry - today) / (1000 * 60 * 60 * 24));

    if (diffDays < 0) return { label: "Expired", type: "expired" };
    if (diffDays <= 30) return { label: "Expiring Soon", type: "warning" };
    return { label: "Valid", type: "valid" };
  };

  const tableData = rawData.map((item) => {
    const status = getStatus(item.expiry);
    return {
      ...item,
      status: status.label,
      statusType: status.type,
    };
  });

  const stats = {
    total: tableData.length,
    valid: tableData.filter((d) => d.statusType === "valid").length,
    expiringSoon: tableData.filter((d) => d.statusType === "warning").length,
    expired: tableData.filter((d) => d.statusType === "expired").length,
    score: Math.round(
      (tableData.filter((d) => d.statusType !== "expired").length / tableData.length) * 100
    ),
  };

  // Handlers for dropdown actions
  const handleViewDetails = (doc) => {
    toast.info(`Viewing ${doc.type}`);
    setOpenDropdownId(null);
  };

  const handleDownload = (doc) => {
    toast.success(`Downloading ${doc.type}`);
    setOpenDropdownId(null);
  };

  const handleEdit = (doc) => {
    toast.info(`Editing ${doc.type}`);
    setOpenDropdownId(null);
  };

  const handleDelete = (doc) => {
    toast.error(`Deleting ${doc.type}`);
    setOpenDropdownId(null);
  };

  const handleMoreActions = (id) => {
    setOpenDropdownId(openDropdownId === id ? null : id);
  };

  // Helper: document type badge
  const getDocumentTypeBadge = (type) => {
    const baseClasses = "px-3 py-1.5 text-xs font-medium rounded-full border";
    switch (type) {
      case "GST Certificate":
        return <span className={`${baseClasses} bg-[#E0F2FE] text-[#0369A1] border-[#b7e2f9]`}>GST Certificate</span>;
      case "FSSAI License":
        return <span className={`${baseClasses} bg-[#DCFCE7] text-[#15803D] border-[#BBF7D0]`}>FSSAI License</span>;
      case "Trade License":
        return <span className={`${baseClasses} bg-[#F3E8FF] text-[#7E22CE] border-[#E9D5FF]`}>Trade License</span>;
      case "Fire Safety":
        return <span className={`${baseClasses} bg-[#FFEDD5] text-[#C2410C] border-[#FED7AA]`}>Fire Safety</span>;
      case "Pollution Certificate":
        return <span className={`${baseClasses} bg-[#CCFBF1] text-[#0F766E] border-[#99F6E4]`}>Pollution Certificate</span>;
      default:
        return <span className={`${baseClasses} bg-gray-100 text-gray-800 border-gray-200`}>{type}</span>;
    }
  };

  // Helper: status badge with icon
  const getStatusBadge = (status, statusType) => {
    const baseClasses = "px-3 py-1.5 text-xs font-medium rounded-full border inline-flex items-center gap-2";
    switch (statusType) {
      case "valid":
        return (
          <span className={`${baseClasses} bg-green-50 text-green-700 border-green-200`}>
            <CheckCircleIcon width={16} height={16} stroke="#15803D" />
            Valid
          </span>
        );
      case "expired":
        return (
          <span className={`${baseClasses} bg-red-50 text-red-700 border-red-200`}>
            <CrossCeircleIcon width={16} height={16} stroke="#B91C1C" />
            Expired
          </span>
        );
      case "warning":
        return (
          <span className={`${baseClasses} bg-yellow-50 text-yellow-700 border-yellow-200`}>
            <AlertIcon width={16} height={16} stroke="#A16207" />
            Expiring Soon
          </span>
        );
      default:
        return (
          <span className={`${baseClasses} bg-gray-100 text-gray-800 border-gray-200`}>
            {status}
          </span>
        );
    }
  };

  const columns = [
    {
      header: "DOCUMENT TYPE",
      accessor: "type",
      render: (row) => getDocumentTypeBadge(row.type),
    },
    { header: "DOCUMENT NUMBER", accessor: "number" },
    { header: "ISSUE DATE", accessor: "issue" },
    { header: "EXPIRY DATE", accessor: "expiry" },
    {
      header: "STATUS",
      accessor: "status",
      render: (row) => getStatusBadge(row.status, row.statusType),
    },
    { header: "LAST UPDATED", accessor: "updated" },
    {
      header: "ACTIONS",
      accessor: "actions",
      render: (row) => (
        <div className="flex items-center justify-center">
          <div className="relative dropdown-container">
            <button
              onClick={() => handleMoreActions(row.id)}
              className="p-2 hover:bg-gray-100 rounded-lg transition-colors border border-gray-200"
              title="More actions"
            >
              <MoreHorizontal size={18} color="#4B5563" />
            </button>

            {openDropdownId === row.id && (
              <div className="absolute right-0 mt-1 w-48 bg-white rounded-lg shadow-lg border border-gray-200 py-1 z-50">
                <button
                  onClick={() => handleViewDetails(row)}
                  className="w-full px-4 py-2.5 text-sm text-gray-700 hover:bg-gray-50 flex items-center gap-3"
                >
                  <Eye size={18} color="#4B5563" />
                  <span>View Details</span>
                </button>
               
                <button
                  onClick={() => handleDownload(row)}
                  className="w-full px-4 py-2.5 text-sm text-gray-700 hover:bg-gray-50 flex items-center gap-3"
                >
                  <DownloadIcon width={18} height={18} stroke="#4B5563" />
                  <span>Download</span>
                </button>
                
               
              </div>
            )}
          </div>
        </div>
      ),
    },
  ];

  return (
    <div className="p-6 bg-[#F5F6FA] min-h-screen">
      <div className="flex items-center gap-4 mb-6">
        <BackButton />
        <Title
          title="Koramangala Store"
          des="Koramangala 4th Block - Compliance Documents"
        />
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-5 gap-4 mb-6">
        <div className="bg-white p-5 border-2 border-bordrColor rounded-xl">
          <div className="flex items-center justify-between">
            <p className="text-2xl font-semibold">{stats.total}</p>
            <FileIcon width={24} height={24} stroke="#3B82F6" />
          </div>
          <p className="text-gray-500 text-sm">Total Documents</p>
        </div>
        <div className="bg-white p-5 border-2 border-bordrColor rounded-xl">
          <div className="flex items-center justify-between">
            <p className="text-2xl font-semibold">{stats.valid}</p>
            <CheckCircleIcon width={24} height={24} stroke="#16A34A" />
          </div>
          <p className="text-gray-500 text-sm">Valid</p>
        </div>
        <div className="bg-white p-5 border-2 border-bordrColor rounded-xl">
          <div className="flex items-center justify-between">
            <p className="text-2xl font-semibold">{stats.expiringSoon}</p>
            <ClockIcon width={24} height={24} stroke="#D97706" />
          </div>
          <p className="text-gray-500 text-sm">Expiring Soon</p>
        </div>
        <div className="bg-white p-5 border-2 border-bordrColor rounded-xl">
          <div className="flex items-center justify-between">
            <p className="text-2xl font-semibold">{stats.expired}</p>
            <CrossCircleIcon width={24} height={24} stroke="#DC2626" />
          </div>
          <p className="text-gray-500 text-sm">Expired</p>
        </div>
        <div className="bg-white p-5 border-2 border-bordrColor rounded-xl">
          <div className="flex items-center justify-between">
            <p className="text-2xl font-semibold">{stats.score}%</p>
            <PercentageIcon width={24} height={24} stroke="#4B5563" />
          </div>
          <p className="text-gray-500 text-sm">Compliance Score</p>
        </div>
      </div>

      {/* Data Table */}
      <div className="bg-white rounded-xl">
        <DataTable columns={columns} data={tableData} />
      </div>
    </div>
  );
};

export default StoreComplianceDetails;