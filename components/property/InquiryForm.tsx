'use client';

import { useState } from 'react';
import { inquiryService } from '@/services';

export function InquiryForm({ propertyId }: { propertyId: string }) {
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!message) return;
    setLoading(true);
    setError('');
    
    try {
      await inquiryService.submit({ propertyId, message });
      setSuccess(true);
      setMessage('');
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Failed to send inquiry');
    } finally {
      setLoading(false);
    }
  };

  if (success) {
    return (
      <div className="bg-green-50 dark:bg-green-900/20 text-green-700 dark:text-green-400 p-6 rounded-2xl border border-green-100 dark:border-green-900 mt-4">
        <h4 className="font-bold text-lg mb-2 flex items-center gap-2">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
          Inquiry Sent!
        </h4>
        <p className="text-sm">The agent has been notified and will contact you shortly.</p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {/* Keeping name/email visual only for demo since submit api only takes message */}
      <div className="space-y-1.5">
        <label className="text-sm font-bold text-gray-700 dark:text-gray-300 ml-1">Full Name <span className="text-[#B11226] ml-0.5">*</span></label>
        <input
          type="text"
          placeholder="Your Name"
          className="w-full px-4 py-4 rounded-xl border border-gray-200 dark:border-zinc-800 bg-gray-50 dark:bg-zinc-950 focus:outline-none focus:ring-2 focus:ring-[#B11226]/50 transition-all"
        />
      </div>
      <div className="space-y-1.5">
        <label className="text-sm font-bold text-gray-700 dark:text-gray-300 ml-1">Email Address <span className="text-[#B11226] ml-0.5">*</span></label>
        <input
          type="email"
          placeholder="your@email.com"
          className="w-full px-4 py-4 rounded-xl border border-gray-200 dark:border-zinc-800 bg-gray-50 dark:bg-zinc-950 focus:outline-none focus:ring-2 focus:ring-[#B11226]/50 transition-all"
        />
      </div>
      <div className="space-y-1.5">
        <label className="text-sm font-bold text-gray-700 dark:text-gray-300 ml-1">Message <span className="text-[#B11226] ml-0.5">*</span></label>
        <textarea
          rows={4}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="I'm interested in this property..."
          className="w-full px-4 py-4 rounded-xl border border-gray-200 dark:border-zinc-800 bg-gray-50 dark:bg-zinc-950 focus:outline-none focus:ring-2 focus:ring-[#B11226]/50 transition-all resize-none"
          required
        ></textarea>
      </div>
      {error && <p className="text-sm text-red-600 font-medium">{error}</p>}
      <button
        type="submit"
        disabled={loading || !message}
        className="w-full bg-[#B11226] hover:bg-[#8f0e1e] text-white py-5 rounded-2xl font-black text-lg shadow-xl shadow-red-900/20 transition-all hover:scale-[1.02] active:scale-[0.98] mt-4 disabled:opacity-50 disabled:hover:scale-100"
      >
        {loading ? 'Sending...' : 'Send Inquiry'}
      </button>
    </form>
  );
}
