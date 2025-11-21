// src/layout/Sidebar.jsx
import React from 'react';
import { NavLink } from 'react-router-dom';

function NavItem({ to, children }) {
  return (
    <NavLink
      to={to}
      className={({ isActive }) => `block py-2 px-3 rounded hover:bg-gray-100 ${isActive ? 'bg-gray-100 font-semibold' : ''}`}
    >
      {children}
    </NavLink>
  );
}

export default function Sidebar({ role = 'teacher' }) {
  return (
    <aside className="w-64 bg-white border-r p-4 min-h-screen">
      <div className="mb-6">
        <h2 className="text-xl font-bold">TAQ</h2>
        <p className="text-sm text-gray-500">منصة التقييم لأجل التعلم</p>
      </div>

      <nav className="space-y-1">
        {/* Common */}
        <NavItem to="/">الرئيسية</NavItem>

        {role === 'admin' && (
          <>
            <NavItem to="/admin/schools">إدارة المدارس</NavItem>
            <NavItem to="/admin/teachers">المعلمين</NavItem>
            <NavItem to="/admin/students">الطلاب</NavItem>
            <NavItem to="/admin/settings">الإعدادات</NavItem>
          </>
        )}

        {role === 'teacher' && (
          <>
            <NavItem to="/teacher/classes">الصفوف</NavItem>
            <NavItem to="/teacher/sections">الشُعب</NavItem>
            <NavItem to="/teacher/assessments">التقييمات</NavItem>
            <NavItem to="/teacher/attendance">الحضور</NavItem>
            <NavItem to="/teacher/students">قوائم الطلاب</NavItem>
          </>
        )}

        {role === 'student' && (
          <>
            <NavItem to="/student/assessments">تقييمي</NavItem>
            <NavItem to="/student/profile">ملفي</NavItem>
          </>
        )}

        <div className="mt-4 border-t pt-3">
          <NavItem to="/sync">مزامنة البيانات</NavItem>
          <NavItem to="/reports">التقارير</NavItem>
        </div>
      </nav>
    </aside>
  );
}
