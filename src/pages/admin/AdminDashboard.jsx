// src/pages/admin/AdminDashboard.jsx
import React, { useEffect, useState } from 'react';
import AppLayout from '../../layout/AppLayout';
import StatCard from '../../components/widgets/StatCard';
import { dbAdapter } from '../../api/dbAdapter';

export default function AdminDashboard() {
  const [counts, setCounts] = useState({ students: 0, teachers: 0, schools: 0 });

  useEffect(() => {
    (async () => {
      try {
        const s = await dbAdapter.all('SELECT count(*) as c FROM students');
        const t = await dbAdapter.all('SELECT count(*) as c FROM teachers');
        const sc = await dbAdapter.all('SELECT count(*) as c FROM schools');
        setCounts({
          students: s?.[0]?.c || 0,
          teachers: t?.[0]?.c || 0,
          schools: sc?.[0]?.c || 0
        });
      } catch (e) {
        console.warn('DB read error', e);
      }
    })();
  }, []);

  return (
    <AppLayout role="admin">
      <h2 className="text-2xl font-bold mb-4">لوحة إدارة المدرسة</h2>
      <div className="grid grid-cols-3 gap-4">
        <StatCard title="الطلاب" value={counts.students} />
        <StatCard title="المعلمين" value={counts.teachers} />
        <StatCard title="المدارس" value={counts.schools} />
      </div>
    </AppLayout>
  );
}
