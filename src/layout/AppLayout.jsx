// src/layout/AppLayout.jsx
import React, { useState } from 'react';
import Header from './Header';
import Sidebar from './Sidebar';

export default function AppLayout({ children, role = 'teacher' }) {
  const [open, setOpen] = useState(true);

  function toggle() {
    setOpen(v => !v);
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header onToggleSidebar={toggle} title="منصة التقييم — TAQ" />
      <div className="flex">
        {open && <Sidebar role={role} />}
        <main className="flex-1 p-6">
          {children}
        </main>
      </div>
    </div>
  );
}
