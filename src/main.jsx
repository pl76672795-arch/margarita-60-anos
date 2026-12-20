import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import PasesGenerator from './components/PasesGenerator.jsx'
import './index.css'

const isPasesRoute =
  typeof window !== 'undefined' &&
  window.location.pathname.replace(/\/+$/, '').toLowerCase() === '/pases'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    {isPasesRoute ? <PasesGenerator /> : <App />}
  </React.StrictMode>,
)
