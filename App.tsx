import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import LandingPage from './components/LandingPage';
import Registration from './components/Registration';
import MemberProfile from './components/MemberProfile';

export default function App(): React.ReactElement {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/register" element={<Registration />} />
        <Route path="/member/:id" element={<MemberProfile />} />
      </Routes>
    </Router>
  );
}