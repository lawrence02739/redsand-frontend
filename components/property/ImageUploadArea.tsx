import React, { useCallback, useState, useEffect } from 'react';
import { UploadCloud, X, GripHorizontal, FolderOpen, Info } from 'lucide-react';

interface ImageUploadAreaProps {
  files: File[];
  onChange: (files: File[]) => void;
  maxFiles?: number;
  onUpload?: () => void;
  isUploading?: boolean;
}

export function ImageUploadArea({ files, onChange, maxFiles = 10, onUpload, isUploading }: ImageUploadAreaProps) {
  const [isDragging, setIsDragging] = useState(false);
  const [previews, setPreviews] = useState<string[]>([]);

  // Generate object URLs for previews whenever files change
  useEffect(() => {
    const objectUrls = files.map((file) => URL.createObjectURL(file));
    setPreviews(objectUrls);

    return () => {
      objectUrls.forEach((url) => URL.revokeObjectURL(url));
    };
  }, [files]);

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  }, []);

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  }, []);

  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      setIsDragging(false);
      
      const droppedFiles = Array.from(e.dataTransfer.files).filter((file) =>
        file.type.startsWith('image/')
      );
      
      if (files.length + droppedFiles.length > maxFiles) {
        alert(`You can only upload a maximum of ${maxFiles} images.`);
        onChange([...files, ...droppedFiles].slice(0, maxFiles));
      } else {
        onChange([...files, ...droppedFiles]);
      }
    },
    [files, maxFiles, onChange]
  );

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const selectedFiles = Array.from(e.target.files);
      if (files.length + selectedFiles.length > maxFiles) {
        alert(`You can only upload a maximum of ${maxFiles} images.`);
        onChange([...files, ...selectedFiles].slice(0, maxFiles));
      } else {
        onChange([...files, ...selectedFiles]);
      }
    }
  };

  const removeFile = (indexToRemove: number) => {
    onChange(files.filter((_, index) => index !== indexToRemove));
  };

  return (
    <div className="w-full bg-white dark:bg-zinc-950 rounded-2xl border border-gray-100 dark:border-zinc-800 p-6 md:p-8">
      <div className="mb-6">
        <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-1">Images (Multiple)</h3>
        <p className="text-sm text-gray-500">
          Upload multiple images of your property. You can upload up to {maxFiles} images.
        </p>
      </div>

      <div
        className={`relative border-2 border-dashed rounded-xl p-10 flex flex-col items-center justify-center transition-colors ${
          isDragging
            ? 'border-[#B11226] bg-red-50 dark:bg-red-950/20'
            : 'border-gray-300 dark:border-zinc-700 bg-gray-50/50 dark:bg-zinc-900/50'
        }`}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
      >
        <UploadCloud className="w-12 h-12 text-gray-400 mb-4" strokeWidth={1.5} />
        <p className="text-gray-600 dark:text-gray-400 mb-4 text-center">
          Drag and drop images here or
        </p>
        <label className="cursor-pointer bg-[#B11226] hover:bg-[#8f0e1e] text-white px-6 py-2.5 rounded-lg font-semibold flex items-center gap-2 transition-colors">
          <FolderOpen className="w-5 h-5" />
          Browse Files
          <input
            type="file"
            className="hidden"
            multiple
            accept="image/jpeg,image/png,image/webp"
            onChange={handleFileInput}
          />
        </label>
      </div>

      <div className="flex items-center justify-between mt-4 mb-6">
        <div className="flex items-center text-sm text-gray-500 gap-1.5">
          <Info className="w-4 h-4" />
          <span>JPG, PNG, WebP up to 5MB each. Recommended size: 1200x800px</span>
        </div>
        <div className="text-sm">
          <span className="font-bold text-green-600">{files.length}</span>{' '}
          <span className="text-gray-500">of {maxFiles} images uploaded</span>
        </div>
      </div>

      {previews.length > 0 && (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 mb-6">
          {previews.map((preview, index) => (
            <div
              key={preview}
              className="group relative bg-white dark:bg-zinc-900 border border-gray-200 dark:border-zinc-800 rounded-xl overflow-hidden shadow-sm"
            >
              <button
                type="button"
                onClick={() => removeFile(index)}
                className="absolute top-2 right-2 bg-white/90 hover:bg-white text-gray-700 p-1 rounded-full shadow-md z-10 transition-transform hover:scale-110"
              >
                <X className="w-4 h-4" />
              </button>
              <div className="aspect-[4/3] w-full bg-gray-100">
                <img
                  src={preview}
                  alt={`Preview ${index + 1}`}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="py-2 flex justify-center border-t border-gray-100 dark:border-zinc-800 bg-gray-50 dark:bg-zinc-900/50 cursor-move">
                <GripHorizontal className="w-4 h-4 text-gray-400" />
              </div>
            </div>
          ))}
        </div>
      )}

      {previews.length > 0 && (
        <div className="flex items-center justify-between mt-6 pt-6 border-t border-gray-100 dark:border-zinc-800">
          <div className="flex items-center text-sm text-gray-500 gap-1.5">
            <span className="text-yellow-500">💡</span>
            <span>Tip: You can drag and drop images to reorder them.</span>
          </div>
          
          {onUpload && (
            <button 
              type="button" 
              onClick={onUpload}
              disabled={isUploading || files.length === 0}
              className="bg-[#B11226] text-white px-6 py-2.5 rounded-lg font-semibold flex items-center gap-2 hover:bg-red-700 transition-colors disabled:opacity-50"
            >
              <UploadCloud className="w-5 h-5" />
              {isUploading ? 'Uploading...' : 'Upload Images'}
            </button>
          )}
        </div>
      )}
    </div>
  );
}
