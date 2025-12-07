import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import {BrowserRouter} from "react-router-dom";
import {ColorProvider} from "./context/ColorContext.tsx";

createRoot(document.getElementById('root')!).render(
  <StrictMode>
      <BrowserRouter>
          <ColorProvider>
              <App />
          </ColorProvider>
      </BrowserRouter>
  </StrictMode>,
)
