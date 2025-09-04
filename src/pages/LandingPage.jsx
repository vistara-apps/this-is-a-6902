import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  Sparkles, 
  Zap, 
  Target, 
  BarChart3, 
  ArrowRight, 
  Check,
  Play,
  Instagram
} from 'lucide-react';
import { ConnectButton } from '@rainbow-me/rainbowkit';
import { CTAButton } from '../components/ui/CTAButton';
import { AuthModal } from '../components/auth/AuthModal';

const features = [
  {
    icon: Zap,
    title: 'AI-Powered Ad Generation',
    description: 'Upload one product image and get 3-5 unique ad variations instantly, tailored for each platform.',
  },
  {
    icon: Target,
    title: 'Automated Social Posting',
    description: 'Schedule and publish your generated ads directly to Instagram and TikTok test accounts.',
  },
  {
    icon: BarChart3,
    title: 'Smart Performance Analysis',
    description: 'AI agent analyzes performance and suggests optimized remixes for better engagement.',
  },
];

const testimonials = [
  {
    name: 'Sarah Chen',
    title: 'Solo Founder',
    content: 'AdSpark AI helped me test 15 different ad variations in one day. Found my winning creative in hours, not weeks.',
    avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b647?w=100&h=100&fit=crop&crop=face',
  },
  {
    name: 'Marcus Rodriguez',
    title: 'Marketing Director',
    content: 'The AI remix feature is game-changing. It automatically optimizes our ads based on real performance data.',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face',
  },
];

const pricingTiers = [
  {
    name: 'Free',
    price: '$0',
    description: 'Perfect for getting started',
    features: [
      '5 ad generations per month',
      'Basic templates',
      'Instagram posting',
      'Basic analytics',
    ],
    cta: 'Start Free',
    popular: false,
  },
  {
    name: 'Pro',
    price: '$29',
    description: 'For growing businesses',
    features: [
      '50 ad generations per month',
      'Advanced AI variations',
      'Instagram + TikTok posting',
      'Performance analytics',
      'A/B testing setup',
    ],
    cta: 'Start Pro Trial',
    popular: true,
  },
  {
    name: 'Scale',
    price: '$79',
    description: 'For serious marketers',
    features: [
      'Unlimited ad generations',
      'AI growth hacking agent',
      'Advanced analytics',
      'Priority support',
      'Custom integrations',
    ],
    cta: 'Start Scale Trial',
    popular: false,
  },
];

export const LandingPage = () => {
  const [showAuthModal, setShowAuthModal] = useState(false);

  return (
    <div className="min-h-screen bg-bg">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-surface/80 backdrop-blur-md border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-2">
              <Sparkles className="h-8 w-8 text-accent" />
              <span className="font-heading font-semibold text-xl">AdSpark AI</span>
            </div>
            
            <nav className="hidden md:flex items-center space-x-8">
              <a href="#features" className="text-text-subtle hover:text-gray-900 transition-colors">
                Features
              </a>
              <a href="#pricing" className="text-text-subtle hover:text-gray-900 transition-colors">
                Pricing
              </a>
              <Link to="/pricing" className="text-text-subtle hover:text-gray-900 transition-colors">
                Demo
              </Link>
            </nav>

            <div className="flex items-center space-x-4">
              <ConnectButton />
              <CTAButton 
                onClick={() => setShowAuthModal(true)}
                className="hidden sm:inline-flex"
              >
                Get Started
              </CTAButton>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative py-20 sm:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="mb-8">
              <span className="inline-flex items-center space-x-2 bg-accent/10 text-accent px-4 py-2 rounded-full text-sm font-medium">
                <Sparkles className="h-4 w-4" />
                <span>AI-Powered Ad Creation</span>
              </span>
            </div>
            
            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-heading font-semibold text-gray-900 mb-6">
              Turn one product image into a{' '}
              <span className="text-primary">viral ad campaign</span>, instantly.
            </h1>
            
            <p className="text-xl text-text-subtle max-w-3xl mx-auto mb-10">
              Generate multiple social media ad variations from a single product image and automate 
              posting to test for peak performance. Perfect for solo founders and marketers.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-4">
              <CTAButton 
                size="lg"
                onClick={() => setShowAuthModal(true)}
                className="w-full sm:w-auto"
              >
                Start Creating Ads Free
                <ArrowRight className="ml-2 h-5 w-5" />
              </CTAButton>
              
              <CTAButton 
                variant="secondary" 
                size="lg"
                className="w-full sm:w-auto"
              >
                <Play className="mr-2 h-5 w-5" />
                Watch Demo
              </CTAButton>
            </div>

            <div className="mt-12 text-center">
              <p className="text-sm text-text-subtle mb-4">Trusted by 1000+ marketers</p>
              <div className="flex items-center justify-center space-x-8 opacity-60">
                <Instagram className="h-8 w-8" />
                <Play className="h-8 w-8" />
                <Sparkles className="h-8 w-8" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 bg-surface">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-heading font-semibold text-gray-900 mb-4">
              Everything you need to go viral
            </h2>
            <p className="text-xl text-text-subtle max-w-2xl mx-auto">
              From AI generation to automated posting and performance optimization - all in one platform.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <div key={index} className="card text-center group hover:shadow-lg transition-shadow">
                  <div className="bg-primary/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:bg-primary/20 transition-colors">
                    <Icon className="h-8 w-8 text-primary" />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-4">{feature.title}</h3>
                  <p className="text-text-subtle leading-relaxed">{feature.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Social Proof Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-heading font-semibold text-gray-900 mb-4">
              Loved by marketers worldwide
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="card">
                <p className="text-gray-900 mb-6 text-lg leading-relaxed">
                  "{testimonial.content}"
                </p>
                <div className="flex items-center space-x-3">
                  <img 
                    src={testimonial.avatar} 
                    alt={testimonial.name}
                    className="w-12 h-12 rounded-full object-cover"
                  />
                  <div>
                    <div className="font-semibold text-gray-900">{testimonial.name}</div>
                    <div className="text-text-subtle text-sm">{testimonial.title}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-20 bg-surface">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-heading font-semibold text-gray-900 mb-4">
              Choose your plan
            </h2>
            <p className="text-xl text-text-subtle max-w-2xl mx-auto">
              Start free and scale as your campaigns grow. No hidden fees, cancel anytime.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {pricingTiers.map((tier, index) => (
              <div 
                key={index} 
                className={`card relative ${tier.popular ? 'ring-2 ring-primary shadow-xl' : ''}`}
              >
                {tier.popular && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <span className="bg-primary text-white px-4 py-1 rounded-full text-sm font-medium">
                      Most Popular
                    </span>
                  </div>
                )}
                
                <div className="text-center mb-8">
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">{tier.name}</h3>
                  <div className="text-4xl font-bold text-gray-900 mb-2">
                    {tier.price}
                    {tier.price !== '$0' && <span className="text-lg text-text-subtle">/month</span>}
                  </div>
                  <p className="text-text-subtle">{tier.description}</p>
                </div>

                <ul className="space-y-3 mb-8">
                  {tier.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center space-x-3">
                      <Check className="h-5 w-5 text-accent flex-shrink-0" />
                      <span className="text-gray-700">{feature}</span>
                    </li>
                  ))}
                </ul>

                <CTAButton 
                  variant={tier.popular ? 'primary' : 'secondary'}
                  className="w-full"
                  onClick={() => setShowAuthModal(true)}
                >
                  {tier.cta}
                </CTAButton>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl sm:text-4xl font-heading font-semibold text-gray-900 mb-6">
            Ready to create your first viral ad?
          </h2>
          <p className="text-xl text-text-subtle mb-10">
            Join thousands of marketers who are already using AdSpark AI to generate 
            winning ad campaigns in minutes, not hours.
          </p>
          <CTAButton 
            size="lg"
            onClick={() => setShowAuthModal(true)}
          >
            Start Creating Ads Now
            <ArrowRight className="ml-2 h-5 w-5" />
          </CTAButton>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between">
            <div className="flex items-center space-x-2 mb-4 md:mb-0">
              <Sparkles className="h-6 w-6 text-accent" />
              <span className="font-heading font-semibold text-lg">AdSpark AI</span>
            </div>
            <div className="text-gray-400 text-sm">
              © 2024 AdSpark AI. All rights reserved.
            </div>
          </div>
        </div>
      </footer>

      {/* Auth Modal */}
      {showAuthModal && (
        <AuthModal onClose={() => setShowAuthModal(false)} />
      )}
    </div>
  );
};