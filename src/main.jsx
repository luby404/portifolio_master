import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

import './styles/globas.css'
import 'remixicon/fonts/remixicon.css'
import ScrollReveal from 'scrollreveal'

import Index from './pages/Index'


createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Index/>
  </StrictMode>,
)
