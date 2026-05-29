'use client';

import { useEffect, useMemo, useState } from 'react';
import { DashboardShell } from '@/components/layout/DashboardShell';
import { inquiryService } from '@/services';
import { Inbox, Filter, X, Search, ChevronLeft, ChevronRight, Trash2, MessageSquare } from 'lucide-react';
import { authService } from '@/services';

type InquiryItem = {
  id: string;
  message: string;
  createdAt: string;
  sender?: { name?: string; email?: string };
  property?: { title?: string; ownerId?: string };
  senderId?: string;
};

export default function InquiriesPage() {
  const [inquiries, setInquiries] = useState<InquiryItem[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [debouncedSearch, setDebouncedSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(10);
  const [totalPages, setTotalPages] = useState(0);
  const [totalItems, setTotalItems] = useState(0);
  
  // Filters
  const [showFilters, setShowFilters] = useState(false);
  const [type, setType] = useState('all');
  
  const user = authService.getUser();

  useEffect(() => {
    const timer = setTimeout(() => setDebouncedSearch(searchTerm), 500);
    return () => clearTimeout(timer);
  }, [searchTerm]);

  useEffect(() => {
    const fetchInquiries = async () => {
      setLoading(true);
      try {
        const data = await inquiryService.getAllMine({
          page: currentPage,
          limit: itemsPerPage,
          search: debouncedSearch,
          type: type !== 'all' ? type : undefined,
        });
        setInquiries(data.inquiries);
        setTotalPages(data.pagination.totalPages);
        setTotalItems(data.pagination.total);
      } catch (err: unknown) {
        setError(err instanceof Error ? err.message : 'Failed to load inquiries');
      } finally {
        setLoading(false);
      }
    };
    fetchInquiries();
  }, [currentPage, itemsPerPage, debouncedSearch, type]);

  const applyFilters = () => {
    setCurrentPage(1);
    setShowFilters(false);
  };

  const resetFilters = () => {
    setType('all');
    setSearchTerm('');
    setCurrentPage(1);
    setShowFilters(false);
  };


  const handleDelete = (id: string) => {
    // Implement delete logic or API call here
    setInquiries(prev => prev.filter(inv => inv.id !== id));
  };

  return (
    <DashboardShell title="Property Inquiries">
      <div className="flex flex-col h-[calc(100vh-140px)]">
        <div className="bg-white dark:bg-zinc-900 rounded-2xl border border-gray-100 dark:border-zinc-800 shadow-sm p-4 sm:p-6 mb-8 flex flex-col sm:flex-row gap-4 justify-between items-center">
          <div>
            <h3 className="text-lg font-black tracking-tight">Manage Conversations</h3>
            <p className="text-sm text-gray-400">Handle interested buyers and schedule viewings.</p>
          </div>
          <div className="flex gap-3 w-full md:w-auto">
            <div className="relative w-full sm:w-96 flex gap-2">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />
                <input
                  type="text"
                  placeholder="Search Inquiries..."
                  className="w-full pl-10 pr-4 py-2 bg-gray-50 dark:bg-zinc-950 border border-gray-100 dark:border-zinc-800 rounded-xl text-sm focus:outline-none"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>

              <div className="relative">
                <button
                  onClick={() => setShowFilters(!showFilters)}
                  className="flex items-center gap-2 px-4 py-2 bg-white dark:bg-zinc-950 border border-gray-200 dark:border-zinc-800 rounded-xl text-sm hover:bg-gray-50 dark:hover:bg-zinc-900 transition-colors h-full"
                >
                  <Filter className="w-4 h-4" />
                  <span className="hidden sm:inline">Filter</span>
                </button>

                {showFilters && (
                  <div className="absolute right-0 top-full mt-2 w-64 bg-white dark:bg-zinc-900 rounded-2xl shadow-xl border border-gray-100 dark:border-zinc-800 p-4 z-50">
                    <div className="flex justify-between items-center mb-4">
                      <h3 className="font-semibold">Filters</h3>
                      <button onClick={() => setShowFilters(false)} className="text-gray-400 hover:text-gray-600">
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                    
                    <div className="space-y-4">
                      <div>
                        <select 
                          value={type} 
                          onChange={e => setType(e.target.value)}
                          className="w-full p-2 border border-gray-200 dark:border-zinc-800 rounded-lg text-sm bg-gray-50 dark:bg-zinc-950"
                        >
                          <option value="all">All Inquiries</option>
                          <option value="sent">Sent Only</option>
                          <option value="received">Received Only</option>
                        </select>
                      </div>

                      <div className="flex gap-2 pt-2">
                        <button onClick={resetFilters} className="flex-1 px-4 py-2 text-sm text-gray-600 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors">Reset</button>
                        <button onClick={applyFilters} className="flex-1 px-4 py-2 text-sm text-white bg-[#0A6C74] rounded-lg hover:bg-teal-700 transition-colors">Apply</button>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Inquiries Table-like List */}
        <div className="flex-1 overflow-y-auto pr-2 mt-4 space-y-6">
          <div className="bg-white dark:bg-zinc-900 rounded-3xl border border-gray-100 dark:border-zinc-800 shadow-sm overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead>
                  <tr className="bg-gray-50 dark:bg-zinc-950/50">
                    <th className="px-8 py-4 text-sm font-black uppercase text-gray-400 tracking-widest">Sender Name</th>
                    <th className="px-8 py-4 text-sm font-black uppercase text-gray-400 tracking-widest">Received Name</th>
                    <th className="px-8 py-4 text-sm font-black uppercase text-gray-400 tracking-widest">Message</th>
                    <th className="px-8 py-4 text-sm font-black uppercase text-gray-400 tracking-widest">Status</th>
                    <th className="px-8 py-4 text-sm font-black uppercase text-gray-400 tracking-widest text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50 dark:divide-zinc-800">
                  {inquiries.map((inquiry) => {
                    const isSent = user?.id === inquiry.senderId;
                    const status = isSent ? 'Sent' : 'Received';

                    return (
                      <tr key={inquiry.id} className="hover:bg-gray-50 dark:hover:bg-zinc-950/50 transition-colors">
                        <td className="px-8 py-6">
                          <p className="font-bold text-sm">{isSent ? user?.name : (inquiry.sender?.name || 'Unknown')}</p>
                          <p className="text-xs text-gray-400">{isSent ? user?.email : (inquiry.sender?.email || '-')}</p>
                        </td>
                        <td className="px-8 py-6">
                          <p className="font-bold text-sm line-clamp-1 w-40">{!isSent ? user?.name : 'Property Owner'}</p>
                          <p className="text-xs text-gray-400">{inquiry.property?.title || 'Unknown Property'}</p>
                        </td>
                        <td className="px-8 py-6">
                          <p className="text-sm text-gray-500 line-clamp-2 max-w-xs">&quot;{inquiry.message}&quot;</p>
                        </td>
                        <td className="px-8 py-6">
                          <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase ${status === 'Sent' ? 'bg-blue-50 text-blue-600' : 'bg-green-50 text-green-600'}`}>
                            {status}
                          </span>
                        </td>
                        <td className="px-8 py-6 text-right">
                          <div className="flex justify-end gap-2">
                            <button
                              onClick={() => handleDelete(inquiry.id)}
                              className="p-2 text-red-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                              title="Delete Inquiry"
                            >
                              <Trash2 className="w-5 h-5" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
          
          {loading && <p className="text-sm text-gray-500">Loading inquiries...</p>}
          {error && <p className="text-sm text-red-600">{error}</p>}
          {!loading && !error && inquiries.length === 0 && (
            <p className="text-sm text-gray-500">No inquiries found.</p>
          )}

          {/* Pro Tip Card */}
          <div className="bg-red-50 dark:bg-red-900/10 p-6 rounded-3xl border border-red-100 dark:border-red-900/20 flex items-center gap-4">
            <div className="w-12 h-12 bg-[#B11226] rounded-2xl flex items-center justify-center shadow-lg">
              <MessageSquare className="w-6 h-6 text-white" />
            </div>
            <div>
              <p className="font-bold text-gray-900 dark:text-white">Pro Tip:</p>
              <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">Responding to inquiries within 1 hour increases your chances of closing a deal by 4x. Keep your phone notifications active!</p>
            </div>
          </div>
        </div>

        {/* Pagination */}
        {!loading && (
          <div className="mt-8">
            <div className="bg-white dark:bg-zinc-900 rounded-3xl border border-gray-100 dark:border-zinc-800 shadow-sm p-4 flex flex-col sm:flex-row items-center justify-between">
              <div className="flex items-center gap-2 text-sm text-gray-500 mb-4 sm:mb-0">
                <span>Showing</span>
                <select 
                  value={itemsPerPage} 
                  onChange={(e) => {
                    setItemsPerPage(Number(e.target.value));
                    setCurrentPage(1);
                  }}
                  className="bg-gray-50 dark:bg-zinc-950 border border-gray-200 dark:border-zinc-800 rounded-lg px-2 py-1 outline-none focus:ring-1 focus:ring-[#B11226]"
                >
                  <option value={10}>10</option>
                  <option value={20}>20</option>
                  <option value={50}>50</option>
                </select>
                <span>per page</span>
              </div>
              
              <div className="text-sm text-gray-400 font-medium hidden md:block">
                Total {totalItems} inquiries
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
                  disabled={currentPage === 1}
                  className="w-8 h-8 flex items-center justify-center rounded-lg border border-gray-100 dark:border-zinc-800 bg-white dark:bg-zinc-950 text-gray-400 hover:bg-gray-50 disabled:opacity-50 transition-colors"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                
                <div className="w-8 h-8 flex items-center justify-center rounded-lg bg-[#B11226] text-white font-bold text-sm shadow-md">
                  {currentPage}
                </div>
                
                <button
                  onClick={() => setCurrentPage(p => Math.min(Math.max(1, totalPages), p + 1))}
                  disabled={currentPage >= Math.max(1, totalPages)}
                  className="w-8 h-8 flex items-center justify-center rounded-lg border border-gray-100 dark:border-zinc-800 bg-white dark:bg-zinc-950 text-gray-400 hover:bg-gray-50 disabled:opacity-50 transition-colors"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </DashboardShell>
  );
}
