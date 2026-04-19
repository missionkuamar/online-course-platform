import React, { useState } from 'react'
import Header from './components/Header'
import Hero from './components/Hero'
import Features from './components/Features'
import CourseCreator from './components/CourseCreator'
import AnalyticsDashboard from './components/AnalyticsDashboard'
import Monetization from './components/Monetization'
import Footer from './components/Footer'

function App() {
  const [currentView, setCurrentView] = useState('home')

  const renderContent = () => {
    switch(currentView) {
      case 'create':
        return <CourseCreator />
      case 'analytics':
        return <AnalyticsDashboard />
      case 'monetize':
        return <Monetization />
      default:
        return (
          <>
            <Hero onGetStarted={() => setCurrentView('create')} />
            <Features />
          </>
        )
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <Header currentView={currentView} onViewChange={setCurrentView} />
      <main>
        {renderContent()}
      </main>
      <Footer />
    </div>
  )
}

export default App