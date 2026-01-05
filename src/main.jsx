import React from 'react'
import ReactDOM from 'react-dom/client'
import DoctorApp from './DoctorApp'
import './index.css'   // 🔥 REQUIRED

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <DoctorApp />
  </React.StrictMode>
)
