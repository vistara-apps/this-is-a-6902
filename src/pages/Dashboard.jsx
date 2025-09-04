import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Plus, TrendingUp, Zap, Target, Eye, MousePointer, Percent } from 'lucide-react';
import { CTAButton } from '../components/ui/CTAButton';
import { AnalyticsChart } from '../components/ui/AnalyticsChart';
import { useAuth } from '../contexts/AuthContext';

const mockCampaigns = [
  {
    id: '1',
    productName: 'Wireless Earbuds',
    totalVariations: 5,
    totalViews: 12500,
    totalClicks: 450,
    ctr: '3.6%',
    createdAt: '2024-01-15',
    status: 'active'
  },
  {
    id: '2',
    productName: 'Smart Watch',
    totalVariations: 3,
    totalViews: 8900,
    totalClicks: 320,
    ctr: '3.6%',
    createdAt: '2024-01-12',
    status: 'completed'
  },
];

const mockPerformanceData = [
  { name: 'Mon', views: 1200, clicks: 45 },
  { name: 'Tue', views: 1800, clicks: 67 },
  { name: 'Wed', views: 2200, clicks: 89 },
  { name: 'Thu', views: 1600, clicks: 54 },
  { name: 'Fri', views: 2800, clicks: 112 },
  { name: 'Sat', views: 3200, clicks: 134 },
  { name: 'Sun', views: 2400, clicks: 98 },
];

export const Dashboard = () => {
  const { user } = useAuth();
  const [campaigns, setCampaigns] = useState(mockCampaigns);

  const totalViews = campaigns.reduce((sum, campaign) => sum + campaign.totalViews, 0);
  const totalClicks = campaigns.reduce((sum, campaign) => sum + campaign.totalClicks, 0);
  const averageCTR = campaigns.length > 0 
    ? ((totalClicks / totalViews) * 100).toFixed(1) + '%'
    : '0%';

  const stats = [
    {
      title: 'Total Campaigns',
      value: campaigns.length,
      icon: Target,
      change: '+2 this week',
      color: 'text-blue-600'
    },
    {
      title: 'Total Views',
      value: totalViews.toLocaleString(),
      icon: Eye,
      change: '+12% vs last week',
      color: 'text-green-600'
    },
    {
      title: 'Total Clicks',
      value: totalClicks.toLocaleString(),
      icon: MousePointer,
      change: '+8% vs last week',
      color: 'text-purple-600'
    },
    {
      title: 'Average CTR',
      value: averageCTR,
      icon: Percent,
      change: '+0.3% vs last week',
      color: 'text-orange-600'
    },
  ];

  return (
    <div className="space-y-8">
      {/* Welcome Section */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-heading font-semibold text-gray-900 mb-2">
            Welcome back, {user?.email?.split('@')[0] || 'there'}! 👋
          </h1>
          <p className="text-text-subtle">
            Here's what's happening with your ad campaigns today.
          </p>
        </div>
        <div className="mt-4 sm:mt-0">
          <Link to="/campaign/create">
            <CTAButton className="w-full sm:w-auto">
              <Plus className="mr-2 h-5 w-5" />
              Create Campaign
            </CTAButton>
          </Link>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <div key={index} className="card">
              <div className="flex items-center justify-between mb-4">
                <div className={`p-2 rounded-lg bg-gray-100 ${stat.color}`}>
                  <Icon className="h-6 w-6" />
                </div>
                <span className="text-sm text-green-600 font-medium">
                  {stat.change}
                </span>
              </div>
              <div className="text-2xl font-bold text-gray-900 mb-1">
                {stat.value}
              </div>
              <div className="text-sm text-text-subtle">
                {stat.title}
              </div>
            </div>
          );
        })}
      </div>

      {/* Performance Chart */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <AnalyticsChart
          title="Weekly Performance"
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

      {/* Recent Campaigns */}
      <div className="card">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-semibold text-gray-900">Recent Campaigns</h2>
          <Link 
            to="/analytics"
            className="text-primary hover:text-blue-600 text-sm font-medium transition-colors"
          >
            View All →
          </Link>
        </div>

        {campaigns.length === 0 ? (
          <div className="text-center py-12">
            <div className="bg-gray-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
              <Zap className="h-8 w-8 text-text-subtle" />
            </div>
            <h3 className="text-lg font-medium text-gray-900 mb-2">No campaigns yet</h3>
            <p className="text-text-subtle mb-6">
              Create your first campaign to start generating viral ads
            </p>
            <Link to="/campaign/create">
              <CTAButton>
                <Plus className="mr-2 h-4 w-4" />
                Create Your First Campaign
              </CTAButton>
            </Link>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="text-left py-3 px-4 font-medium text-text-subtle">Product</th>
                  <th className="text-left py-3 px-4 font-medium text-text-subtle">Variations</th>
                  <th className="text-left py-3 px-4 font-medium text-text-subtle">Views</th>
                  <th className="text-left py-3 px-4 font-medium text-text-subtle">Clicks</th>
                  <th className="text-left py-3 px-4 font-medium text-text-subtle">CTR</th>
                  <th className="text-left py-3 px-4 font-medium text-text-subtle">Status</th>
                  <th className="text-left py-3 px-4 font-medium text-text-subtle">Actions</th>
                </tr>
              </thead>
              <tbody>
                {campaigns.map((campaign) => (
                  <tr key={campaign.id} className="border-b border-gray-100 hover:bg-gray-50">
                    <td className="py-4 px-4">
                      <div className="font-medium text-gray-900">{campaign.productName}</div>
                      <div className="text-sm text-text-subtle">
                        Created {new Date(campaign.createdAt).toLocaleDateString()}
                      </div>
                    </td>
                    <td className="py-4 px-4 text-gray-900">{campaign.totalVariations}</td>
                    <td className="py-4 px-4 text-gray-900">{campaign.totalViews.toLocaleString()}</td>
                    <td className="py-4 px-4 text-gray-900">{campaign.totalClicks.toLocaleString()}</td>
                    <td className="py-4 px-4 text-gray-900">{campaign.ctr}</td>
                    <td className="py-4 px-4">
                      <span className={`inline-flex px-2 py-1 text-xs font-medium rounded-full ${
                        campaign.status === 'active'
                          ? 'bg-green-100 text-green-800'
                          : 'bg-gray-100 text-gray-800'
                      }`}>
                        {campaign.status}
                      </span>
                    </td>
                    <td className="py-4 px-4">
                      <Link
                        to={`/campaign/${campaign.id}`}
                        className="text-primary hover:text-blue-600 text-sm font-medium transition-colors"
                      >
                        View Details →
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Link to="/campaign/create" className="card group hover:shadow-lg transition-shadow cursor-pointer">
          <div className="flex items-center space-x-4">
            <div className="bg-primary/10 p-3 rounded-lg group-hover:bg-primary/20 transition-colors">
              <Plus className="h-6 w-6 text-primary" />
            </div>
            <div>
              <h3 className="font-medium text-gray-900">Create Campaign</h3>
              <p className="text-text-subtle text-sm">Start a new ad campaign</p>
            </div>
          </div>
        </Link>

        <Link to="/analytics" className="card group hover:shadow-lg transition-shadow cursor-pointer">
          <div className="flex items-center space-x-4">
            <div className="bg-green-100 p-3 rounded-lg group-hover:bg-green-200 transition-colors">
              <TrendingUp className="h-6 w-6 text-green-600" />
            </div>
            <div>
              <h3 className="font-medium text-gray-900">View Analytics</h3>
              <p className="text-text-subtle text-sm">Deep dive into performance</p>
            </div>
          </div>
        </Link>

        <div className="card group hover:shadow-lg transition-shadow cursor-pointer opacity-75">
          <div className="flex items-center space-x-4">
            <div className="bg-purple-100 p-3 rounded-lg group-hover:bg-purple-200 transition-colors">
              <Zap className="h-6 w-6 text-purple-600" />
            </div>
            <div>
              <h3 className="font-medium text-gray-900">AI Optimization</h3>
              <p className="text-text-subtle text-sm">Coming soon</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};