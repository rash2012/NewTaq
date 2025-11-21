// src/routes.jsx
import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';

import Login from './pages/Auth/Login';
import NotFound from './pages/NotFound';

// Admin
import AdminDashboard from './pages/admin/AdminDashboard';
import TeachersPage from './pages/admin/TeachersPage';
import StudentsPage from './pages/admin/StudentsPage';
import SettingsPage from './pages/admin/SettingsPage';

// Teacher
import TeacherDashboard from './pages/teacher/TeacherDashboard';
import ClassesPage from './pages/teacher/ClassesPage';
import SectionsPage from './pages/teacher/SectionsPage';
import AssessmentsPage from './pages/teacher/AssessmentsPage';
import AssessmentEditor from './pages/teacher/AssessmentEditor';
import AttendancePage from './pages/teacher/AttendancePage';
import StudentProfile from './pages/teacher/StudentProfile';

// Student
import StudentDashboard from './pages/student/StudentDashboard';
import MyAssessments from './pages/student/MyAssessments';
import MyProfile from './pages/student/MyProfile';

// Sync + Reports
import SyncPage from './pages/SyncPage';
import ReportsPage from './pages/admin/AdminDashboard'; // مؤقت - استخدم صفحة التقارير لاحقاً

export default function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Login />} />

        {/* Admin */}
        <Route path="/admin" element={<AdminDashboard />} />
        <Route path="/admin/teachers" element={<TeachersPage />} />
        <Route path="/admin/students" element={<StudentsPage />} />
        <Route path="/admin/settings" element={<SettingsPage />} />

        {/* Teacher */}
        <Route path="/" element={<TeacherDashboard />} />
        <Route path="/teacher/classes" element={<ClassesPage />} />
        <Route path="/teacher/sections" element={<SectionsPage />} />
        <Route path="/teacher/assessments" element={<AssessmentsPage />} />
        <Route path="/teacher/assessments/new" element={<AssessmentEditor />} />
        <Route path="/teacher/assessments/:id" element={<AssessmentEditor />} />
        <Route path="/teacher/attendance" element={<AttendancePage />} />
        <Route path="/teacher/students/:id" element={<StudentProfile />} />
        <Route path="/teacher/students" element={<StudentProfile />} />

        {/* Student */}
        <Route path="/student" element={<StudentDashboard />} />
        <Route path="/student/assessments" element={<MyAssessments />} />
        <Route path="/student/profile" element={<MyProfile />} />

        {/* Common */}
        <Route path="/sync" element={<SyncPage />} />
        <Route path="/reports" element={<ReportsPage />} />

        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  );
}
