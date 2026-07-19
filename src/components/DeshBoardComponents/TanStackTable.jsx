import React from 'react';
import {
  useReactTable,
  getCoreRowModel,
  flexRender,
} from '@tanstack/react-table';
import { ChevronDown } from 'lucide-react';
import Skeleton from './common/Skeleton';

const TanStackTable = ({
  data = [],
  columns: columnDefs = [],
  showPagination = true,
  currentPage = 1,
  totalPages = 1,
  totalResults = 0,
  onPageChange,
  rowsPerPage = 10,
  isLoading = false,
  emptyMessage = 'No data found',
  maxHeight = '500px',
  hideScrollBar = true,
  footer = null,
}) => {
  const startResult = (currentPage - 1) * rowsPerPage + 1;
  const endResult = Math.min(currentPage * rowsPerPage, totalResults);

  const columns = React.useMemo(
    () =>
      columnDefs.map((col) => ({
        id: col.id,
        accessorKey: col.accessor,
        header: col.header,
        meta: {
          minWidth: col.minWidth || '100px',
          maxWidth: col.maxWidth || '',
          headerClassName: col.headerClassName || '',
          cellClassName: col.cellClassName || '',
          headerStyle: col.headerStyle || {},
          cellStyle: col.cellStyle || {},
        },
        cell: col.render
          ? ({ row }) => col.render(row.original, row.index)
          : ({ getValue }) => <span className="text-sm">{getValue()}</span>,
      })),
    [columnDefs]
  );

  const table = useReactTable({
    data,
    columns,
    getCoreRowModel: getCoreRowModel(),
  });

  if (isLoading) {
    return <Skeleton />;
  }

  return (
    <div className="bg-white rounded-lg border border-[#E9E9E9]">
      <div
        className={`min-w-full border border-gray-200 rounded-lg ${
          hideScrollBar && 'hide-scrollbar'
        }`}
        style={{ maxHeight, overflow: 'auto' }}
      >
        {/* Sticky Header */}
        <div className="sticky top-0 z-10 border-b border-gray-200 min-w-full w-max">
          {table.getHeaderGroups().map((headerGroup) => (
            <div key={headerGroup.id} className="flex min-w-full w-max">
              {headerGroup.headers.map((header) => {
                const meta = header.column.columnDef.meta || {};
                return (
                  <div
                    key={header.id}
                    className={`px-1 py-4 font-inter text-left text-xs font-medium text-gray-700 uppercase tracking-wider flex-1 bg-[#BFE9F6] ${meta.headerClassName}`}
                    style={{ minWidth: meta.minWidth, maxWidth: meta.maxWidth || undefined, ...meta.headerStyle }}
                  >
                    {flexRender(
                      header.column.columnDef.header,
                      header.getContext()
                    )}
                  </div>
                );
              })}
            </div>
          ))}
        </div>

        {/* Body rows */}
        {table.getRowModel().rows.length > 0 ? (
          table.getRowModel().rows.map((row) => (
            <div
              key={row.id}
              className="flex min-w-full w-max border-b border-gray-100 hover:bg-gray-50 transition-colors duration-150"
            >
              {row.getVisibleCells().map((cell) => {
                const meta = cell.column.columnDef.meta || {};
                return (
                  <div
                    key={cell.id}
                    className={`px-1 py-4 flex-1 ${meta.cellClassName}`}
                    style={{ minWidth: meta.minWidth, maxWidth: meta.maxWidth || undefined, ...meta.cellStyle }}
                  >
                    {flexRender(cell.column.columnDef.cell, cell.getContext())}
                  </div>
                );
              })}
            </div>
          ))
        ) : (
          <div className="px-6 py-8 text-center text-gray-500 min-w-full">
            {emptyMessage}
          </div>
        )}
      </div>

      {footer}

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
              <ChevronDown
                width={16}
                height={16}
                stroke="currentColor"
                className="rotate-90"
              />
              Previous
            </button>
            <button
              className="px-3 flex items-center gap-3 py-1 border border-gray-300 rounded-md text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
              onClick={() => onPageChange?.(currentPage + 1)}
              disabled={currentPage >= totalPages}
            >
              <p>Next</p>
              <ChevronDown
                width={16}
                height={16}
                stroke="currentColor"
                className="rotate-270"
              />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default TanStackTable;
