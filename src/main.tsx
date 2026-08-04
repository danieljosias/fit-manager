import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { AppRoutes } from "./routes/AppRoutes";
import { Provider } from '@/components/ui/provider.tsx';

createRoot(document.getElementById('root')!).render(
  
    <StrictMode>
      <Provider>
        <AppRoutes />
      </Provider>
    </StrictMode>

)
