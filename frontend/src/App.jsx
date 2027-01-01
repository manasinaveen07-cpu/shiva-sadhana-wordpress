import { BrowserRouter } from 'react-router-dom';
import { AppProvider } from './context/CartContext.jsx';
import MainLayout from './layouts/MainLayout.jsx';
import AppRoutes from './routes/AppRoutes.jsx';

export default function App() {
  return (
    <BrowserRouter>
      <AppProvider>
        <MainLayout>
          <AppRoutes />
        </MainLayout>
      </AppProvider>
    </BrowserRouter>
  );
}
