import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import { Toaster } from 'react-hot-toast'
import App from './App'
import './index.css'

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <BrowserRouter>
      <App />
      <Toaster
        position="top-right"
        toastOptions={{
          duration: 3000,
          style: {
            background: '#3B2115',
            color: '#FFF8EF',
            fontFamily: 'Inter, sans-serif',
            fontSize: '14px',
            borderRadius: '0',
            border: '1px solid #C89A3C',
          },
          success: {
            iconTheme: {
              primary: '#C89A3C',
              secondary: '#3B2115',
            },
          },
        }}
      />
    </BrowserRouter>
  </React.StrictMode>,
)
