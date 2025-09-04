import OpenAI from 'openai';

const openai = new OpenAI({
  apiKey: import.meta.env.VITE_OPENAI_API_KEY || 'demo-key',
  baseURL: "https://openrouter.ai/api/v1",
  dangerouslyAllowBrowser: true,
});

export const generateAdVariations = async (productImage, productName, platform = 'instagram') => {
  try {
    // Generate different ad concepts
    const concepts = [
      'minimalist lifestyle shot',
      'vibrant product showcase',
      'user testimonial style',
      'behind the scenes',
      'before and after comparison'
    ];

    const variations = [];

    for (let i = 0; i < 3; i++) {
      const concept = concepts[i];
      
      // Generate image variation
      const imageResponse = await openai.images.generate({
        model: 'google/gemini-2.0-flash-001',
        prompt: `Create a ${platform} ad image for ${productName}. Style: ${concept}. High quality, engaging, modern aesthetic. Include the product prominently.`,
        n: 1,
        size: platform === 'tiktok' ? '1024x1792' : '1024x1024',
      });

      // Generate ad copy
      const copyResponse = await openai.chat.completions.create({
        model: 'google/gemini-2.0-flash-001',
        messages: [
          {
            role: 'user',
            content: `Generate engaging ${platform} ad copy for ${productName}. Style: ${concept}. Include compelling text overlay and call-to-action. Keep it concise and conversion-focused.`
          }
        ],
        max_tokens: 150,
      });

      const adCopy = copyResponse.choices[0].message.content;
      const lines = adCopy.split('\n').filter(line => line.trim());
      
      variations.push({
        imageUrl: imageResponse.data[0].url,
        textOverlay: lines[0] || `Discover ${productName}`,
        cta: lines[lines.length - 1] || 'Shop Now',
        concept,
        platform
      });
    }

    return variations;
  } catch (error) {
    console.error('Error generating ad variations:', error);
    // Return mock data for demo
    return [
      {
        imageUrl: 'https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=400',
        textOverlay: `Transform your life with ${productName}`,
        cta: 'Get Yours Today',
        concept: 'lifestyle shot',
        platform
      },
      {
        imageUrl: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=400',
        textOverlay: `${productName} - Game Changer`,
        cta: 'Shop Now',
        concept: 'product showcase',
        platform
      },
      {
        imageUrl: 'https://images.unsplash.com/photo-1556742502-ec7c0e9f34b1?w=400',
        textOverlay: `Join thousands who love ${productName}`,
        cta: 'Order Today',
        concept: 'social proof',
        platform
      }
    ];
  }
};

export const generateRemixSuggestions = async (performanceData, originalAd) => {
  try {
    const response = await openai.chat.completions.create({
      model: 'google/gemini-2.0-flash-001',
      messages: [
        {
          role: 'user',
          content: `Analyze this ad performance data and suggest 3 remix variations:
          
          Original Ad: ${originalAd.textOverlay} - ${originalAd.cta}
          Performance: ${JSON.stringify(performanceData)}
          
          Suggest specific improvements for text overlay and CTA to increase engagement.`
        }
      ],
      max_tokens: 300,
    });

    return response.choices[0].message.content;
  } catch (error) {
    console.error('Error generating remix suggestions:', error);
    return 'Try shorter headlines, stronger action words, and emotional triggers.';
  }
};