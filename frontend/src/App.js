import React from 'react';
import './Styles/App.css';
import { BrowserRouter as Router, Route, Routes, Navigate } from "react-router-dom";
import Login from './Pages/Login';
import SetFirstPassword from './Pages/SetFirstPassword';
import ManagerHome from './Pages/ManagerHome';
import PharmacistHome from './Pages/PharmacistHome';
import ViewOfPatients from './Pages/ViewOfPatients';
import ViewOfPrescriptions from './Pages/ViewOfPrescriptions';
import PrescriptionsToFill from './Pages/PrescriptionsToFill';
import ViewOfUsers from './Pages/ViewOfUsers';
import ViewOfMedications from './Pages/ViewOfMedications';
import ResetPassword from './Pages/ResetPassword';
import ViewOfEmployees from './Pages/ViewOfEmployees';
import PharmTechHome from './Pages/PharmTechHome';
import CashierHome from './Pages/CashierHome';
import FillPrescriptionForm from './Pages/FillPrescriptionForm';
import ViewOfPatientPrescriptions from './Pages/ViewOfPatientPrescriptions';
import HomePage from './Pages/Home';
import NotificationsPage from './Pages/NotificationsPage';
import Header from "./Components/Header";
import ViewOfPrescriptionFillHistory from './Pages/ViewOfPrescriptionFillHistory';
import Checkout from './Pages/Checkout';
import NotificationProvider from './Components/NotificationProvider';
import NotificationManager from './Components/NotificationManager';
import UserActivitiesTable from './Pages/ViewOfUserActivities';
import ViewOfInventoryChanges from "./Pages/ViewOfInventoryChanges";
import ViewOfLockedAccounts from './Pages/ViewOfLockedAccounts';
import ProtectedRoute from './Components/ProtectedRoute';
import { LanguageProvider } from './Context/LanguageContext';
import { ThemeModeProvider } from './Context/ThemeContext';
import { AuthProvider } from './Context/AuthContext';

function App() {
  return (
    <LanguageProvider>
      <ThemeModeProvider>
        <AuthProvider>
          <NotificationProvider>
            <Router>
              <Header />
              <NotificationManager />
              <Routes>
                <Route path='/' element={<HomePage />} />
                <Route path='/login' element={<Login />} />
                <Route path='/Login' element={<Login />} />
                <Route path='/setpassword' element={<SetFirstPassword />} />
                <Route path='/resetpassword' element={<ResetPassword />} />

                <Route path='/managerhome' element={<ProtectedRoute allowedRoles={['Pharmacy Manager']}><ManagerHome /></ProtectedRoute>} />
                <Route path='/pharmacisthome' element={<ProtectedRoute allowedRoles={['Pharmacist']}><PharmacistHome /></ProtectedRoute>} />
                <Route path='/pharmtechhome' element={<ProtectedRoute allowedRoles={['Pharmacy Technician']}><PharmTechHome /></ProtectedRoute>} />
                <Route path='/PharmTechHome' element={<ProtectedRoute allowedRoles={['Pharmacy Technician']}><PharmTechHome /></ProtectedRoute>} />
                <Route path='/cashierhome' element={<ProtectedRoute allowedRoles={['Cashier']}><CashierHome /></ProtectedRoute>} />
                <Route path='/CashierHome' element={<ProtectedRoute allowedRoles={['Cashier']}><CashierHome /></ProtectedRoute>} />

                <Route path='/inventorychanges' element={<ProtectedRoute allowedRoles={['Pharmacy Manager', 'Pharmacist']}><ViewOfInventoryChanges /></ProtectedRoute>} />
                <Route path='/viewofpatients' element={<ProtectedRoute><ViewOfPatients /></ProtectedRoute>} />
                <Route path='/viewofmedications' element={<ProtectedRoute><ViewOfMedications /></ProtectedRoute>} />
                <Route path='/viewofusers' element={<ProtectedRoute allowedRoles={['Pharmacy Manager', 'Pharmacist']}><ViewOfUsers /></ProtectedRoute>} />
                <Route path='/viewofprescriptions' element={<ProtectedRoute><ViewOfPrescriptions /></ProtectedRoute>} />
                <Route path='/viewofprescriptionfillhistory' element={<ProtectedRoute><ViewOfPrescriptionFillHistory /></ProtectedRoute>} />
                <Route path='/prescriptionstofill' element={<ProtectedRoute allowedRoles={['Pharmacy Manager', 'Pharmacist']}><PrescriptionsToFill /></ProtectedRoute>} />
                <Route path='/viewofemployees' element={<ProtectedRoute><ViewOfEmployees /></ProtectedRoute>} />
                <Route path='/fill' element={<ProtectedRoute allowedRoles={['Pharmacy Manager', 'Pharmacist']}><FillPrescriptionForm /></ProtectedRoute>} />
                <Route path='/viewofpatients/:patientId/prescriptions' element={<ProtectedRoute><ViewOfPatientPrescriptions /></ProtectedRoute>} />
                <Route path='/checkout' element={<ProtectedRoute><Checkout /></ProtectedRoute>} />
                <Route path='/notifications' element={<ProtectedRoute><NotificationsPage /></ProtectedRoute>} />
                <Route path='/useractivities' element={<ProtectedRoute allowedRoles={['Pharmacy Manager', 'Pharmacist']}><UserActivitiesTable /></ProtectedRoute>} />
                <Route path='/viewoflockedaccounts' element={<ProtectedRoute allowedRoles={['Pharmacy Manager']}><ViewOfLockedAccounts /></ProtectedRoute>} />

                <Route path="*" element={<Navigate to="/" replace />} />
              </Routes>
            </Router>
          </NotificationProvider>
        </AuthProvider>
      </ThemeModeProvider>
    </LanguageProvider>
  );
}

export default App;
