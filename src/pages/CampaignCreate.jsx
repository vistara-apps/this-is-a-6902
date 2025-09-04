import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Sparkles, Loader2 } from 'lucide-react';
import { ProductUploader } from '../components/ui/ProductUploader';
import { PlatformSelector } from '../components/ui/PlatformSelector';
import { AdVariationCard } from '../components/ui/AdVariationCard';
import { CTAButton } from '../components/ui/CTAButton';
import { generateAdVariations } from '../lib/openai';

export const CampaignCreate = () => {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    productName: '',
    productImage: null,
    selectedPlatforms: ['instagram'],
    variations: []
  });

  const handleImageSelect = (imageUrl, file) => {
    setFormData(prev => ({
      ...prev,
      productImage: imageUrl
    }));
  };

  const handlePlatformChange = (platforms) => {
    setFormData(prev => ({
      ...prev,
      selectedPlatforms: platforms
    }));
  };

  const handleGenerateVariations = async () => {
    if (!formData.productName || !formData.productImage) {
      alert('Please provide product name and image');
      return;
    }

    setLoading(true);
    try {
      const allVariations = [];
      
      for (const platform of formData.selectedPlatforms) {
        const variations = await generateAdVariations(
          formData.productImage,
          formData.productName,
          platform
        );
        allVariations.push(...variations);
      }

      setFormData(prev => ({
        ...prev,
        variations: allVariations
      }));
      setStep(3);
    } catch (error) {
      console.error('Failed to generate variations:', error);
      alert('Failed to generate ad variations. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handlePostVariation = async (variation) => {
    // Simulate posting to social media
    console.log('Posting variation:', variation);
    alert(`Successfully posted to ${variation.platform}!`);
  };

  const handleSaveCampaign = () => {
    // Save campaign to database
    console.log('Saving campaign:', formData);
    navigate('/dashboard');
  };

  const renderStep = () => {
    switch (step) {
      case 1:
        return (
          <div className="max-w-2xl mx-auto space-y-8">
            <div className="text-center">
              <h2 className="text-2xl font-heading font-semibold text-gray-900 mb-4">
                Let's create your campaign
              </h2>
              <p className="text-text-subtle">
                Start by providing some basic information about your product
              </p>
            </div>

            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Product Name
                </label>
                <input
                  type="text"
                  value={formData.productName}
                  onChange={(e) => setFormData(prev => ({
                    ...prev,
                    productName: e.target.value
                  }))}
                  className="input"
                  placeholder="e.g., Wireless Bluetooth Earbuds"
                  required
                />
              </div>

              <ProductUploader
                variant="dragAndDrop"
                onImageSelect={handleImageSelect}
              />

              <PlatformSelector
                selected={formData.selectedPlatforms}
                onChange={handlePlatformChange}
              />

              <CTAButton
                className="w-full"
                onClick={() => setStep(2)}
                disabled={!formData.productName || !formData.productImage}
              >
                Continue to Preview
              </CTAButton>
            </div>
          </div>
        );

      case 2:
        return (
          <div className="max-w-4xl mx-auto space-y-8">
            <div className="text-center">
              <h2 className="text-2xl font-heading font-semibold text-gray-900 mb-4">
                Review your campaign details
              </h2>
              <p className="text-text-subtle">
                Make sure everything looks good before we generate your ad variations
              </p>
            </div>

            <div className="card">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h3 className="text-lg font-medium text-gray-900 mb-4">Product Information</h3>
                  <div className="space-y-3">
                    <div>
                      <span className="text-sm font-medium text-text-subtle">Product Name:</span>
                      <p className="text-gray-900">{formData.productName}</p>
                    </div>
                    <div>
                      <span className="text-sm font-medium text-text-subtle">Platforms:</span>
                      <div className="flex space-x-2 mt-1">
                        {formData.selectedPlatforms.map(platform => (
                          <span
                            key={platform}
                            className="inline-flex px-2 py-1 text-xs font-medium bg-primary/10 text-primary rounded-full"
                          >
                            {platform}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
                
                <div>
                  <h3 className="text-lg font-medium text-gray-900 mb-4">Product Image</h3>
                  <img
                    src={formData.productImage}
                    alt="Product"
                    className="w-full h-48 object-cover rounded-lg"
                  />
                </div>
              </div>

              <div className="flex space-x-4 mt-8">
                <CTAButton
                  variant="secondary"
                  onClick={() => setStep(1)}
                  className="flex-1"
                >
                  <ArrowLeft className="mr-2 h-4 w-4" />
                  Back to Edit
                </CTAButton>
                <CTAButton
                  onClick={handleGenerateVariations}
                  loading={loading}
                  className="flex-1"
                >
                  <Sparkles className="mr-2 h-4 w-4" />
                  Generate Ad Variations
                </CTAButton>
              </div>
            </div>
          </div>
        );

      case 3:
        return (
          <div className="max-w-6xl mx-auto space-y-8">
            <div className="text-center">
              <h2 className="text-2xl font-heading font-semibold text-gray-900 mb-4">
                Your ad variations are ready! 🎉
              </h2>
              <p className="text-text-subtle">
                Review your generated ads and post them to start testing performance
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {formData.variations.map((variation, index) => (
                <AdVariationCard
                  key={index}
                  variation={variation}
                  onPost={handlePostVariation}
                />
              ))}
            </div>

            <div className="flex justify-center">
              <CTAButton onClick={handleSaveCampaign}>
                Save Campaign & Go to Dashboard
              </CTAButton>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="space-y-8">
      {/* Progress Bar */}
      <div className="max-w-2xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <button
            onClick={() => navigate('/dashboard')}
            className="flex items-center text-text-subtle hover:text-gray-900 transition-colors"
          >
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Dashboard
          </button>
          <div className="text-sm text-text-subtle">
            Step {step} of 3
          </div>
        </div>

        <div className="flex items-center space-x-2">
          {[1, 2, 3].map((stepNumber) => (
            <div key={stepNumber} className="flex items-center">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                stepNumber <= step
                  ? 'bg-primary text-white'
                  : 'bg-gray-200 text-text-subtle'
              }`}>
                {stepNumber}
              </div>
              {stepNumber < 3 && (
                <div className={`w-12 h-0.5 ${
                  stepNumber < step ? 'bg-primary' : 'bg-gray-200'
                }`} />
              )}
            </div>
          ))}
        </div>
      </div>

      {renderStep()}
    </div>
  );
};