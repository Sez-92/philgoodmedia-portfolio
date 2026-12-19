import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'

const root = document.getElementById('root')
const app = (
  <React.StrictMode>
    <App />
  </React.StrictMode>
)

const projectHash = window.location.pathname === '/' && ['#fruehschicht', '#glutenfry'].includes(window.location.hash)
if (root.hasChildNodes() && !projectHash) ReactDOM.hydrateRoot(root, app)
else {
  root.replaceChildren()
  ReactDOM.createRoot(root).render(app)
}
