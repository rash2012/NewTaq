// src/pages/teacher/TeacherDashboard.jsx
import React from 'react';
import AppLayout from '../../layout/AppLayout';
import StatCard from '../../components/widgets/StatCard';

export default function TeacherDashboard() {
  return (
    <AppLayout role="teacher">
      <h2 className="text-2xl font-bold mb-4">لوحة المعلم</h2>

      <div className="grid grid-cols-3 gap-4">
        <StatCard title="الصفوف" value="3" hint="شاملة الأقسام" />
        <StatCard title="التقييمات" value="12" hint="نشطة / مخططة" />
        <StatCard title="الطلاب" value="120" hint="ضمن شعبة 1أ" />
      </div>

      <div className="mt-6 bg-white rounded shadow p-4">
        <h3 className="font-semibold mb-2">آخر التقييمات</h3>
        <p className="text-sm text-gray-500">قائمة مختصرة للتقييمات الأخيرة مع روابط سريعة</p>
      </div>
    </AppLayout>
  );
}
