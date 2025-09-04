import React from 'react';
import { Instagram, Play } from 'lucide-react';

const platforms = [
  { id: 'instagram', name: 'Instagram', icon: Instagram, color: 'bg-pink-500' },
  { id: 'tiktok', name: 'TikTok', icon: Play, color: 'bg-black' },
];

export const PlatformSelector = ({ 
  selected = [], 
  onChange, 
  variant = 'checkboxGroup' 
}) => {
  const handleToggle = (platformId) => {
    const newSelected = selected.includes(platformId)
      ? selected.filter(id => id !== platformId)
      : [...selected, platformId];
    onChange(newSelected);
  };

  if (variant === 'dropdown') {
    return (
      <div className="relative">
        <select
          value={selected[0] || ''}
          onChange={(e) => onChange([e.target.value])}
          className="input pr-10 appearance-none"
        >
          <option value="">Select platform</option>
          {platforms.map((platform) => (
            <option key={platform.id} value={platform.id}>
              {platform.name}
            </option>
          ))}
        </select>
        <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none">
          <svg className="h-5 w-5 text-text-subtle" fill="currentColor" viewBox="0 0 20 20">
            <path
              fillRule="evenodd"
              d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z"
              clipRule="evenodd"
            />
          </svg>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      <label className="block text-sm font-medium text-gray-700">
        Select Platforms
      </label>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {platforms.map((platform) => {
          const isSelected = selected.includes(platform.id);
          const Icon = platform.icon;
          
          return (
            <button
              key={platform.id}
              onClick={() => handleToggle(platform.id)}
              className={`flex items-center space-x-3 p-4 rounded-lg border-2 transition-all ${
                isSelected
                  ? 'border-primary bg-blue-50 text-primary'
                  : 'border-gray-200 hover:border-gray-300 text-gray-700'
              }`}
            >
              <div className={`p-2 rounded-lg text-white ${platform.color}`}>
                <Icon className="h-5 w-5" />
              </div>
              <div className="text-left">
                <div className="font-medium">{platform.name}</div>
                <div className="text-sm text-text-subtle">
                  Optimized for {platform.name.toLowerCase()} ads
                </div>
              </div>
              {isSelected && (
                <div className="ml-auto">
                  <div className="w-5 h-5 bg-primary rounded-full flex items-center justify-center">
                    <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                      <path
                        fillRule="evenodd"
                        d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                        clipRule="evenodd"
                      />
                    </svg>
                  </div>
                </div>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
};