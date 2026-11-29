import React from 'react'
import ReactDOM from 'react-dom/client'
import { HashRouter } from 'react-router-dom'
import { App } from './App'
import { AppProvider } from './hooks/AppContext'
import { ErrorBoundary } from './components/ErrorBoundary'
import './styles.css'
import './theme.css'

try {
  window.Telegram?.WebApp?.ready?.()
  window.Telegram?.WebApp?.expand?.()
} catch (error) {
  console.info('Telegram Web Apps недоступен — включён демо-режим.', error)
}

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <ErrorBoundary>
      <HashRouter>
        <AppProvider><App/></AppProvider>
      </HashRouter>
    </ErrorBoundary>
  </React.StrictMode>,
)
