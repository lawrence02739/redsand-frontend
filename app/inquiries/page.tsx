'use client';

import { useEffect, useMemo, useState } from 'react';
import { DashboardShell } from '@/components/layout/DashboardShell';
import { inquiryService } from '@/services';
import { MessageSquare, Clock, Search, Filter, MoreVertical } from 'lucide-react';

type InquiryItem = {
  id: string;
  message: string;
  createdAt: string;
  sender?: { name?: string; email?: string };
  property?: { title?: string };
};

export default function InquiriesPage() {
  const [inquiries, setInquiries] = useState<InquiryItem[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchInquiries = async () => {
      try {
        const data = await inquiryService.getReceived();
        setInquiries(data);
      } catch (err: unknown) {
        setError(err instanceof Error ? err.message : 'Failed to load inquiries');
      } finally {
        setLoading(false);
      }
    };
    fetchInquiries();
  }, []);

  const filteredInquiries = useMemo(() => {
    const q = searchTerm.toLowerCase();
    return inquiries.filter((inquiry) => {
      const senderName = inquiry.sender?.name?.toLowerCase() || '';
      const propertyTitle = inquiry.property?.title?.toLowerCase() || '';
      const message = inquiry.message?.toLowerCase() || '';
      return senderName.includes(q) || propertyTitle.includes(q) || message.includes(q);
    });
  }, [inquiries, searchTerm]);

  return (
    <DashboardShell title="Property Inquiries">
      <div className="space-y-8">
        {/* Header/Filters */}
        <div className="flex flex-col md:flex-row justify-between items-center bg-white dark:bg-zinc-900 p-6 rounded-3xl border border-gray-100 dark:border-zinc-800 shadow-sm gap-4">
           <div>
              <h3 className="text-lg font-black tracking-tight">Manage Conversations</h3>
              <p className="text-sm text-gray-400">Handle interested buyers and schedule viewings.</p>
           </div>
           <div className="flex gap-3 w-full md:w-auto">
              <div className="relative flex-1 md:w-64">
                 <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />
                 <input 
                  type="text" 
                  placeholder="Search inquiries..." 
                  className="w-full pl-10 pr-4 py-2 bg-gray-50 dark:bg-zinc-950 border border-gray-100 dark:border-zinc-800 rounded-xl text-sm"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                 />
              </div>
              <button className="p-2.5 bg-gray-50 dark:bg-zinc-800 border border-gray-100 dark:border-zinc-800 rounded-xl">
                 <Filter className="w-5 h-5 text-gray-500" />
              </button>
           </div>
        </div>

        {/* Inquiries Table-like List */}
        <div className="bg-white dark:bg-zinc-900 rounded-3xl border border-gray-100 dark:border-zinc-800 shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="bg-gray-50 dark:bg-zinc-950/50">
                  <th className="px-8 py-4 text-xs font-black uppercase text-gray-400 tracking-widest">Prospect</th>
                  <th className="px-8 py-4 text-xs font-black uppercase text-gray-400 tracking-widest">Property</th>
                  <th className="px-8 py-4 text-xs font-black uppercase text-gray-400 tracking-widest">Message</th>
                  <th className="px-8 py-4 text-xs font-black uppercase text-gray-400 tracking-widest">Date</th>
                  <th className="px-8 py-4 text-xs font-black uppercase text-gray-400 tracking-widest text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50 dark:divide-zinc-800">
                {filteredInquiries.map((inquiry) => (
                  <tr key={inquiry.id} className="hover:bg-gray-50 dark:hover:bg-zinc-950/50 transition-colors">
                    <td className="px-8 py-6">
                      <div className="flex items-center gap-3">
                         <div className="w-10 h-10 bg-red-50 dark:bg-red-950/20 rounded-xl flex items-center justify-center font-bold text-[#B11226]">
                            {(inquiry.sender?.name || '?').charAt(0)}
                         </div>
                         <div>
                            <p className="font-bold text-sm">{inquiry.sender?.name || 'Unknown'}</p>
                            <p className="text-xs text-gray-400">{inquiry.sender?.email || '-'}</p>
                         </div>
                      </div>
                    </td>
                    <td className="px-8 py-6">
                       <p className="font-bold text-sm line-clamp-1 w-40">{inquiry.property?.title || '-'}</p>
                    </td>
                    <td className="px-8 py-6">
                       <p className="text-sm text-gray-500 line-clamp-1 max-w-xs">&quot;{inquiry.message}&quot;</p>
                    </td>
                    <td className="px-8 py-6">
                       <div className="flex items-center text-xs text-gray-400 font-bold">
                          <Clock className="w-3.5 h-3.5 mr-1" />
                          <span>{new Date(inquiry.createdAt).toLocaleDateString()}</span>
                       </div>
                    </td>
                    <td className="px-8 py-6 text-right">
                       <div className="flex justify-end gap-2">
                          <button className="bg-[#B11226] text-white px-4 py-2 rounded-lg text-xs font-bold hover:bg-red-700 transition-all">Reply</button>
                          <button className="p-2 text-gray-400 hover:text-gray-600">
                             <MoreVertical className="w-5 h-5" />
                          </button>
                       </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {loading && <p className="text-sm text-gray-500">Loading inquiries...</p>}
        {error && <p className="text-sm text-red-600">{error}</p>}
        {!loading && !error && filteredInquiries.length === 0 && (
          <p className="text-sm text-gray-500">No inquiries found.</p>
        )}
        
        {/* Empty state helper */}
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
    </DashboardShell>
  );
}
