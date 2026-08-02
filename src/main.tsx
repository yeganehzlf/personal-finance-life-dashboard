import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App'
import { TransactionProvider } from './contexts/TransactionContext';
import { BrowserRouter } from 'react-router-dom';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
    <TransactionProvider>
      <App />
    </TransactionProvider>
    </BrowserRouter>
  </StrictMode>,
)
