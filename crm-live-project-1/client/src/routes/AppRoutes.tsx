// src/routes/AppRoutes.tsx
import { Routes, Route, Navigate } from 'react-router-dom';
import Layout from '../Layout/Layout';
import Dashboard from '../pages/Dashboard/Dashboard';
import Login from '../pages/Auth/Login';
import Register from '../pages/Auth/Register';
import ProtectedRoute from './ProtectedRoute';

import Leads from '../pages/Leads/Leads';
import LeadDetailsPage from '../pages/Leads/LeadDetailsPage';
import Companies from '../pages/Companies/Companies';
import CompanyDetails from '../pages/Companies/CompanyDetails';
import DealDetailsPage from '../pages/Deals/DealDetailsPage';
import Ticketss from '../pages/Tickets/Ticketss';
import TicketDetailView from '../pages/Tickets/TicketDetailView';
import { Deal } from '../pages/Deals/Deal';
import ForgotPassword from '../pages/Auth/ForgotPassword';
import ResetPassword from '../pages/Auth/ResetPassword';

const AppRoutes = () => {
  return (
    <Routes>
      {/* Public Routes */}
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/forgot-password" element={<ForgotPassword />} />
      <Route path="/reset-password/:token" element={<ResetPassword />} />
      <Route path="/" element={<Navigate to="/dashboard" replace />} />

      {/* Protected Routes */}
      <Route element={<ProtectedRoute />}>
        <Route path="/" element={<Layout />}>
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/leads" element={<Leads />} />
          <Route
            path="/leadDetails/:source/:id"
            element={<LeadDetailsPage />}
          />
          <Route path="/companies" element={<Companies />} />
          <Route path="/companies/:id" element={<CompanyDetails />} />

          <Route path="/tickets" element={<Ticketss />} />
          <Route path="/tickets/:ticketId" element={<TicketDetailView />} />

          <Route path="/deal" element={<Deal />} />
          <Route path="/details/:id" element={<DealDetailsPage />} />
        </Route>
      </Route>
    </Routes>
  );
};

export default AppRoutes;
