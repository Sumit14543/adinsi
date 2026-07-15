// components/common/DataTable.jsx
import React from 'react';
import { EditIcon, PhoneIcon, ViewIcon } from '../../assets/SvgIcons/SvgIcons';
import { ChevronDown } from 'lucide-react';
import Skeleton from './common/Skeleton';

const DataTable = ({
  data = [],
  columns = [],
  title = "",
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
  footer = null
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
    <div className="bg-white  rounded-lg border border-[#E9E9E9] overflow-hidden">
      {/* Table container with fixed header and scrollable body */}
      <div className="overflow-hidden border border-gray-200 rounded-lg">
        <div className="w-full">
          {/* Fixed Header - stays at top */}
          <div className="bg-[#BFE9F6A1] border-b border-gray-200">
            <div className="flex min-w-max">
              {columns.map((column, index) => (
                <div
                  key={column.id || index}
                  className={`px-0 py-4 font-inter text-left text-xs font-medium text-gray-700 uppercase tracking-wider flex-1  ${column.headerClassName || ''}`}
                  style={{ minWidth: column.minWidth || '10px', ...column.headerStyle }}
                >
                  {column.header}
                </div>
              ))}
            </div>
          </div>

          {/* Scrollable Body - Hidden Scrollbar */}
          <div
            className={`overflow-y-auto ${ hideScrollBar && 'hide-scrollbar'}`}
            style={{ maxHeight: maxHeight }}
          >
            {data.length > 0 ? (
              data.map((row, rowIndex) => (
                <div
                  key={row.id || rowIndex}
                  className="flex min-w-max border-b border-gray-100 hover:bg-gray-50 transition-colors duration-150"
                >
                  {columns.map((column, colIndex) => (
                    <div
                      key={`${rowIndex}-${colIndex}`}
                      className={`px-1 py-4 flex-1  ${column.cellClassName || ''}`}
                      style={{ minWidth: column.minWidth || '10px', ...column.cellStyle }}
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
        </div>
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