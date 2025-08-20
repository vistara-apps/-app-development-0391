import React, { createContext, useContext, useState } from 'react'

const ContentContext = createContext()

export const useContent = () => {
  const context = useContext(ContentContext)
  if (!context) {
    throw new Error('useContent must be used within a ContentProvider')
  }
  return context
}

export const ContentProvider = ({ children }) => {
  const [contentPacks, setContentPacks] = useState([])
  const [templates, setTemplates] = useState([
    {
      templateId: '1',
      name: 'Social Media Pack',
      category: 'Social Media',
      contentStructure: {
        posts: 5,
        platforms: ['Twitter', 'LinkedIn', 'Instagram'],
        include: ['hooks', 'hashtags', 'cta']
      }
    },
    {
      templateId: '2',
      name: 'Blog Content Series',
      category: 'Blog',
      contentStructure: {
        posts: 3,
        wordCount: 800,
        include: ['titles', 'outlines', 'introductions']
      }
    },
    {
      templateId: '3',
      name: 'Ad Campaign Pack',
      category: 'Advertising',
      contentStructure: {
        ads: 10,
        formats: ['headline', 'description', 'cta'],
        variations: 'A/B testing ready'
      }
    }
  ])

  const [assets, setAssets] = useState([
    {
      assetId: '1',
      name: 'Tech Icons',
      url: '/assets/tech-icons.svg',
      type: 'icon'
    },
    {
      assetId: '2',
      name: 'Marketing Graphics',
      url: '/assets/marketing-graphics.svg',
      type: 'graphic'
    },
    {
      assetId: '3',
      name: 'Brand Patterns',
      url: '/assets/brand-patterns.svg',
      type: 'pattern'
    }
  ])

  const addContentPack = (contentPack) => {
    const newPack = {
      ...contentPack,
      contentPackId: Date.now().toString(),
      creationDate: new Date().toISOString(),
      status: 'completed'
    }
    setContentPacks(prev => [newPack, ...prev])
    return newPack
  }

  const getContentPacks = (userId) => {
    return contentPacks.filter(pack => pack.userId === userId)
  }

  const value = {
    contentPacks,
    templates,
    assets,
    addContentPack,
    getContentPacks
  }

  return (
    <ContentContext.Provider value={value}>
      {children}
    </ContentContext.Provider>
  )
}