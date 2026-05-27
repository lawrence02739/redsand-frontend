export default function Loading() {
  return (
    <div className="min-h-[70vh] flex items-center justify-center">
      <div className="flex flex-col items-center gap-4">
        <div className="w-16 h-16 border-4 border-gray-100 border-t-[#B11226] rounded-full animate-spin shadow-xl"></div>
        <p className="font-bold text-gray-400 uppercase tracking-widest text-xs animate-pulse">Loading Redsands...</p>
      </div>
    </div>
  );
}
