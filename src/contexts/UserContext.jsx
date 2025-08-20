import React, { createContext, useContext, useState, useEffect } from 'react'

const UserContext = createContext()

export const useUser = () => {
  const context = useContext(UserContext)
  if (!context) {
    throw new Error('useUser must be used within a UserProvider')
  }
  return context
}

export const UserProvider = ({ children }) => {
  const [user, setUser] = useState(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    // Simulate checking for existing session
    const savedUser = localStorage.getItem('contentspark_user')
    if (savedUser) {
      setUser(JSON.parse(savedUser))
    }
    setIsLoading(false)
  }, [])

  const login = (userData) => {
    const userWithDefaults = {
      userId: Date.now().toString(),
      email: userData.email,
      subscriptionTier: 'free',
      brandVoiceSettings: {
        tone: 'professional',
        style: 'engaging',
        keywords: []
      },
      audienceProfiles: []
    }
    setUser(userWithDefaults)
    localStorage.setItem('contentspark_user', JSON.stringify(userWithDefaults))
  }

  const logout = () => {
    setUser(null)
    localStorage.removeItem('contentspark_user')
  }

  const updateUser = (updates) => {
    const updatedUser = { ...user, ...updates }
    setUser(updatedUser)
    localStorage.setItem('contentspark_user', JSON.stringify(updatedUser))
  }

  const value = {
    user,
    isLoading,
    login,
    logout,
    updateUser
  }

  return (
    <UserContext.Provider value={value}>
      {children}
    </UserContext.Provider>
  )
}