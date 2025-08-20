import React from 'react'
import { Link } from 'react-router-dom'
import { Plus, FileText, Clock, TrendingUp } from 'lucide-react'
import { useUser } from '../contexts/UserContext'
import { useContent } from '../contexts/ContentContext'

const DashboardPage = () => {
  const { user } = useUser()
  const { getContentPacks } = useContent()

  if (!user) {
    return (
      <div className="container py-20 text-center">
        <h1 className="text-3xl font-semibold mb-4">Welcome to ContentSpark</h1>
        <p className="text-xl text-gray-600 mb-8">
          Please sign in to access your dashboard.
        </p>
        <Link to="/" className="btn btn-primary">
          Go Home
        </Link>
      </div>
    )
  }

  const userContentPacks = getContentPacks(user.userId)

  const stats = [
    {
      icon: FileText,
      label: 'Content Packs Created',
      value: userContentPacks.length,
      color: 'text-blue-600'
    },
    {
      icon: Clock,
      label: 'Hours Saved',
      value: userContentPacks.length * 2.5, // Assuming 2.5 hours saved per pack
      color: 'text-green-600'
    },
    {
      icon: TrendingUp,
      label: 'Subscription Tier',
      value: user.subscriptionTier.charAt(0).toUpperCase() + user.subscriptionTier.slice(1),
      color: 'text-primary'
    }
  ]

  return (
    <div className="container py-8 space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between">
        <div>
          <h1 className="text-3xl font-semibold">Dashboard</h1>
          <p className="text-gray-600 mt-1">
            Welcome back, {user.email}
          </p>
        </div>
        <Link
          to="/create"
          className="btn btn-primary mt-4 sm:mt-0 inline-flex items-center"
        >
          <Plus className="h-4 w-4 mr-2" />
          Create Content Pack
        </Link>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {stats.map((stat, index) => (
          <div key={index} className="card">
            <div className="flex items-center space-x-4">
              <div className={`p-3 rounded-lg bg-gray-100 ${stat.color}`}>
                <stat.icon className="h-6 w-6" />
              </div>
              <div>
                <p className="text-sm text-gray-600">{stat.label}</p>
                <p className="text-2xl font-semibold">{stat.value}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Recent Content Packs */}
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-semibold">Recent Content Packs</h2>
          <Link
            to="/create"
            className="text-primary hover:underline text-sm"
          >
            Create New Pack
          </Link>
        </div>

        {userContentPacks.length === 0 ? (
          <div className="card text-center py-12">
            <FileText className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-semibold mb-2">No content packs yet</h3>
            <p className="text-gray-600 mb-6">
              Create your first content pack to get started with AI-powered content generation.
            </p>
            <Link
              to="/create"
              className="btn btn-primary inline-flex items-center"
            >
              <Plus className="h-4 w-4 mr-2" />
              Create Your First Pack
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {userContentPacks.slice(0, 6).map((pack) => (
              <div key={pack.contentPackId} className="card">
                <div className="space-y-3">
                  <div className="flex items-start justify-between">
                    <h3 className="font-semibold text-lg line-clamp-2">
                      {pack.prompt.slice(0, 50)}...
                    </h3>
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                      pack.status === 'completed' 
                        ? 'bg-green-100 text-green-800' 
                        : 'bg-yellow-100 text-yellow-800'
                    }`}>
                      {pack.status}
                    </span>
                  </div>
                  
                  <p className="text-sm text-gray-600">
                    Target: {pack.audienceTarget?.name || 'General'}
                  </p>
                  
                  <p className="text-sm text-gray-500">
                    Created {new Date(pack.creationDate).toLocaleDateString()}
                  </p>
                  
                  <div className="pt-2 border-t">
                    <button className="text-primary hover:underline text-sm">
                      View Details
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Quick Actions */}
      <div className="space-y-6">
        <h2 className="text-xl font-semibold">Quick Actions</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <Link
            to="/create"
            className="card hover:shadow-lg transition-shadow cursor-pointer"
          >
            <div className="text-center space-y-3">
              <Plus className="h-8 w-8 text-primary mx-auto" />
              <h3 className="font-semibold">Create Content</h3>
              <p className="text-sm text-gray-600">Start a new content pack</p>
            </div>
          </Link>

          <Link
            to="/templates"
            className="card hover:shadow-lg transition-shadow cursor-pointer"
          >
            <div className="text-center space-y-3">
              <FileText className="h-8 w-8 text-primary mx-auto" />
              <h3 className="font-semibold">Browse Templates</h3>
              <p className="text-sm text-gray-600">Explore content templates</p>
            </div>
          </Link>

          <Link
            to="/billing"
            className="card hover:shadow-lg transition-shadow cursor-pointer"
          >
            <div className="text-center space-y-3">
              <TrendingUp className="h-8 w-8 text-primary mx-auto" />
              <h3 className="font-semibold">Upgrade Plan</h3>
              <p className="text-sm text-gray-600">Unlock more features</p>
            </div>
          </Link>

          <div className="card">
            <div className="text-center space-y-3">
              <Clock className="h-8 w-8 text-gray-400 mx-auto" />
              <h3 className="font-semibold text-gray-600">Coming Soon</h3>
              <p className="text-sm text-gray-500">Analytics & insights</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default DashboardPage