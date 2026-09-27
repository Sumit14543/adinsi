// components/common/DataTable.jsx
import React from 'react';
import { EditIcon, PhoneIcon, ViewIcon } from '../../assets/SvgIcons/SvgIcons';
import { ChevronDown } from 'lucide-react';
import Skeleton from './common/Skeleton';

const DataTable = ({
  data = [],
  columns = [],
  showPagination = true,
  currentPage = 1,
  totalPages = 1,
  totalResults = 0,
  onPageChange,
  rowsPerPage = 10,
  isLoading = false,
  emptyMessage = "No data found",
  maxHeight = "500px",
  hideScrollBar=true,
  footer = null,
  onRowClick
}) => {

  // Default pagination info
  const startResult = ((currentPage - 1) * rowsPerPage) + 1;
  const endResult = Math.min(currentPage * rowsPerPage, totalResults);

  if (isLoading) {
    return (
      // <div className="bg-white rounded-lg border border-[#E9E9E9] overflow-hidden p-8">
      //   <div className="flex justify-center items-center h-40">
      //     <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-gray-900"></div>
      //   </div>
      // </div>
      <Skeleton/>
    );
  }

  return (
    <div className="bg-white rounded-lg border border-[#E9E9E9]">
      <div
        className={`min-w-full border border-gray-200 rounded-lg ${hideScrollBar && 'hide-scrollbar'}`}
        style={{ maxHeight: maxHeight, overflow: 'auto' }}
      >
        {/* Sticky Header */}
        <div className="sticky top-0 z-10 border-b border-gray-200 min-w-full w-max bg-[#BFE9F6]">
          <div className="flex min-w-full w-max bg-[#BFE9F6]">
            {columns.map((column, index) => (
              <div
                key={column.id || index}
                className={`px-4 py-4 font-inter text-left text-xs font-semibold text-gray-700 uppercase tracking-wider flex-1 flex items-center bg-[#BFE9F6] ${column.headerClassName || ''}`}
                style={{ minWidth: column.minWidth || '100px', flex: `1 0 ${column.minWidth || '100px'}`, ...column.headerStyle }}
              >
                {column.header}
              </div>
            ))}
          </div>
        </div>

        {/* Body rows */}
        {data.length > 0 ? (
          data.map((row, rowIndex) => (
            <div
              key={row.id || row.countId || rowIndex}
              className={`group flex min-w-full w-max bg-white hover:bg-gray-50/80 transition-colors ${onRowClick ? 'cursor-pointer' : ''}`}
              onClick={() => onRowClick?.(row, rowIndex)}
            >
              {columns.map((column, colIndex) => (
                <div
                  key={`${rowIndex}-${colIndex}`}
                  className={`px-4 py-3.5 flex-1 flex items-center border-b border-gray-100 ${column.cellClassName || ''}`}
                  style={{ minWidth: column.minWidth || '100px', flex: `1 0 ${column.minWidth || '100px'}`, ...column.cellStyle }}
                >
                  {column.render ? (
                    column.render(row, rowIndex)
                  ) : (
                    <span className="text-sm">{row[column.accessor]}</span>
                  )}
                </div>
              ))}
            </div>
          ))
        ) : (
          <div className="px-6 py-8 text-center text-gray-500 min-w-full">
            {emptyMessage}
          </div>
        )}
      </div>

      {/* Custom Footer (rendered as last row) */}
      {footer}

      {/* Pagination Footer */}
      {showPagination && totalResults > 0 && (
        <div className="px-6 py-4 border-t border-gray-200 bg-gray-50 flex items-center justify-between">
          <div className="text-sm text-gray-700">
            Showing <span className="font-medium">{startResult}</span> to{' '}
            <span className="font-medium">{endResult}</span> of{' '}
            <span className="font-medium">{totalResults}</span> results
          </div>
          <div className="flex space-x-2">
            <button
              className="px-3 py-1 flex items-center gap-3 border border-gray-300 rounded-md text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
              onClick={() => onPageChange?.(currentPage - 1)}
              disabled={currentPage <= 1}
            >
              <ChevronDown width={16} height={16} stroke={'currentColor'} className='rotate-90' />

              Previous
            </button>
            <button
              className="px-3 flex items-center gap-3  py-1 border border-gray-300 rounded-md text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
              onClick={() => onPageChange?.(currentPage + 1)}
              disabled={currentPage >= totalPages}
            >
              <p>Next</p>
              <ChevronDown width={16} height={16} stroke={'currentColor'} className='rotate-270' />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default DataTable;