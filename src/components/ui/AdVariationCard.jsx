import React, { useState } from 'react';
import { Download, Share2, BarChart3, Edit3, Instagram, Play, Loader2 } from 'lucide-react';

export const AdVariationCard = ({ 
  variation, 
  variant = 'default',
  onEdit,
  onDownload,
  onShare,
  onPost
}) => {
  const [posting, setPosting] = useState(false);

  const handlePost = async () => {
    if (!onPost) return;
    
    setPosting(true);
    try {
      await onPost(variation);
    } catch (error) {
      console.error('Failed to post:', error);
    } finally {
      setPosting(false);
    }
  };

  const platformIcon = {
    instagram: Instagram,
    tiktok: Play,
  };

  const PlatformIcon = platformIcon[variation.platform] || Instagram;

  if (variant === 'withStats') {
    return (
      <div className="card hover:shadow-lg transition-shadow">
        <div className="relative group">
          <img 
            src={variation.imageUrl} 
            alt="Ad variation" 
            className="w-full h-48 object-cover rounded-lg mb-4"
          />
          <div className="absolute inset-0 bg-black bg-opacity-50 opacity-0 group-hover:opacity-100 transition-opacity rounded-lg flex items-center justify-center">
            <div className="flex space-x-2">
              <button 
                onClick={() => onEdit?.(variation)}
                className="bg-white text-gray-900 p-2 rounded-lg hover:bg-gray-100 transition-colors"
              >
                <Edit3 className="h-4 w-4" />
              </button>
              <button 
                onClick={() => onDownload?.(variation)}
                className="bg-white text-gray-900 p-2 rounded-lg hover:bg-gray-100 transition-colors"
              >
                <Download className="h-4 w-4" />
              </button>
              <button 
                onClick={() => onShare?.(variation)}
                className="bg-white text-gray-900 p-2 rounded-lg hover:bg-gray-100 transition-colors"
              >
                <Share2 className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center space-x-2">
            <PlatformIcon className="h-5 w-5 text-primary" />
            <span className="text-sm font-medium capitalize">{variation.platform}</span>
          </div>
          <span className="text-xs text-text-subtle bg-gray-100 px-2 py-1 rounded">
            {variation.concept}
          </span>
        </div>

        <div className="space-y-2 mb-4">
          <p className="font-medium text-gray-900">{variation.textOverlay}</p>
          <p className="text-primary font-medium">{variation.cta}</p>
        </div>

        {variation.performanceMetrics && (
          <div className="border-t pt-4">
            <div className="flex items-center space-x-2 mb-3">
              <BarChart3 className="h-4 w-4 text-text-subtle" />
              <span className="text-sm font-medium text-text-subtle">Performance</span>
            </div>
            <div className="grid grid-cols-3 gap-3 text-center">
              <div>
                <div className="text-lg font-semibold text-gray-900">
                  {variation.performanceMetrics.views || 0}
                </div>
                <div className="text-xs text-text-subtle">Views</div>
              </div>
              <div>
                <div className="text-lg font-semibold text-gray-900">
                  {variation.performanceMetrics.clicks || 0}
                </div>
                <div className="text-xs text-text-subtle">Clicks</div>
              </div>
              <div>
                <div className="text-lg font-semibold text-gray-900">
                  {variation.performanceMetrics.ctr || '0%'}
                </div>
                <div className="text-xs text-text-subtle">CTR</div>
              </div>
            </div>
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="card hover:shadow-lg transition-shadow">
      <div className="relative group">
        <img 
          src={variation.imageUrl} 
          alt="Ad variation" 
          className="w-full h-48 object-cover rounded-lg mb-4"
        />
        <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity">
          <div className="flex space-x-1">
            <button 
              onClick={() => onDownload?.(variation)}
              className="bg-white text-gray-900 p-1.5 rounded shadow-md hover:bg-gray-100 transition-colors"
            >
              <Download className="h-4 w-4" />
            </button>
            <button 
              onClick={() => onShare?.(variation)}
              className="bg-white text-gray-900 p-1.5 rounded shadow-md hover:bg-gray-100 transition-colors"
            >
              <Share2 className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center space-x-2">
          <PlatformIcon className="h-5 w-5 text-primary" />
          <span className="text-sm font-medium capitalize">{variation.platform}</span>
        </div>
        <span className="text-xs text-text-subtle bg-gray-100 px-2 py-1 rounded">
          {variation.concept}
        </span>
      </div>

      <div className="space-y-3">
        <p className="font-medium text-gray-900">{variation.textOverlay}</p>
        <p className="text-primary font-medium">{variation.cta}</p>
        
        <button
          onClick={handlePost}
          disabled={posting}
          className="btn-primary w-full disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2"
        >
          {posting ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              <span>Posting...</span>
            </>
          ) : (
            <>
              <PlatformIcon className="h-4 w-4" />
              <span>Post to {variation.platform}</span>
            </>
          )}
        </button>
      </div>
    </div>
  );
};