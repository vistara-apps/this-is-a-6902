import React, { useState } from 'react';
import { Calendar, Filter, Download, TrendingUp, TrendingDown } from 'lucide-react';
import { AnalyticsChart } from '../components/ui/AnalyticsChart';
import { CTAButton } from '../components/ui/CTAButton';

const mockAnalyticsData = {
  overview: {
    totalCampaigns: 12,
    totalVariations: 45,
    totalViews: 125000,
    totalClicks: 4500,
    totalConversions: 180,
    averageCTR: 3.6,
    averageConversionRate: 4.0,
    totalSpend: 2400,
    totalRevenue: 12000,
    roas: 5.0
  },
  performanceData: [
    { name: 'Week 1', views: 18000, clicks: 650, conversions: 26, spend: 300 },
    { name: 'Week 2', views: 22000, clicks: 810, conversions: 32, spend: 350 },
    { name: 'Week 3', views: 28000, clicks: 980, conversions: 42, spend: 400 },
    { name: 'Week 4', views: 32000, clicks: 1150, conversions: 48, spend: 450 },
    { name: 'Week 5', views: 25000, clicks: 900, conversions: 32, spend: 380 },
  ],
  platformData: [
    { name: 'Instagram', value: 65, color: '#E1306C' },
    { name: 'TikTok', value: 35, color: '#000000' },
  ],
  topVariations: [
    {
      id: '1',
      productName: 'Wireless Earbuds',
      concept: 'Lifestyle Shot',
      platform: 'Instagram',
      views: 12500,
      clicks: 450,
      ctr: 3.6,
      conversions: 18,
      conversionRate: 4.0
    },
    {
      id: '2',
      productName: 'Smart Watch',
      concept: 'Product Showcase',
      platform: 'TikTok',
      views: 8900,
      clicks: 320,
      ctr: 3.6,
      conversions: 12,
      conversionRate: 3.8
    },
    {
      id: '3',
      productName: 'Fitness Tracker',
      concept: 'Social Proof',
      platform: 'Instagram',
      views: 7200,
      clicks: 288,
      ctr: 4.0,
      conversions: 15,
      conversionRate: 5.2
    }
  ]
};

export const Analytics = () => {
  const [timeRange, setTimeRange] = useState('30d');
  const [selectedMetric, setSelectedMetric] = useState('views');

  const { overview, performanceData, platformData, topVariations } = mockAnalyticsData;

  const formatNumber = (num) => {
    if (num >= 1000000) return (num / 1000000).toFixed(1) + 'M';
    if (num >= 1000) return (num / 1000).toFixed(1) + 'K';
    return num.toString();
  };

  const formatCurrency = (num) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(num);
  };

  const metrics = [
    {
      title: 'Total Views',
      value: formatNumber(overview.totalViews),
      change: '+12.5%',
      trend: 'up',
      color: 'text-blue-600'
    },
    {
      title: 'Total Clicks',
      value: formatNumber(overview.totalClicks),
      change: '+8.3%',
      trend: 'up',
      color: 'text-green-600'
    },
    {
      title: 'Average CTR',
      value: overview.averageCTR + '%',
      change: '+0.3%',
      trend: 'up',
      color: 'text-purple-600'
    },
    {
      title: 'Conversions',
      value: overview.totalConversions.toString(),
      change: '+15.2%',
      trend: 'up',
      color: 'text-orange-600'
    },
    {
      title: 'Conv. Rate',
      value: overview.averageConversionRate + '%',
      change: '+2.1%',
      trend: 'up',
      color: 'text-indigo-600'
    },
    {
      title: 'ROAS',
      value: overview.roas.toFixed(1) + 'x',
      change: '+18.7%',
      trend: 'up',
      color: 'text-green-600'
    },
    {
      title: 'Total Spend',
      value: formatCurrency(overview.totalSpend),
      change: '+5.8%',
      trend: 'up',
      color: 'text-red-600'
    },
    {
      title: 'Revenue',
      value: formatCurrency(overview.totalRevenue),
      change: '+22.4%',
      trend: 'up',
      color: 'text-green-600'
    }
  ];

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-heading font-semibold text-gray-900 mb-2">
            Analytics & Performance
          </h1>
          <p className="text-text-subtle">
            Deep insights into your ad campaign performance and optimization opportunities.
          </p>
        </div>
        
        <div className="flex items-center space-x-3 mt-4 sm:mt-0">
          <select
            value={timeRange}
            onChange={(e) => setTimeRange(e.target.value)}
            className="input text-sm"
          >
            <option value="7d">Last 7 days</option>
            <option value="30d">Last 30 days</option>
            <option value="90d">Last 90 days</option>
          </select>
          
          <CTAButton variant="secondary" size="sm">
            <Download className="mr-2 h-4 w-4" />
            Export
          </CTAButton>
        </div>
      </div>

      {/* Key Metrics Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-4">
        {metrics.map((metric, index) => {
          const TrendIcon = metric.trend === 'up' ? TrendingUp : TrendingDown;
          const trendColor = metric.trend === 'up' ? 'text-green-600' : 'text-red-600';
          
          return (
            <div key={index} className="card p-4">
              <div className="text-2xl font-bold text-gray-900 mb-1">
                {metric.value}
              </div>
              <div className="text-xs text-text-subtle mb-2">
                {metric.title}
              </div>
              <div className={`flex items-center text-xs ${trendColor}`}>
                <TrendIcon className="h-3 w-3 mr-1" />
                {metric.change}
              </div>
            </div>
          );
        })}
      </div>

      {/* Performance Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <AnalyticsChart
          title="Performance Over Time"
          data={performanceData}
          variant="line"
          dataKey={selectedMetric}
          xAxisKey="name"
        />
        <AnalyticsChart
          title="Platform Distribution"
          data={platformData}
          variant="pie"
          dataKey="value"
          xAxisKey="name"
        />
      </div>

      {/* Detailed Performance Chart */}
      <div className="card">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-semibold text-gray-900">Detailed Performance Metrics</h2>
          <div className="flex items-center space-x-2">
            <label className="text-sm font-medium text-text-subtle">Metric:</label>
            <select
              value={selectedMetric}
              onChange={(e) => setSelectedMetric(e.target.value)}
              className="input text-sm"
            >
              <option value="views">Views</option>
              <option value="clicks">Clicks</option>
              <option value="conversions">Conversions</option>
              <option value="spend">Spend</option>
            </select>
          </div>
        </div>
        
        <AnalyticsChart
          data={performanceData}
          variant="bar"
          dataKey={selectedMetric}
          xAxisKey="name"
        />
      </div>

      {/* Top Performing Variations */}
      <div className="card">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-semibold text-gray-900">Top Performing Variations</h2>
          <div className="flex items-center space-x-2 text-sm text-text-subtle">
            <TrendingUp className="h-4 w-4" />
            <span>Sorted by conversion rate</span>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="text-left py-3 px-4 font-medium text-text-subtle">Product</th>
                <th className="text-left py-3 px-4 font-medium text-text-subtle">Concept</th>
                <th className="text-left py-3 px-4 font-medium text-text-subtle">Platform</th>
                <th className="text-left py-3 px-4 font-medium text-text-subtle">Views</th>
                <th className="text-left py-3 px-4 font-medium text-text-subtle">Clicks</th>
                <th className="text-left py-3 px-4 font-medium text-text-subtle">CTR</th>
                <th className="text-left py-3 px-4 font-medium text-text-subtle">Conversions</th>
                <th className="text-left py-3 px-4 font-medium text-text-subtle">Conv. Rate</th>
              </tr>
            </thead>
            <tbody>
              {topVariations.map((variation, index) => (
                <tr key={variation.id} className="border-b border-gray-100 hover:bg-gray-50">
                  <td className="py-4 px-4 font-medium text-gray-900">{variation.productName}</td>
                  <td className="py-4 px-4 text-gray-700">{variation.concept}</td>
                  <td className="py-4 px-4">
                    <span className="inline-flex px-2 py-1 text-xs font-medium bg-gray-100 text-gray-700 rounded-full">
                      {variation.platform}
                    </span>
                  </td>
                  <td className="py-4 px-4 text-gray-900">{formatNumber(variation.views)}</td>
                  <td className="py-4 px-4 text-gray-900">{formatNumber(variation.clicks)}</td>
                  <td className="py-4 px-4 text-gray-900">{variation.ctr}%</td>
                  <td className="py-4 px-4 text-gray-900">{variation.conversions}</td>
                  <td className="py-4 px-4">
                    <span className={`font-medium ${
                      variation.conversionRate >= 5 ? 'text-green-600' :
                      variation.conversionRate >= 4 ? 'text-orange-600' : 'text-gray-900'
                    }`}>
                      {variation.conversionRate}%
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* AI Insights */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="card">
          <h3 className="text-lg font-medium text-gray-900 mb-4">Key Insights</h3>
          <div className="space-y-4">
            <div className="bg-green-50 border border-green-200 rounded-lg p-4">
              <h4 className="font-medium text-green-900 mb-2">🎯 Best Performing Concept</h4>
              <p className="text-green-800 text-sm">
                "Social Proof" variations are converting 30% better than other concepts. 
                Consider creating more user testimonial style ads.
              </p>
            </div>
            
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
              <h4 className="font-medium text-blue-900 mb-2">📱 Platform Performance</h4>
              <p className="text-blue-800 text-sm">
                Instagram ads have 25% higher CTR, while TikTok ads generate 40% more views. 
                Optimize budget allocation accordingly.
              </p>
            </div>
          </div>
        </div>

        <div className="card">
          <h3 className="text-lg font-medium text-gray-900 mb-4">Optimization Opportunities</h3>
          <div className="space-y-4">
            <div className="bg-orange-50 border border-orange-200 rounded-lg p-4">
              <h4 className="font-medium text-orange-900 mb-2">⚡ Quick Wins</h4>
              <p className="text-orange-800 text-sm">
                Pause underperforming "Product Showcase" variations and reallocate 
                budget to top performers for 15-20% ROAS improvement.
              </p>
            </div>
            
            <div className="bg-purple-50 border border-purple-200 rounded-lg p-4">
              <h4 className="font-medium text-purple-900 mb-2">🔮 AI Recommendations</h4>
              <p className="text-purple-800 text-sm">
                Based on your data, test variations with emotional headlines, 
                user-generated content, and time-sensitive offers.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};