// src/pages/teacher/ClassesPage.jsx
import React, { useEffect, useState } from 'react';
import AppLayout from '../../layout/AppLayout';
import DataTable from '../../components/Table/DataTable';
import { dbAdapter } from '../../api/dbAdapter';

export default function ClassesPage() {
  const [rows, setRows] = useState([]);
  useEffect(() => {
    (async () => {
      const data = await dbAdapter.all('SELECT id, name_ar, grade_level FROM classes');
      setRows(data || []);
    })();
  }, []);

  const columns = [
    { key: 'name_ar', title: 'اسم الصف' },
    { key: 'grade_level', title: 'المرحلة' }
  ];

  return (
    <AppLayout role="teacher">
      <h2 className="text-xl font-semibold mb-4">الصفوف</h2>
      <DataTable columns={columns} data={rows} actions={(r) => <button className="text-blue-600">عرض</button>} />
    </AppLayout>
  );
}
