import React from "react";
import { AlertIcon, CalenderIcon, CheckCircleIcon, CheckCircleIcon2, ClipIcon, ClockIcon, CrossCeircleIcon, DownloadIcon, DusterbeenIcon, EditIcon, FileIcon, ProtectedIcon, StoreIcon, ZoomIcon, } from "../../../assets/SvgIcons/SvgIcons";
import BackButton from "../../../components/DeshBoardComponents/BackButton";
import Title from "../../../components/DeshBoardComponents/common/Title";
import HeaderButton from "../../../components/DeshBoardComponents/common/HeaderButton";
import { CheckCircle, CircleCheckBigIcon } from "lucide-react";
import GST_Certificate from '../../../../src/assets/images/gst-certificate.png'
import { toast } from "sonner";
import { FcDocument } from "react-icons/fc";
import { GrDocumentCloud } from "react-icons/gr";

const ViewDetails = () => {


  const getStatusBadge = (statusType) => {
    switch (statusType?.toLowerCase()) {
      case 'valid':
        return <span className="px-3 flex items-center gap-2 py-1.5 text-xs font-medium rounded-full bg-green-50 text-green-700 border border-green-200">
          <CheckCircleIcon width={16} height={16} stroke={'#15803D'} />
          Valid</span>;
      case 'expired':
        return <span className="px-3 py-1.5 flex items-center gap-2 text-xs font-medium rounded-full bg-red-50 text-red-700 border border-red-200">
          <CrossCeircleIcon width={16} height={16} stroke={'#B91C1C'} />
          Expired</span>;
      case 'warning':
        return <span className="px-3 py-1.5 flex items-center gap-2 text-xs font-medium rounded-full bg-yellow-50 text-yellow-700 border border-yellow-200">
          <AlertIcon width={16} height={16} stroke={'#A16207'} />
          Expiring Soon</span>;
      case 'pending':
        return <span className="px-3 py-1.5 text-xs flex items-center gap-2 font-medium rounded-full bg-[#F3F4F6] text-[#374151] border border-gray-200">
          <ClockIcon width={16} height={16} stroke={'#374151'} />
          Pending</span>;
      default:
        return <span className="px-3 py-1.5 flex items-center gap-2 text-xs font-medium rounded-full bg-gray-100 text-gray-800">
          <CheckCircleIcon width={16} height={16} stroke={'#15803D'} />
          {statusType}</span>;
    }
  };
  return (
    <div className="p-6 bg-gray-100 min-h-screen">

      {/* Header */}
      <div className="flex justify-between items-start mb-6">

        <div className="flex items-center gap-4">
          <BackButton />

          <div>
            <Title title="GST Certificate" />
            <p className="text-[#7E6F67] font-inter text-[16px] text-sm mt-1">
              Koramangala Store — 29AABCU9603R1ZM
            </p>
          </div>
        </div>

        <div className="flex gap-3">
          <HeaderButton
            title="Edit"
            icon={<EditIcon width={16} height={16} fill={'#000'} />}
            className="bg-white  border-gray-200 border-2 rounded-lg"
            titleClass="text-dark"
            hoverClass="hover:bg-gray-100"
          />

          <HeaderButton
            title="Delete"
            icon={<DusterbeenIcon />}
            className="bg-white border border-red-200 rounded-lg"
            titleClass="text-red-500"
            hoverClass="hover:bg-red-100"
          />
        </div>
      </div>

      {/* Status Cards */}
      <div className="grid grid-cols-4 gap-4 mb-6">
        {/* Card 1 - Valid Status */}
        <div className="bg-white rounded-xl border-2 border-bordrColor flex flex-col items-center justify-center p-5">
          {getStatusBadge('Valid')}
          <p className="text-[#6B7280] text-sm font-inter font-normal">Current Status</p>
        </div>

        {/* Card 2 - Days Until Expiry */}
        <div className="bg-white rounded-xl border-2 border-bordrColor flex flex-col items-center justify-center p-5">
          <p className="text-3xl font-semibold font-inter text-dark">26973</p>
          <p className="text-[#6B7280] text-sm font-inter font-normal">Days Until Expiry</p>
        </div>

        {/* Card 3 - Document Type */}
        <div className="bg-white rounded-xl border-2 border-bordrColor flex flex-col items-center justify-center p-5">
          <p className="text-sm bg-[#EEF6FF] text-[#1F3A6D] px-4 py-1 rounded-full  inline-block mt-1">
            GST Certificate
          </p>
          <p className="text-[#6B7280] text-sm font-inter font-normal">Document Type</p>
        </div>

        {/* Card 4 - Last Updated */}
        <div className="bg-white rounded-xl border-2 border-bordrColor flex flex-col items-center justify-center p-5">
          <p className="text-3xl font-semibold font-inter text-dark">2024-04-01</p>
          <p className="text-[#6B7280] text-sm font-inter font-normal">Last Updated</p>
        </div>
      </div>
      {/* Document Details */}
      <div className="bg-white border-2 border-bordrColor rounded-2xl p-6 mb-6">
        <div className="flex items-center gap-3 mb-4">
          <FileIcon width={16} height={16} stroke={'#000'} />
          <h3 className="font-medium font-inter  text-sm ">Document Details</h3>
        </div>

        <div className="grid grid-cols-2 gap-6 text-sm">

          <div>
            <p className="text-[#9AA0A6] font-inter font-normal text-xs">Store Name</p>
            <div className="flex items-center gap-2">
              <StoreIcon width={16} height={16} stroke={'#9AA0A6'} />
              <p className="font-medium">Koramangala Store</p>
            </div>
          </div>

          <div>
            <p className="text-[#9AA0A6] font-inter font-normal text-xs">Issue Date</p>
            <div className="flex items-center gap-2">
              <CalenderIcon width={16} height={16} stroke={'#9AA0A6'} />
              <p className="font-medium font-inter text-sm text-dark">2023-04-01</p>
            </div>
          </div>

          <div>
            <p className="text-[#9AA0A6] font-inter font-normal text-xs">Document Number</p>
            <p className="font-medium">29AABCU9603R1ZM</p>
          </div>

          <div>
            <p className="text-[#9AA0A6] font-inter font-normal text-xs">Expiry Date</p>
            <div className="flex items-center gap-2">
              <CalenderIcon width={16} height={16} stroke={'#9AA0A6'} />
              <p className="font-medium">2023-04-01</p>
            </div>
          </div>

          <div>
            <p className="text-[#9AA0A6] font-inter font-normal text-xs mb-2">Document Type</p>
            <span className="text-sm bg-[#EEF6FF] text-[#1F3A6D] px-4  py-1 rounded-full ">
              GST Certificate
            </span>
          </div>

          <div>
            <p className="text-[#9AA0A6] font-inter font-normal text-xs mb-2">Status</p>
            <span className="inline-block">{getStatusBadge('valid')}</span>
          </div>

        </div>
      </div>

      {/* Uploaded Document */}
      <div className="bg-white border-2 border-bordrColor rounded-xl p-6 mb-6">

        <div className="flex items-center gap-3 mb-4">
          <ClipIcon width={16} height={16} stroke={'#000'} />
          <h3 className="font-medium font-inter  text-sm ">Uploaded Document</h3>
        </div>

        <div className="flex justify-center bg-gray-100 border border-bordrColor rounded-lg p-6">
          <img
            src={GST_Certificate}
            alt="GST Certificate"
            className="max-h-125"
          />
        </div>

        <div className="flex gap-3 mt-4">

          <button 
           onClick={() => toast.info('view full image ')}
          className="border border-bordrColor px-4 py-2 flex items-center gap-2 rounded-xl text-sm">
            <ZoomIcon width={20} height={20} stroke={'#000'} />
            View Full Document
          </button>

          <button
            onClick={() => toast.info('start Downloading')}
            className="bg-green-600 text-white px-4 py-2  flex items-center gap-2 rounded-xl text-sm">
            <DownloadIcon width={20} height={20} stroke={'#fff'} />
            Download
          </button>

        </div>

      </div>

      {/* Compliance Timeline */}
      <div className="bg-white border-2 border-bordrColor rounded-xl p-6">

        <div className="flex items-center gap-3 mb-4">
          <ProtectedIcon width={16} height={16} stroke={'#000'} />
          <h3 className="font-medium font-inter  text-sm ">Compliance Timeline</h3>
        </div>
        <div className="space-y-4">

          <div className="flex items-center gap-3 bg-[#F7F7F8] p-4 rounded-xl">
            <span className="text-green-500"><CheckCircle size={22}/></span>
            <div>
              <p className="text-sm font-medium">Document last verified</p>
              <p className="text-xs text-gray-500">2024-04-01</p>
            </div>
          </div>

          <div className="flex items-center gap-3 bg-[#F7F7F8] p-4 rounded-xl">
            <span className="text-blue-500"><GrDocumentCloud/></span>
            <div>
              <p className="text-sm font-medium">Document issued</p>
              <p className="text-xs text-gray-500">2023-04-01</p>
            </div>
          </div>

        </div>

      </div>

    </div>
  );
};

export default ViewDetails;