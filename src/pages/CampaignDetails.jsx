import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Sparkles, TrendingUp } from 'lucide-react';
import { AdVariationCard } from '../components/ui/AdVariationCard';
import { AnalyticsChart } from '../components/ui/AnalyticsChart';
import { CTAButton } from '../components/ui/CTAButton';

const mockCampaign = {
  id: '1',
  productName: 'Wireless Earbuds',
  initialImageUrl: 'https://images.unsplash.com/photo-1572569511254-d8f925fe2cbb?w=400',
  createdAt: '2024-01-15',
  variations: [
    {
      id: 'v1',
      imageUrl: 'https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=400',
      textOverlay: 'Transform your music experience',
      cta: 'Get Yours Today',
      platform: 'instagram',
      concept: 'lifestyle shot',
      performanceMetrics: {
        views: 4500,
        clicks: 180,
        ctr: '4.0%',
        conversions: 12
      }
    },
    {
      id: 'v2',
      imageUrl: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=400',
      textOverlay: 'Wireless Earbuds - Game Changer',
      cta: 'Shop Now',
      platform: 'instagram',
      concept: 'product showcase',
      performanceMetrics: {
        views: 3200,
        clicks: 96,
        ctr: '3.0%',
        conversions: 8
      }
    },
    {
      id: 'v3',
      imageUrl: 'https://images.unsplash.com/photo-1556742502-ec7c0e9f34b1?w=400',
      textOverlay: 'Join thousands who love these earbuds',
      cta: 'Order Today',
      platform: 'tiktok',
      concept: 'social proof',
      performanceMetrics: {
        views: 5800,
        clicks: 174,
        ctr: '3.0%',
        conversions: 15
      }
    }
  ]
};

const mockPerformanceData = [
  { name: 'Day 1', views: 800, clicks: 25 },
  { name: 'Day 2', views: 1200, clicks: 42 },
  { name: 'Day 3', views: 1800, clicks: 67 },
  { name: 'Day 4', views: 1400, clicks: 56 },
  { name: 'Day 5', views: 2200, clicks: 89 },
  { name: 'Day 6', views: 2800, clicks: 112 },
  { name: 'Day 7', views: 2200, clicks: 98 },
];

export const CampaignDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [campaign, setCampaign] = useState(mockCampaign);

  const totalViews = campaign.variations.reduce((sum, v) => sum + (v.performanceMetrics?.views || 0), 0);
  const totalClicks = campaign.variations.reduce((sum, v) => sum + (v.performanceMetrics?.clicks || 0), 0);
  const totalConversions = campaign.variations.reduce((sum, v) => sum + (v.performanceMetrics?.conversions || 0), 0);
  const averageCTR = totalViews > 0 ? ((totalClicks / totalViews) * 100).toFixed(1) + '%' : '0%';

  const handleEditVariation = (variation) => {
    console.log('Editing variation:', variation);
    // Implement edit functionality
  };

  const handleDownloadVariation = (variation) => {
    console.log('Downloading variation:', variation);
    // Implement download functionality
  };

  const handleShareVariation = (variation) => {
    console.log('Sharing variation:', variation);
    // Implement share functionality
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <button
            onClick={() => navigate('/dashboard')}
            className="flex items-center text-text-subtle hover:text-gray-900 transition-colors"
          >
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Dashboard
          </button>
          <div>
            <h1 className="text-2xl font-heading font-semibold text-gray-900">
              {campaign.productName}
            </h1>
            <p className="text-text-subtle">
              Created {new Date(campaign.createdAt).toLocaleDateString()}
            </p>
          </div>
        </div>
        
        <CTAButton>
          <Sparkles className="mr-2 h-4 w-4" />
          Generate More Variations
        </CTAButton>
      </div>

      {/* Performance Overview */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="card">
          <div className="text-2xl font-bold text-gray-900 mb-1">
            {campaign.variations.length}
          </div>
          <div className="text-sm text-text-subtle">Ad Variations</div>
        </div>
        
        <div className="card">
          <div className="text-2xl font-bold text-gray-900 mb-1">
            {totalViews.toLocaleString()}
          </div>
          <div className="text-sm text-text-subtle">Total Views</div>
        </div>
        
        <div className="card">
          <div className="text-2xl font-bold text-gray-900 mb-1">
            {totalClicks.toLocaleString()}
          </div>
          <div className="text-sm text-text-subtle">Total Clicks</div>
        </div>
        
        <div className="card">
          <div className="text-2xl font-bold text-gray-900 mb-1">
            {averageCTR}
          </div>
          <div className="text-sm text-text-subtle">Average CTR</div>
        </div>
      </div>

      {/* Performance Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <AnalyticsChart
          title="Daily Performance"
          data={mockPerformanceData}
          variant="line"
          dataKey="views"
          xAxisKey="name"
        />
        <AnalyticsChart
          title="Click Performance"
          data={mockPerformanceData}
          variant="bar"
          dataKey="clicks"
          xAxisKey="name"
        />
      </div>

      {/* Ad Variations */}
      <div>
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-semibold text-gray-900">Ad Variations</h2>
          <div className="flex items-center space-x-2 text-sm text-text-subtle">
            <TrendingUp className="h-4 w-4" />
            <span>Sorted by performance</span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {campaign.variations
            .sort((a, b) => (b.performanceMetrics?.ctr || 0) - (a.performanceMetrics?.ctr || 0))
            .map((variation) => (
              <AdVariationCard
                key={variation.id}
                variation={variation}
                variant="withStats"
                onEdit={handleEditVariation}
                onDownload={handleDownloadVariation}
                onShare={handleShareVariation}
              />
            ))}
        </div>
      </div>

      {/* AI Insights */}
      <div className="card">
        <div className="flex items-center space-x-2 mb-4">
          <Sparkles className="h-5 w-5 text-accent" />
          <h3 className="text-lg font-medium text-gray-900">AI Insights & Recommendations</h3>
        </div>
        
        <div className="space-y-4">
          <div className="bg-green-50 border border-green-200 rounded-lg p-4">
            <h4 className="font-medium text-green-900 mb-2">Top Performer</h4>
            <p className="text-green-800 text-sm">
              Your "lifestyle shot" variation is performing 33% better than average. 
              Consider creating more variations with similar emotional appeal.
            </p>
          </div>
          
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
            <h4 className="font-medium text-blue-900 mb-2">Optimization Opportunity</h4>
            <p className="text-blue-800 text-sm">
              Your TikTok variations are getting high views but lower click-through rates. 
              Try adding stronger call-to-action overlays or more urgent language.
            </p>
          </div>
          
          <div className="bg-orange-50 border border-orange-200 rounded-lg p-4">
            <h4 className="font-medium text-orange-900 mb-2">Remix Suggestion</h4>
            <p className="text-orange-800 text-sm">
              Based on your top performer, try variations with "Transform your [product benefit]" 
              headlines combined with lifestyle imagery for your next campaign.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};