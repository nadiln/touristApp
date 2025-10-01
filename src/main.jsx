import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { TravelPlanCtxProvider } from './store/TravelPlanCtx.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
   <TravelPlanCtxProvider>
     <App />
   </TravelPlanCtxProvider>
  </StrictMode>,
)
