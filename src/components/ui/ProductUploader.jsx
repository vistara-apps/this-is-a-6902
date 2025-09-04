import React, { useCallback, useState } from 'react';
import { useDropzone } from 'react-dropzone';
import { Upload, Image as ImageIcon, X, Loader2 } from 'lucide-react';

export const ProductUploader = ({ 
  onImageSelect, 
  variant = 'default',
  className = '' 
}) => {
  const [preview, setPreview] = useState(null);
  const [uploading, setUploading] = useState(false);

  const onDrop = useCallback(async (acceptedFiles) => {
    const file = acceptedFiles[0];
    if (!file) return;

    setUploading(true);
    
    try {
      // Create preview
      const previewUrl = URL.createObjectURL(file);
      setPreview(previewUrl);
      
      // Simulate upload delay
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // In a real app, you'd upload to a service like Supabase Storage
      const mockUrl = previewUrl;
      
      onImageSelect(mockUrl, file);
    } catch (error) {
      console.error('Upload failed:', error);
    } finally {
      setUploading(false);
    }
  }, [onImageSelect]);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'image/*': ['.jpeg', '.jpg', '.png', '.webp']
    },
    multiple: false,
    maxSize: 10 * 1024 * 1024, // 10MB
  });

  const clearPreview = () => {
    if (preview) {
      URL.revokeObjectURL(preview);
      setPreview(null);
    }
  };

  if (variant === 'dragAndDrop') {
    return (
      <div className={`relative ${className}`}>
        {preview ? (
          <div className="relative group">
            <img 
              src={preview} 
              alt="Product preview" 
              className="w-full h-64 object-cover rounded-lg shadow-card"
            />
            <button
              onClick={clearPreview}
              className="absolute top-2 right-2 bg-white rounded-full p-1 shadow-md opacity-0 group-hover:opacity-100 transition-opacity"
            >
              <X className="h-4 w-4 text-gray-600" />
            </button>
            {uploading && (
              <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center rounded-lg">
                <Loader2 className="h-8 w-8 text-white animate-spin" />
              </div>
            )}
          </div>
        ) : (
          <div 
            {...getRootProps()} 
            className={`border-2 border-dashed rounded-lg p-8 text-center cursor-pointer transition-colors ${
              isDragActive 
                ? 'border-primary bg-blue-50' 
                : 'border-gray-300 hover:border-gray-400'
            }`}
          >
            <input {...getInputProps()} />
            <div className="flex flex-col items-center space-y-4">
              <div className="bg-gray-100 rounded-full p-4">
                <Upload className="h-8 w-8 text-text-subtle" />
              </div>
              <div>
                <p className="text-lg font-medium text-gray-900 mb-1">
                  {isDragActive ? 'Drop your image here' : 'Upload product image'}
                </p>
                <p className="text-text-subtle">
                  Drag & drop or click to browse • PNG, JPG up to 10MB
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    );
  }

  return (
    <div className={`card ${className}`}>
      <div className="flex items-center space-x-3 mb-4">
        <ImageIcon className="h-6 w-6 text-primary" />
        <h3 className="text-lg font-medium">Product Image</h3>
      </div>
      
      {preview ? (
        <div className="relative group">
          <img 
            src={preview} 
            alt="Product preview" 
            className="w-full h-48 object-cover rounded-lg"
          />
          <button
            onClick={clearPreview}
            className="absolute top-2 right-2 bg-white rounded-full p-1 shadow-md opacity-0 group-hover:opacity-100 transition-opacity"
          >
            <X className="h-4 w-4 text-gray-600" />
          </button>
        </div>
      ) : (
        <div 
          {...getRootProps()} 
          className={`border-2 border-dashed rounded-lg p-6 text-center cursor-pointer transition-colors ${
            isDragActive 
              ? 'border-primary bg-blue-50' 
              : 'border-gray-300 hover:border-gray-400'
          }`}
        >
          <input {...getInputProps()} />
          <Upload className="h-12 w-12 text-text-subtle mx-auto mb-3" />
          <p className="font-medium text-gray-900 mb-1">
            {isDragActive ? 'Drop it here' : 'Click to upload'}
          </p>
          <p className="text-sm text-text-subtle">
            PNG, JPG up to 10MB
          </p>
        </div>
      )}
    </div>
  );
};