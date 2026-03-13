import React from "react";
import { DownloadIcon } from "../../../assets/SvgIcons/SvgIcons";
import BackButton from "../../../components/DeshBoardComponents/BackButton";
import Title from "../../../components/DeshBoardComponents/common/Title";
import DataTable from "../../../components/DeshBoardComponents/DataTable";
import { Eye } from "lucide-react";

const StoreComplianceDetails = () => {

  const tableData = [
    {
      type: "GST Certificate",
      number: "29AABCU9603R1ZM",
      issue: "2023-04-01",
      expiry: "2099-12-31",
      status: "Valid",
      updated: "2099-12-31"
    },
    {
      type: "FSSAI License",
      number: "11521999000123",
      issue: "2023-06-15",
      expiry: "2099-12-31",
      status: "Expired",
      updated: "2099-12-31"
    },
    {
      type: "Trade License",
      number: "TL/BLR/2023/12345",
      issue: "2024-01-01",
      expiry: "2099-12-31",
      status: "Valid",
      updated: "2099-12-31"
    },
    {
      type: "Fire Safety",
      number: "29AABCU9603R1ZM",
      issue: "2024-01-20",
      expiry: "2099-12-31",
      status: "Expiring Soon",
      updated: "2099-12-31"
    }
  ];

  const columns = [
    {
      header: "DOCUMENT TYPE",
      accessor: "type",
      cell: (row) => (
        <span className="bg-blue-100 text-blue-600 px-3 py-1 rounded-full text-sm">
          {row.type}
        </span>
      )
    },
    { header: "DOCUMENT NUMBER", accessor: "number" },
    { header: "ISSUE DATE", accessor: "issue" },
    { header: "EXPIRY DATE", accessor: "expiry" },

    {
      header: "STATUS",
      accessor: "status",
      cell: (row) => {
        const statusStyles = {
          Valid: "bg-green-100 text-green-600",
          Expired: "bg-red-100 text-red-600",
          "Expiring Soon": "bg-yellow-100 text-yellow-600"
        };

        return (
          <span
            className={`px-3 py-1 rounded-full text-sm ${statusStyles[row.status]}`}
          >
            {row.status}
          </span>
        );
      }
    },

    { header: "LAST UPDATED", accessor: "updated" },

    {
      header: "ACTIONS",
      accessor: "actions",
      cell: () => (
        <div className="flex gap-3">
          <Eye className="cursor-pointer text-dark " />
          <DownloadIcon width={16} stroke={'#000'} className="cursor-pointer" />
        </div>
      )
    }
  ];

  return (
    <div className="p-6 bg-[#F5F6FA] min-h-screen">

      {/* Header */}
      <div className="flex items-center gap-4 mb-6">
        <BackButton />

        <Title
          title="Koramangala Store"
          des="Koramangala 4th Block - Compliance Documents"
        />
      </div>

      {/* Stats */}
      <div className="grid grid-cols-5 gap-4 mb-6">

        <div className="bg-white p-5 border rounded-xl">
          <p className="text-2xl font-semibold">5</p>
          <p className="text-gray-500 text-sm">Total Documents</p>
        </div>

        <div className="bg-white p-5 border rounded-xl">
          <p className="text-2xl font-semibold">3</p>
          <p className="text-gray-500 text-sm">Valid</p>
        </div>

        <div className="bg-white p-5 border rounded-xl">
          <p className="text-2xl font-semibold">1</p>
          <p className="text-gray-500 text-sm">Expiring Soon</p>
        </div>

        <div className="bg-white p-5 border rounded-xl">
          <p className="text-2xl font-semibold">1</p>
          <p className="text-gray-500 text-sm">Expired</p>
        </div>

        <div className="bg-white p-5 border rounded-xl">
          <p className="text-2xl font-semibold">70%</p>
          <p className="text-gray-500 text-sm">Compliance Score</p>
        </div>

      </div>

      {/* Data Table */}
      <div className="bg-white rounded-xl ">
        <DataTable columns={columns} data={tableData} />
      </div>

    </div>
  );
};

export default StoreComplianceDetails;