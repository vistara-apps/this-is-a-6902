import React, { useState } from 'react';
import { Check, Sparkles, Zap, Crown, ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';
import { CTAButton } from '../components/ui/CTAButton';
import { usePaymentContext } from '../hooks/usePaymentContext';
import { AuthModal } from '../components/auth/AuthModal';

const pricingTiers = [
  {
    name: 'Free',
    price: '$0',
    description: 'Perfect for getting started',
    icon: Sparkles,
    features: [
      '5 ad generations per month',
      'Basic templates',
      'Instagram posting only',
      'Basic analytics',
      'Community support',
    ],
    limitations: [
      'No TikTok integration',
      'Limited AI features',
      'Basic templates only'
    ],
    cta: 'Start Free',
    popular: false,
    paymentRequired: false,
  },
  {
    name: 'Pro',
    price: '$29',
    description: 'For growing businesses',
    icon: Zap,
    features: [
      '50 ad generations per month',
      'Advanced AI variations',
      'Instagram + TikTok posting',
      'Performance analytics',
      'A/B testing setup',
      'Priority support',
      'Custom templates',
    ],
    limitations: [],
    cta: 'Start Pro Trial',
    popular: true,
    paymentRequired: true,
    amount: '$29.00',
  },
  {
    name: 'Scale',
    price: '$79',
    description: 'For serious marketers',
    icon: Crown,
    features: [
      'Unlimited ad generations',
      'AI growth hacking agent',
      'Advanced analytics & insights',
      'Multi-account management',
      'Custom integrations',
      'Dedicated support',
      'White-label options',
      'API access',
    ],
    limitations: [],
    cta: 'Start Scale Trial',
    popular: false,
    paymentRequired: true,
    amount: '$79.00',
  },
];

const faqs = [
  {
    question: 'How does the AI ad generation work?',
    answer: 'Our AI analyzes your product image and generates multiple unique ad variations with different visual styles, text overlays, and calls-to-action optimized for each platform.'
  },
  {
    question: 'Can I connect multiple social media accounts?',
    answer: 'Yes! Pro and Scale plans allow you to connect multiple Instagram and TikTok accounts for testing and posting across different profiles.'
  },
  {
    question: 'What happens to my ads after the trial ends?',
    answer: 'Your generated ads remain yours forever. However, new generations and advanced features require an active subscription.'
  },
  {
    question: 'Do you support other platforms besides Instagram and TikTok?',
    answer: 'Currently we focus on Instagram and TikTok for optimal results. Facebook, YouTube, and other platforms are on our roadmap.'
  },
  {
    question: 'Is there a refund policy?',
    answer: 'Yes! We offer a 14-day money-back guarantee on all paid plans. No questions asked.'
  },
];

export const Pricing = () => {
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [selectedTier, setSelectedTier] = useState(null);
  const [processing, setProcessing] = useState(false);
  const [paid, setPaid] = useState(false);
  const { createSession } = usePaymentContext();

  const handleSelectPlan = async (tier) => {
    if (!tier.paymentRequired) {
      setShowAuthModal(true);
      return;
    }

    setSelectedTier(tier);
    setProcessing(true);

    try {
      await createSession(tier.amount);
      setPaid(true);
      // After successful payment, show auth modal or redirect to dashboard
      setShowAuthModal(true);
    } catch (error) {
      console.error('Payment failed:', error);
      alert('Payment failed. Please try again.');
    } finally {
      setProcessing(false);
    }
  };

  return (
    <div className="min-h-screen bg-bg">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-surface/80 backdrop-blur-md border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <Link to="/" className="flex items-center space-x-2">
              <Sparkles className="h-8 w-8 text-accent" />
              <span className="font-heading font-semibold text-xl">AdSpark AI</span>
            </Link>
            
            <Link 
              to="/"
              className="flex items-center text-text-subtle hover:text-gray-900 transition-colors"
            >
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Home
            </Link>
          </div>
        </div>
      </header>

      <div className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Hero Section */}
          <div className="text-center mb-16">
            <h1 className="text-4xl sm:text-5xl font-heading font-semibold text-gray-900 mb-6">
              Choose the perfect plan for your{' '}
              <span className="text-primary">ad campaigns</span>
            </h1>
            <p className="text-xl text-text-subtle max-w-3xl mx-auto mb-8">
              Start free and scale as you grow. All plans include our core AI ad generation technology.
            </p>
            
            {paid && (
              <div className="bg-green-50 border border-green-200 rounded-lg p-4 max-w-md mx-auto mb-8">
                <p className="text-green-800 font-medium">
                  ✅ Payment successful! You can now access premium features.
                </p>
              </div>
            )}
          </div>

          {/* Pricing Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto mb-20">
            {pricingTiers.map((tier, index) => {
              const Icon = tier.icon;
              return (
                <div 
                  key={index} 
                  className={`card relative ${tier.popular ? 'ring-2 ring-primary shadow-xl scale-105' : 'hover:shadow-lg'} transition-all`}
                >
                  {tier.popular && (
                    <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                      <span className="bg-primary text-white px-4 py-1 rounded-full text-sm font-medium">
                        Most Popular
                      </span>
                    </div>
                  )}
                  
                  <div className="text-center mb-8">
                    <div className="bg-gray-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                      <Icon className="h-8 w-8 text-primary" />
                    </div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">{tier.name}</h3>
                    <div className="text-4xl font-bold text-gray-900 mb-2">
                      {tier.price}
                      {tier.price !== '$0' && <span className="text-lg text-text-subtle">/month</span>}
                    </div>
                    <p className="text-text-subtle">{tier.description}</p>
                  </div>

                  <div className="space-y-4 mb-8">
                    <div>
                      <h4 className="font-medium text-gray-900 mb-3">What's included:</h4>
                      <ul className="space-y-2">
                        {tier.features.map((feature, featureIndex) => (
                          <li key={featureIndex} className="flex items-start space-x-3">
                            <Check className="h-5 w-5 text-accent flex-shrink-0 mt-0.5" />
                            <span className="text-gray-700 text-sm">{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {tier.limitations.length > 0 && (
                      <div>
                        <h4 className="font-medium text-gray-900 mb-3">Limitations:</h4>
                        <ul className="space-y-2">
                          {tier.limitations.map((limitation, limitIndex) => (
                            <li key={limitIndex} className="flex items-start space-x-3">
                              <div className="w-5 h-5 flex-shrink-0 mt-0.5">
                                <div className="w-3 h-3 bg-gray-300 rounded-full mt-1"></div>
                              </div>
                              <span className="text-text-subtle text-sm">{limitation}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>

                  <CTAButton 
                    variant={tier.popular ? 'primary' : 'secondary'}
                    className="w-full"
                    onClick={() => handleSelectPlan(tier)}
                    loading={processing && selectedTier?.name === tier.name}
                    disabled={processing}
                  >
                    {tier.cta}
                  </CTAButton>

                  {tier.paymentRequired && (
                    <p className="text-xs text-text-subtle text-center mt-3">
                      7-day free trial • Cancel anytime
                    </p>
                  )}
                </div>
              );
            })}
          </div>

          {/* Features Comparison */}
          <div className="mb-20">
            <h2 className="text-3xl font-heading font-semibold text-center text-gray-900 mb-12">
              Compare all features
            </h2>
            
            <div className="card overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-gray-200">
                    <th className="text-left py-4 px-6 font-medium text-gray-900">Features</th>
                    <th className="text-center py-4 px-6 font-medium text-gray-900">Free</th>
                    <th className="text-center py-4 px-6 font-medium text-gray-900">Pro</th>
                    <th className="text-center py-4 px-6 font-medium text-gray-900">Scale</th>
                  </tr>
                </thead>
                <tbody className="text-sm">
                  <tr className="border-b border-gray-100">
                    <td className="py-4 px-6 text-gray-900">Ad generations per month</td>
                    <td className="py-4 px-6 text-center text-gray-700">5</td>
                    <td className="py-4 px-6 text-center text-gray-700">50</td>
                    <td className="py-4 px-6 text-center text-gray-700">Unlimited</td>
                  </tr>
                  <tr className="border-b border-gray-100">
                    <td className="py-4 px-6 text-gray-900">Platform support</td>
                    <td className="py-4 px-6 text-center text-gray-700">Instagram</td>
                    <td className="py-4 px-6 text-center text-gray-700">Instagram + TikTok</td>
                    <td className="py-4 px-6 text-center text-gray-700">Instagram + TikTok</td>
                  </tr>
                  <tr className="border-b border-gray-100">
                    <td className="py-4 px-6 text-gray-900">AI variations</td>
                    <td className="py-4 px-6 text-center text-gray-700">Basic</td>
                    <td className="py-4 px-6 text-center text-gray-700">Advanced</td>
                    <td className="py-4 px-6 text-center text-gray-700">Advanced + AI Agent</td>
                  </tr>
                  <tr className="border-b border-gray-100">
                    <td className="py-4 px-6 text-gray-900">Analytics & insights</td>
                    <td className="py-4 px-6 text-center">
                      <Check className="h-4 w-4 text-gray-400 mx-auto" />
                    </td>
                    <td className="py-4 px-6 text-center">
                      <Check className="h-4 w-4 text-accent mx-auto" />
                    </td>
                    <td className="py-4 px-6 text-center">
                      <Check className="h-4 w-4 text-accent mx-auto" />
                    </td>
                  </tr>
                  <tr className="border-b border-gray-100">
                    <td className="py-4 px-6 text-gray-900">A/B testing</td>
                    <td className="py-4 px-6 text-center text-gray-400">—</td>
                    <td className="py-4 px-6 text-center">
                      <Check className="h-4 w-4 text-accent mx-auto" />
                    </td>
                    <td className="py-4 px-6 text-center">
                      <Check className="h-4 w-4 text-accent mx-auto" />
                    </td>
                  </tr>
                  <tr>
                    <td className="py-4 px-6 text-gray-900">Priority support</td>
                    <td className="py-4 px-6 text-center text-gray-400">—</td>
                    <td className="py-4 px-6 text-center">
                      <Check className="h-4 w-4 text-accent mx-auto" />
                    </td>
                    <td className="py-4 px-6 text-center">
                      <Check className="h-4 w-4 text-accent mx-auto" />
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* FAQ Section */}
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl font-heading font-semibold text-center text-gray-900 mb-12">
              Frequently asked questions
            </h2>
            
            <div className="space-y-6">
              {faqs.map((faq, index) => (
                <div key={index} className="card">
                  <h3 className="text-lg font-medium text-gray-900 mb-3">{faq.question}</h3>
                  <p className="text-text-subtle leading-relaxed">{faq.answer}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Auth Modal */}
      {showAuthModal && (
        <AuthModal onClose={() => setShowAuthModal(false)} />
      )}
    </div>
  );
};