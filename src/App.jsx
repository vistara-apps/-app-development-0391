import React from 'react'
import { Routes, Route } from 'react-router-dom'
import { UserProvider } from './contexts/UserContext'
import { ContentProvider } from './contexts/ContentContext'
import Header from './components/Header'
import Footer from './components/Footer'
import HomePage from './pages/HomePage'
import DashboardPage from './pages/DashboardPage'
import CreateContentPage from './pages/CreateContentPage'
import TemplatesPage from './pages/TemplatesPage'
import BillingPage from './pages/BillingPage'

function App() {
  return (
    <UserProvider>
      <ContentProvider>
        <div className="min-h-screen flex flex-col bg-bg">
          <Header />
          <main className="flex-1">
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/dashboard" element={<DashboardPage />} />
              <Route path="/create" element={<CreateContentPage />} />
              <Route path="/templates" element={<TemplatesPage />} />
              <Route path="/billing" element={<BillingPage />} />
            </Routes>
          </main>
          <Footer />
        </div>
      </ContentProvider>
    </UserProvider>
  )
}

export default App