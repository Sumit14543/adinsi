import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { BrowserRouter } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext.jsx';
import { ThemeProvider } from './context/ThemeContext.jsx';
import { DashboardProvider } from './context/DeshBoardContext.jsx';
import { Toaster } from 'sonner';

createRoot(document.getElementById('root')).render(
  <BrowserRouter>
    <DashboardProvider>
      <AuthProvider>
        <ThemeProvider>
          <App />
          <Toaster
            visibleToasts={3}
            closeButton
            gap={86}
            duration={1000}
            offset={16}
            expandByDefault={false}
            hideProgressBar
            richColors position="top-right" />
        </ThemeProvider>
      </AuthProvider>
    </DashboardProvider>

  </BrowserRouter>
)
