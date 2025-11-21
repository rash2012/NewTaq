// src/layout/Header.jsx
import React from 'react';
import { BellIcon, UserCircleIcon } from '@heroicons/react/24/outline';

export default function Header({ onToggleSidebar, title = 'منصة التقييم' }) {
  return (
    <header className="flex items-center justify-between p-4 bg-white border-b">
      <div className="flex items-center gap-4">
        <button onClick={onToggleSidebar} className="p-2 rounded hover:bg-gray-100">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>
        <h1 className="text-lg font-semibold">{title}</h1>
      </div>

      <div className="flex items-center gap-4">
        <button className="relative p-2 rounded hover:bg-gray-100">
          <BellIcon className="w-6 h-6" />
          <span className="absolute -top-1 -right-1 bg-red-500 text-xs text-white rounded-full px-1">3</span>
        </button>
        <div className="flex items-center gap-2 cursor-pointer">
          <UserCircleIcon className="w-8 h-8 text-gray-600" />
          <div className="text-right">
            <div className="text-sm font-medium">أحمد المعلم</div>
            <div className="text-xs text-gray-500">مدرس رياضيات</div>
          </div>
        </div>
      </div>
    </header>
  );
}
