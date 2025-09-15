import React, { useState, useCallback, useRef } from 'react';
import { UploadedImage } from '../types';
import UploadIcon from './icons/UploadIcon';

interface ImageUploaderProps {
  onImageUpload: (image: UploadedImage) => void;
  onGenerate: () => void;
  uploadedImage: UploadedImage | null;
  error: string | null;
}

const ImageUploader: React.FC<ImageUploaderProps> = ({ onImageUpload, onGenerate, uploadedImage, error }) => {
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFile = useCallback((file: File) => {
    if (file && file.type.startsWith('image/')) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64 = (reader.result as string).split(',')[1];
        onImageUpload({
          file,
          base64,
          mimeType: file.type,
        });
      };
      reader.readAsDataURL(file);
    }
  }, [onImageUpload]);

  const onDragEnter = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(true);
  };

  const onDragLeave = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
  };

  const onDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
  };

  const onDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      handleFile(e.dataTransfer.files[0]);
    }
  };

  const onFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      handleFile(e.target.files[0]);
    }
  };

  const onAreaClick = () => {
    fileInputRef.current?.click();
  };

  return (
    <div className="w-full max-w-2xl text-center p-8">
      <h2 className="text-3xl font-bold mb-2 text-brand-text">Upload Your Photo</h2>
      <p className="text-md text-brand-text-secondary mb-8">Let our AI transform your portrait into stunning new styles.</p>

      {uploadedImage ? (
        <div className="flex flex-col items-center gap-6">
          <div className="w-64 h-64 rounded-lg overflow-hidden border-2 border-brand-primary shadow-lg">
            <img src={URL.createObjectURL(uploadedImage.file)} alt="Uploaded preview" className="w-full h-full object-cover" />
          </div>
           <button
            onClick={() => onImageUpload(null as any)}
            className="text-sm text-brand-text-secondary hover:text-brand-primary transition-colors"
          >
            Choose a different photo
          </button>
        </div>
      ) : (
        <div
          onClick={onAreaClick}
          onDragEnter={onDragEnter}
          onDragLeave={onDragLeave}
          onDragOver={onDragOver}
          onDrop={onDrop}
          className={`group w-full p-10 border-2 border-dashed rounded-lg cursor-pointer transition-all duration-300 ${isDragging ? 'border-brand-primary bg-brand-surface' : 'border-brand-text-secondary/50 hover:border-brand-primary/80 hover:bg-brand-surface/50'}`}
        >
          <input
            type="file"
            ref={fileInputRef}
            onChange={onFileChange}
            accept="image/*"
            className="hidden"
          />
          <div className="flex flex-col items-center justify-center space-y-4">
            <UploadIcon />
            <p className="text-brand-text-secondary">
              <span className="font-semibold text-brand-primary">Click to upload</span> or drag and drop
            </p>
            <p className="text-xs text-brand-text-secondary/70">PNG, JPG, or WEBP</p>
          </div>
        </div>
      )}

      {error && <p className="text-red-400 mt-4">{error}</p>}

      <div className="mt-8">
        <button
          onClick={onGenerate}
          disabled={!uploadedImage}
          className="w-full max-w-xs px-8 py-3 text-lg font-semibold text-white bg-gradient-to-r from-brand-primary to-brand-secondary rounded-lg shadow-lg transition-all duration-300 ease-in-out hover:shadow-xl hover:shadow-brand-primary/40 hover:scale-105 disabled:from-gray-600 disabled:to-gray-700 disabled:cursor-not-allowed disabled:scale-100 disabled:shadow-none"
        >
          Generate Styles
        </button>
      </div>
    </div>
  );
};

export default ImageUploader;