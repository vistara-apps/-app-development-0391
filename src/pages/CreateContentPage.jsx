import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Sparkles, Target, MessageSquare, Loader } from 'lucide-react'
import { useUser } from '../contexts/UserContext'
import { useContent } from '../contexts/ContentContext'
import { generateContent } from '../services/openaiService'

const CreateContentPage = () => {
  const { user } = useUser()
  const { addContentPack, templates } = useContent()
  const navigate = useNavigate()

  const [formData, setFormData] = useState({
    prompt: '',
    contentType: 'social_media',
    selectedTemplate: '',
    audienceProfile: {
      name: 'General Audience',
      demographics: '',
      interests: '',
      painPoints: ''
    }
  })

  const [isGenerating, setIsGenerating] = useState(false)
  const [generatedContent, setGeneratedContent] = useState(null)

  const contentTypes = [
    { value: 'social_media', label: 'Social Media Posts', description: 'Engaging posts for social platforms' },
    { value: 'blog', label: 'Blog Content', description: 'Article snippets and ideas' },
    { value: 'ads', label: 'Ad Copy', description: 'Compelling advertising content' },
    { value: 'email', label: 'Email Marketing', description: 'Newsletter and campaign content' }
  ]

  if (!user) {
    return (
      <div className="container py-20 text-center">
        <h1 className="text-3xl font-semibold mb-4">Please Sign In</h1>
        <p className="text-xl text-gray-600 mb-8">
          You need to be signed in to create content packs.
        </p>
        <button
          onClick={() => navigate('/')}
          className="btn btn-primary"
        >
          Go Home
        </button>
      </div>
    )
  }

  const handleInputChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }))
  }

  const handleAudienceChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      audienceProfile: {
        ...prev.audienceProfile,
        [field]: value
      }
    }))
  }

  const handleGenerate = async () => {
    if (!formData.prompt.trim()) {
      alert('Please enter a content prompt')
      return
    }

    setIsGenerating(true)
    try {
      const content = await generateContent(
        formData.prompt,
        user.brandVoiceSettings,
        formData.audienceProfile,
        formData.contentType
      )

      const contentPack = {
        userId: user.userId,
        prompt: formData.prompt,
        generatedContent: content,
        audienceTarget: formData.audienceProfile,
        contentType: formData.contentType,
        templateId: formData.selectedTemplate
      }

      const savedPack = addContentPack(contentPack)
      setGeneratedContent(savedPack)
    } catch (error) {
      console.error('Error generating content:', error)
      alert('Failed to generate content. Please try again.')
    } finally {
      setIsGenerating(false)
    }
  }

  const handleSaveAndContinue = () => {
    navigate('/dashboard')
  }

  return (
    <div className="container py-8">
      <div className="max-w-4xl mx-auto space-y-8">
        {/* Header */}
        <div className="text-center space-y-4">
          <h1 className="text-3xl font-semibold">Create Content Pack</h1>
          <p className="text-xl text-gray-600">
            Generate AI-powered content tailored to your brand and audience
          </p>
        </div>

        {!generatedContent ? (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Content Request Form */}
            <div className="space-y-6">
              <div className="card">
                <div className="flex items-center space-x-2 mb-4">
                  <MessageSquare className="h-5 w-5 text-primary" />
                  <h2 className="text-lg font-semibold">Content Request</h2>
                </div>

                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium mb-2">
                      What content do you need? *
                    </label>
                    <textarea
                      value={formData.prompt}
                      onChange={(e) => handleInputChange('prompt', e.target.value)}
                      placeholder="e.g., Create 5 engaging social media posts about our new eco-friendly product launch, highlighting sustainability benefits..."
                      className="textarea"
                      rows={4}
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">
                      Content Type
                    </label>
                    <select
                      value={formData.contentType}
                      onChange={(e) => handleInputChange('contentType', e.target.value)}
                      className="input"
                    >
                      {contentTypes.map(type => (
                        <option key={type.value} value={type.value}>
                          {type.label}
                        </option>
                      ))}
                    </select>
                    <p className="text-sm text-gray-600 mt-1">
                      {contentTypes.find(t => t.value === formData.contentType)?.description}
                    </p>
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">
                      Template (Optional)
                    </label>
                    <select
                      value={formData.selectedTemplate}
                      onChange={(e) => handleInputChange('selectedTemplate', e.target.value)}
                      className="input"
                    >
                      <option value="">No template</option>
                      {templates.map(template => (
                        <option key={template.templateId} value={template.templateId}>
                          {template.name}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>
            </div>

            {/* Audience Targeting */}
            <div className="space-y-6">
              <div className="card">
                <div className="flex items-center space-x-2 mb-4">
                  <Target className="h-5 w-5 text-primary" />
                  <h2 className="text-lg font-semibold">Target Audience</h2>
                </div>

                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium mb-2">
                      Audience Name
                    </label>
                    <input
                      type="text"
                      value={formData.audienceProfile.name}
                      onChange={(e) => handleAudienceChange('name', e.target.value)}
                      placeholder="e.g., Eco-conscious millennials"
                      className="input"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">
                      Demographics
                    </label>
                    <input
                      type="text"
                      value={formData.audienceProfile.demographics}
                      onChange={(e) => handleAudienceChange('demographics', e.target.value)}
                      placeholder="e.g., 25-35 years old, urban professionals"
                      className="input"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">
                      Interests
                    </label>
                    <input
                      type="text"
                      value={formData.audienceProfile.interests}
                      onChange={(e) => handleAudienceChange('interests', e.target.value)}
                      placeholder="e.g., sustainability, wellness, technology"
                      className="input"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">
                      Pain Points
                    </label>
                    <input
                      type="text"
                      value={formData.audienceProfile.painPoints}
                      onChange={(e) => handleAudienceChange('painPoints', e.target.value)}
                      placeholder="e.g., lack of time, environmental concerns"
                      className="input"
                    />
                  </div>
                </div>
              </div>

              {/* Brand Voice Settings */}
              <div className="card">
                <h3 className="font-semibold mb-4">Brand Voice</h3>
                <div className="space-y-2 text-sm">
                  <p><strong>Tone:</strong> {user.brandVoiceSettings.tone}</p>
                  <p><strong>Style:</strong> {user.brandVoiceSettings.style}</p>
                  <p className="text-gray-600">
                    You can customize your brand voice in account settings.
                  </p>
                </div>
              </div>
            </div>
          </div>
        ) : (
          /* Generated Content Display */
          <div className="space-y-6">
            <div className="card">
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center space-x-2">
                  <Sparkles className="h-6 w-6 text-primary" />
                  <h2 className="text-xl font-semibold">Generated Content Pack</h2>
                </div>
                <span className="px-3 py-1 bg-green-100 text-green-800 rounded-full text-sm font-medium">
                  Completed
                </span>
              </div>

              <div className="space-y-4">
                <div>
                  <h3 className="font-semibold mb-2">Original Prompt:</h3>
                  <p className="text-gray-700 bg-gray-50 p-3 rounded">{generatedContent.prompt}</p>
                </div>

                <div>
                  <h3 className="font-semibold mb-2">Generated Content:</h3>
                  <div className="bg-gray-50 p-4 rounded space-y-3">
                    {Array.isArray(generatedContent.generatedContent) ? (
                      generatedContent.generatedContent.map((content, index) => (
                        <div key={index} className="bg-white p-3 rounded border">
                          <p className="text-sm text-gray-600 mb-1">Content #{index + 1}</p>
                          <p>{content}</p>
                        </div>
                      ))
                    ) : (
                      <div className="bg-white p-3 rounded border">
                        <pre className="whitespace-pre-wrap text-sm">{generatedContent.generatedContent}</pre>
                      </div>
                    )}
                  </div>
                </div>

                <div>
                  <h3 className="font-semibold mb-2">Target Audience:</h3>
                  <p className="text-gray-700">{generatedContent.audienceTarget.name}</p>
                </div>
              </div>

              <div className="flex gap-4 mt-6 pt-6 border-t">
                <button
                  onClick={handleSaveAndContinue}
                  className="btn btn-primary"
                >
                  Continue to Dashboard
                </button>
                <button
                  onClick={() => {
                    setGeneratedContent(null)
                    setFormData({
                      prompt: '',
                      contentType: 'social_media',
                      selectedTemplate: '',
                      audienceProfile: {
                        name: 'General Audience',
                        demographics: '',
                        interests: '',
                        painPoints: ''
                      }
                    })
                  }}
                  className="btn btn-outline"
                >
                  Create Another Pack
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Generate Button */}
        {!generatedContent && (
          <div className="text-center">
            <button
              onClick={handleGenerate}
              disabled={isGenerating || !formData.prompt.trim()}
              className="btn btn-primary text-lg px-8 py-3 disabled:opacity-50 inline-flex items-center"
            >
              {isGenerating ? (
                <>
                  <Loader className="h-5 w-5 mr-2 animate-spin" />
                  Generating Content...
                </>
              ) : (
                <>
                  <Sparkles className="h-5 w-5 mr-2" />
                  Generate Content Pack
                </>
              )}
            </button>
            {user.subscriptionTier === 'free' && (
              <p className="text-sm text-gray-600 mt-2">
                Free plan: 5 content packs per month
              </p>
            )}
          </div>
        )}
      </div>
    </div>
  )
}

export default CreateContentPage