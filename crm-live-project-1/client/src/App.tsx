// src/App.tsx
import { BrowserRouter as Router } from 'react-router-dom';
import AppRoutes from './routes/AppRoutes';
import { CompanyProvider } from './context/CompanyContext';
import { ActivitiesProvider } from './Context/ActivitiesContext';
import { LeadProvider } from './context/LeadContext';
import AuthInitializer from './components/Auth/AuthInitializer';
import 'react-toastify/dist/ReactToastify.css';

function App() {
  return (
    <Router>
      <AuthInitializer />
      <LeadProvider>
        <CompanyProvider>
          <ActivitiesProvider>
            <AppRoutes />
          </ActivitiesProvider>
        </CompanyProvider>
      </LeadProvider>
    </Router>
  );
}
export default App;
