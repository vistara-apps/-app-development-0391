import OpenAI from 'openai'

const openai = new OpenAI({
  apiKey: process.env.OPENROUTER_API_KEY || process.env.OPENAI_API_KEY || 'demo-key',
  baseURL: "https://openrouter.ai/api/v1",
  dangerouslyAllowBrowser: true,
})

export const generateContent = async (prompt, brandVoice, audienceProfile, contentType = 'social_media') => {
  try {
    const systemPrompt = `You are an expert content creator. Generate ${contentType} content that matches the following criteria:

Brand Voice: ${JSON.stringify(brandVoice)}
Target Audience: ${JSON.stringify(audienceProfile)}
Content Type: ${contentType}

Create engaging, brand-aligned content that resonates with the target audience. Return the content in a structured format.`

    const response = await openai.chat.completions.create({
      model: 'google/gemini-2.0-flash-001',
      messages: [
        {
          role: 'system',
          content: systemPrompt
        },
        {
          role: 'user',
          content: prompt
        }
      ],
      temperature: 0.7,
      max_tokens: 2000
    })

    return response.choices[0].message.content
  } catch (error) {
    console.error('OpenAI API Error:', error)
    
    // Fallback demo content for development
    return generateDemoContent(contentType, prompt)
  }
}

const generateDemoContent = (contentType, prompt) => {
  const demoContent = {
    social_media: [
      "🚀 Ready to transform your business? Our innovative solutions are designed to help you scale faster and smarter. #Innovation #BusinessGrowth",
      "💡 Pro tip: The secret to success isn't just hard work—it's working on the right things at the right time. What's your priority today?",
      "📈 Data shows that companies focusing on customer experience see 60% higher profits. How are you prioritizing your customers?",
      "✨ Behind every great product is a team that believes in making the impossible possible. What's your team working on?",
      "🎯 Success isn't about perfection—it's about progress. What small step will you take today toward your bigger goals?"
    ],
    blog: [
      "# The Future of Digital Marketing: Trends to Watch\n\nAs we move into 2024, digital marketing continues to evolve at a rapid pace...",
      "# Building Authentic Brand Connections in the Digital Age\n\nIn today's crowded marketplace, authenticity isn't just nice to have—it's essential...",
      "# The Complete Guide to Content Strategy\n\nCreating content that resonates with your audience requires more than just good writing..."
    ],
    ads: [
      "Transform Your Business Today | Get Started Free",
      "Join 10,000+ Happy Customers | Try Risk-Free",
      "The Solution You've Been Looking For | Learn More",
      "Boost Your Results by 300% | Start Now",
      "Don't Miss Out - Limited Time Offer | Claim Yours"
    ]
  }

  return demoContent[contentType] || demoContent.social_media
}