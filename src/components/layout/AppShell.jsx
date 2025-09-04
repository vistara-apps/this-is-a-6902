import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { 
  Sparkles, 
  LayoutDashboard, 
  Plus, 
  BarChart3, 
  User, 
  LogOut,
  Menu,
  X
} from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import { ConnectButton } from '@rainbow-me/rainbowkit';

const navigation = [
  { name: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
  { name: 'Create Campaign', href: '/campaign/create', icon: Plus },
  { name: 'Analytics', href: '/analytics', icon: BarChart3 },
];

export const AppShell = ({ children, variant = 'default' }) => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const { user, signOut } = useAuth();

  const handleSignOut = async () => {
    await signOut();
    navigate('/');
  };

  if (variant === 'dashboard') {
    return (
      <div className="min-h-screen bg-bg">
        {/* Mobile sidebar */}
        <div className={`fixed inset-0 z-50 lg:hidden ${sidebarOpen ? 'block' : 'hidden'}`}>
          <div className="fixed inset-0 bg-black bg-opacity-50" onClick={() => setSidebarOpen(false)} />
          <div className="fixed inset-y-0 left-0 w-64 bg-surface shadow-lg">
            <div className="flex items-center justify-between p-4 border-b">
              <div className="flex items-center space-x-2">
                <Sparkles className="h-6 w-6 text-accent" />
                <span className="font-heading font-semibold text-lg">AdSpark AI</span>
              </div>
              <button onClick={() => setSidebarOpen(false)}>
                <X className="h-6 w-6 text-text-subtle" />
              </button>
            </div>
            <nav className="mt-6 px-4">
              {navigation.map((item) => {
                const isActive = location.pathname === item.href;
                return (
                  <Link
                    key={item.name}
                    to={item.href}
                    className={`flex items-center space-x-3 px-3 py-2 rounded-lg mb-2 transition-colors ${
                      isActive 
                        ? 'bg-primary text-white' 
                        : 'text-text-subtle hover:bg-gray-100 hover:text-gray-900'
                    }`}
                    onClick={() => setSidebarOpen(false)}
                  >
                    <item.icon className="h-5 w-5" />
                    <span className="font-medium">{item.name}</span>
                  </Link>
                );
              })}
            </nav>
          </div>
        </div>

        {/* Desktop sidebar */}
        <div className="hidden lg:fixed lg:inset-y-0 lg:left-0 lg:w-64 lg:bg-surface lg:border-r lg:border-gray-200">
          <div className="flex items-center space-x-2 p-6 border-b">
            <Sparkles className="h-8 w-8 text-accent" />
            <span className="font-heading font-semibold text-xl">AdSpark AI</span>
          </div>
          
          <nav className="mt-6 px-4">
            {navigation.map((item) => {
              const isActive = location.pathname === item.href;
              return (
                <Link
                  key={item.name}
                  to={item.href}
                  className={`flex items-center space-x-3 px-3 py-3 rounded-lg mb-2 transition-colors ${
                    isActive 
                      ? 'bg-primary text-white' 
                      : 'text-text-subtle hover:bg-gray-100 hover:text-gray-900'
                  }`}
                >
                  <item.icon className="h-5 w-5" />
                  <span className="font-medium">{item.name}</span>
                </Link>
              );
            })}
          </nav>

          <div className="absolute bottom-6 left-4 right-4">
            <div className="card p-4">
              <div className="flex items-center space-x-3 mb-3">
                <div className="bg-primary bg-opacity-10 p-2 rounded-lg">
                  <User className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <div className="font-medium text-sm">{user?.email}</div>
                  <div className="text-xs text-text-subtle">Free Plan</div>
                </div>
              </div>
              <ConnectButton />
              <button
                onClick={handleSignOut}
                className="flex items-center space-x-2 text-text-subtle hover:text-gray-900 text-sm mt-3 transition-colors"
              >
                <LogOut className="h-4 w-4" />
                <span>Sign Out</span>
              </button>
            </div>
          </div>
        </div>

        {/* Main content */}
        <div className="lg:pl-64">
          <div className="sticky top-0 z-40 bg-surface border-b border-gray-200 px-4 py-4 lg:px-6">
            <div className="flex items-center justify-between">
              <button
                onClick={() => setSidebarOpen(true)}
                className="lg:hidden p-2 text-text-subtle hover:text-gray-900 transition-colors"
              >
                <Menu className="h-6 w-6" />
              </button>
              <div className="hidden lg:block">
                <h1 className="text-2xl font-heading font-semibold text-gray-900">
                  {navigation.find(item => item.href === location.pathname)?.name || 'Dashboard'}
                </h1>
              </div>
              <div className="lg:hidden">
                <ConnectButton />
              </div>
            </div>
          </div>
          
          <main className="p-4 lg:p-6">
            <div className="max-w-7xl mx-auto">
              {children}
            </div>
          </main>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-bg">
      <header className="sticky top-0 z-40 bg-surface border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <Link to="/" className="flex items-center space-x-2">
              <Sparkles className="h-8 w-8 text-accent" />
              <span className="font-heading font-semibold text-xl">AdSpark AI</span>
            </Link>
            <ConnectButton />
          </div>
        </div>
      </header>
      <main>{children}</main>
    </div>
  );
};