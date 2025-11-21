// src/pages/student/StudentDashboard.jsx
import React from 'react';
import AppLayout from '../../layout/AppLayout';
import StatCard from '../../components/widgets/StatCard';

export default function StudentDashboard() {
  return (
    <AppLayout role="student">
      <h2 className="text-2xl font-bold mb-4">لوحة الطالب</h2>
      <div className="grid grid-cols-3 gap-4">
        <StatCard title="المعدل" value="87%" />
        <StatCard title="التقييمات القادمة" value="2" />
        <StatCard title="التنبيهات" value="1" />
      </div>

      <div className="mt-6 bg-white p-4 rounded shadow">
        <h3 className="font-semibold">آخر التقييمات</h3>
        <p className="text-sm text-gray-500">يمكنك الاطلاع على نتائجك وتفاصيل الأخطاء والتوصيات.</p>
      </div>
    </AppLayout>
  );
}
