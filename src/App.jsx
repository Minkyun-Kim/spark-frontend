import { Routes, Route, Navigate } from 'react-router-dom';
import './App.css';

import HomePage from './pages/HomePage.jsx';
import LoveAndSparkPage from './pages/LoveAndSparkPage.jsx';
import WindAndSparkPage from './pages/WindAndSparkPage.jsx';
import NotFoundPage from './pages/NotFoundPage.jsx';
import AdminLoginPage from './pages/admin/AdminLoginPage.jsx';
import DashboardPage from './pages/admin/DashboardPage.jsx';
import MeetingListPage from './pages/admin/MeetingListPage.jsx';
import MeetingDetailPage from './pages/admin/MeetingDetailPage.jsx';
import ProfileListPage from './pages/admin/ProfileListPage.jsx';
import ProfileEditPage from './pages/user/ProfileEditPage.jsx';
import WindAndSparkVotePage from './pages/user/WindAndSparkVotePage.jsx';

function App() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/home" replace />} />
      <Route path="/home" element={<HomePage />} />
      <Route path="/love-and-spark" element={<LoveAndSparkPage />} />
      <Route path="/wind-and-spark" element={<WindAndSparkPage />} />
      <Route path="/wind-and-spark/vote" element={<WindAndSparkVotePage />} />
      <Route path="/profile/edit" element={<ProfileEditPage />} />

      <Route path="/admin/login" element={<AdminLoginPage />} />
      <Route path="/admin/dashboard" element={<DashboardPage />} />
      <Route path="/admin/meetings" element={<MeetingListPage />} />
      <Route path="/admin/meetings/:meetingId" element={<MeetingDetailPage />} />
      <Route path="/admin/profiles" element={<ProfileListPage />} />

      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
}

export default App;
