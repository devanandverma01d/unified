import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Dashboard from './pages/Dashboard';
import PortalDetail from './pages/PortalDetail';
import OrganizationalStructure from './pages/OrganizationalStructure';

const App: React.FC = () => {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/portal/:portalId" element={<PortalDetail />} />
        <Route path="/organizational-structure" element={<OrganizationalStructure />} />
      </Routes>
    </Router>
  );
};

export default App;