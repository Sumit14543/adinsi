import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { BrowserRouter } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext.jsx';
import { ThemeProvider } from './context/ThemeContext.jsx';
import { DashboardProvider } from './context/DeshBoardContext.jsx';
import { Toaster } from 'sonner';
import TokenManagerWrapper from './components/TokenManagerWrapper';

createRoot(document.getElementById('root')).render(
  <BrowserRouter>
    <DashboardProvider>
      <AuthProvider>
        <ThemeProvider>
          <TokenManagerWrapper>
            <App />
          </TokenManagerWrapper>
          <Toaster
            visibleToasts={3}
            closeButton
            gap={14}
            duration={2500}
            offset={16}
            expandByDefault={false}
            hideProgressBar
            richColors position="bottom-right" />
        </ThemeProvider>
      </AuthProvider>
    </DashboardProvider>

  </BrowserRouter>
)
