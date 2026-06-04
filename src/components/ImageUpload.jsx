import React, { useState, useRef } from 'react';
import { UploadCloud, FileImage, X, Image as ImageIcon, Sparkles } from 'lucide-react';
import { compressImage } from '../dbService';

export default function ImageUpload({ 
  onImagesUploaded, 
  existingImages = [], 
  multiple = false 
}) {
  const [previews, setPreviews] = useState(existingImages);
  const [isDragActive, setIsDragActive] = useState(false);
  const [isCompressing, setIsCompressing] = useState(false);
  const fileInputRef = useRef(null);

  // Handle files input
  const processFiles = async (files) => {
    if (!files || files.length === 0) return;
    setIsCompressing(true);

    try {
      const uploadPromises = Array.from(files).map(async (file) => {
        // Run client compression
        const compressedBase64 = await compressImage(file);
        return {
          base64: compressedBase64,
          name: file.name,
          size: Math.round(compressedBase64.length * 0.75 / 1024) // size estimate in KB
        };
      });

      const results = await Promise.all(uploadPromises);
      
      // Update previews
      const newPreviews = results.map(r => r.base64);
      let updatedPreviews = [];

      if (multiple) {
        updatedPreviews = [...previews, ...newPreviews];
      } else {
        updatedPreviews = [newPreviews[0]];
      }

      setPreviews(updatedPreviews);
      onImagesUploaded(updatedPreviews);
    } catch (err) {
      console.error("Compression failed:", err);
    } finally {
      setIsCompressing(false);
    }
  };

  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setIsDragActive(true);
    } else if (e.type === "dragleave") {
      setIsDragActive(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragActive(false);
    
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const allowedFiles = Array.from(e.dataTransfer.files).filter(f => f.type.startsWith('image/'));
      processFiles(allowedFiles);
    }
  };

  const handleChange = (e) => {
    e.preventDefault();
    if (e.target.files && e.target.files[0]) {
      processFiles(e.target.files);
    }
  };

  const removeImage = (indexToRemove) => {
    const updated = previews.filter((_, idx) => idx !== indexToRemove);
    setPreviews(updated);
    onImagesUploaded(updated);
  };

  const triggerInputClick = () => {
    fileInputRef.current.click();
  };

  return (
    <div className="space-y-4">
      {/* Upload Drag Target */}
      <div
        onDragEnter={handleDrag}
        onDragOver={handleDrag}
        onDragLeave={handleDrag}
        onDrop={handleDrop}
        onClick={triggerInputClick}
        className={`border-2 border-dashed rounded-2xl p-6 text-center cursor-pointer transition-all duration-200 ${
          isDragActive 
            ? 'border-brand-500 bg-brand-50/50' 
            : 'border-zinc-200 hover:border-brand-400 bg-zinc-50/30'
        }`}
      >
        <input
          ref={fileInputRef}
          type="file"
          className="hidden"
          accept="image/*"
          multiple={multiple}
          onChange={handleChange}
        />

        <div className="flex flex-col items-center justify-center space-y-2">
          <div className="p-3 bg-white rounded-full shadow-sm border border-zinc-100">
            <UploadCloud className="h-6 w-6 text-zinc-400" />
          </div>
          <div>
            <p className="text-sm font-semibold text-zinc-700">
              {isCompressing ? 'Compressing high-quality fabric image...' : 'Drag & drop image here'}
            </p>
            <p className="text-xs text-zinc-400 font-light mt-1">
              or click to upload {multiple ? 'photos' : 'photo'} (JPG, PNG, WEBP)
            </p>
          </div>
        </div>
      </div>

      {/* Previews panel */}
      {previews.length > 0 && (
        <div className="space-y-2">
          <div className="flex items-center gap-1.5">
            <span className="text-xs font-semibold text-zinc-500 uppercase tracking-wider flex items-center gap-1">
              <ImageIcon className="h-3.5 w-3.5" /> Selected Image Previews ({previews.length})
            </span>
            {isCompressing && (
              <span className="text-[10px] text-brand-600 font-semibold animate-pulse flex items-center gap-1">
                <Sparkles className="h-3 w-3" /> Optimizing sizes...
              </span>
            )}
          </div>

          <div className="grid grid-cols-3 sm:grid-cols-4 lg:grid-cols-6 gap-3">
            {previews.map((url, idx) => (
              <div 
                key={idx} 
                className="group relative aspect-square rounded-xl overflow-hidden border border-zinc-200 bg-zinc-100 shadow-sm"
              >
                <img 
                  src={url} 
                  alt={`Upload preview ${idx}`} 
                  className="w-full h-full object-cover" 
                />
                
                {/* Delete button overlay */}
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    removeImage(idx);
                  }}
                  className="absolute top-1.5 right-1.5 p-1 bg-black/60 hover:bg-black/80 rounded-full text-white transition-colors"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
