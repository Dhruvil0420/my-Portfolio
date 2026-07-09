import React, { createContext, useState, useContext } from 'react'

// Create the context
const AppContext = createContext()

// Create a custom hook for easy context access
export const useAppContext = () => {
  const context = useContext(AppContext)
  if (!context) {
    throw new Error('useAppContext must be used within an AppProvider')
  }
  return context
}

// Create the provider component
export const AppProvider = ({ children }) => {
  // TODO: Add state for theme toggling, active section tracking, or other shared state
  const [theme, setTheme] = useState('light')
  const [activeSection, setActiveSection] = useState('home')

  const value = {
    theme,
    setTheme,
    activeSection,
    setActiveSection,
  }

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>
}
