import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { FileText, Grid, List, Search, Filter } from 'lucide-react'
import { useContent } from '../contexts/ContentContext'

const TemplatesPage = () => {
  const { templates } = useContent()
  const [viewMode, setViewMode] = useState('grid')
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('all')

  const categories = ['all', ...new Set(templates.map(t => t.category))]

  const filteredTemplates = templates.filter(template => {
    const matchesSearch = template.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         template.category.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesCategory = selectedCategory === 'all' || template.category === selectedCategory
    return matchesSearch && matchesCategory
  })

  const TemplateCard = ({ template }) => (
    <div className="card hover:shadow-lg transition-shadow">
      <div className="space-y-4">
        <div className="flex items-start justify-between">
          <div>
            <h3 className="text-lg font-semibold">{template.name}</h3>
            <p className="text-sm text-primary">{template.category}</p>
          </div>
          <FileText className="h-6 w-6 text-gray-400" />
        </div>

        <div className="space-y-2">
          {template.contentStructure.posts && (
            <p className="text-sm text-gray-600">
              <strong>Posts:</strong> {template.contentStructure.posts}
            </p>
          )}
          {template.contentStructure.platforms && (
            <p className="text-sm text-gray-600">
              <strong>Platforms:</strong> {template.contentStructure.platforms.join(', ')}
            </p>
          )}
          {template.contentStructure.include && (
            <p className="text-sm text-gray-600">
              <strong>Includes:</strong> {Array.isArray(template.contentStructure.include) 
                ? template.contentStructure.include.join(', ')
                : template.contentStructure.include
              }
            </p>
          )}
          {template.contentStructure.wordCount && (
            <p className="text-sm text-gray-600">
              <strong>Word Count:</strong> {template.contentStructure.wordCount}
            </p>
          )}
          {template.contentStructure.formats && (
            <p className="text-sm text-gray-600">
              <strong>Formats:</strong> {template.contentStructure.formats.join(', ')}
            </p>
          )}
          {template.contentStructure.variations && (
            <p className="text-sm text-gray-600">
              <strong>Features:</strong> {template.contentStructure.variations}
            </p>
          )}
        </div>

        <div className="pt-4 border-t">
          <Link
            to={`/create?template=${template.templateId}`}
            className="btn btn-primary w-full"
          >
            Use This Template
          </Link>
        </div>
      </div>
    </div>
  )

  const TemplateListItem = ({ template }) => (
    <div className="card">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <FileText className="h-8 w-8 text-gray-400" />
          <div>
            <h3 className="font-semibold">{template.name}</h3>
            <p className="text-sm text-gray-600">{template.category}</p>
          </div>
        </div>
        <Link
          to={`/create?template=${template.templateId}`}
          className="btn btn-outline"
        >
          Use Template
        </Link>
      </div>
    </div>
  )

  return (
    <div className="container py-8 space-y-8">
      {/* Header */}
      <div className="text-center space-y-4">
        <h1 className="text-3xl font-semibold">Content Templates</h1>
        <p className="text-xl text-gray-600 max-w-2xl mx-auto">
          Choose from our curated collection of content templates to jumpstart your content creation.
        </p>
      </div>

      {/* Filters and Search */}
      <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
        <div className="flex flex-col sm:flex-row gap-4 flex-1">
          {/* Search */}
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search templates..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="input pl-10"
            />
          </div>

          {/* Category Filter */}
          <div className="relative">
            <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="input pl-10 pr-8"
            >
              {categories.map(category => (
                <option key={category} value={category}>
                  {category === 'all' ? 'All Categories' : category}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* View Mode Toggle */}
        <div className="flex bg-gray-100 rounded-lg p-1">
          <button
            onClick={() => setViewMode('grid')}
            className={`p-2 rounded transition-colors ${
              viewMode === 'grid' 
                ? 'bg-white text-primary shadow-sm' 
                : 'text-gray-600 hover:text-gray-800'
            }`}
          >
            <Grid className="h-4 w-4" />
          </button>
          <button
            onClick={() => setViewMode('list')}
            className={`p-2 rounded transition-colors ${
              viewMode === 'list' 
                ? 'bg-white text-primary shadow-sm' 
                : 'text-gray-600 hover:text-gray-800'
            }`}
          >
            <List className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Results Count */}
      <div className="text-sm text-gray-600">
        Showing {filteredTemplates.length} template{filteredTemplates.length !== 1 ? 's' : ''}
        {selectedCategory !== 'all' && ` in ${selectedCategory}`}
        {searchTerm && ` matching "${searchTerm}"`}
      </div>

      {/* Templates Grid/List */}
      {filteredTemplates.length === 0 ? (
        <div className="text-center py-12">
          <FileText className="h-12 w-12 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-semibold mb-2">No templates found</h3>
          <p className="text-gray-600 mb-6">
            Try adjusting your search terms or filters.
          </p>
          <button
            onClick={() => {
              setSearchTerm('')
              setSelectedCategory('all')
            }}
            className="btn btn-outline"
          >
            Clear Filters
          </button>
        </div>
      ) : (
        <div className={
          viewMode === 'grid'
            ? 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6'
            : 'space-y-4'
        }>
          {filteredTemplates.map(template => (
            viewMode === 'grid' ? (
              <TemplateCard key={template.templateId} template={template} />
            ) : (
              <TemplateListItem key={template.templateId} template={template} />
            )
          ))}
        </div>
      )}

      {/* Call to Action */}
      <div className="text-center py-12 bg-gray-50 rounded-lg">
        <h2 className="text-2xl font-semibold mb-4">
          Need a Custom Template?
        </h2>
        <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
          Our Pro and Enterprise plans include custom template creation and advanced customization options.
        </p>
        <Link
          to="/billing"
          className="btn btn-primary"
        >
          Upgrade Your Plan
        </Link>
      </div>
    </div>
  )
}

export default TemplatesPage