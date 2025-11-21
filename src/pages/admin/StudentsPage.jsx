// src/pages/admin/StudentsPage.jsx
import React, { useEffect, useState } from 'react';
import AppLayout from '../../layout/AppLayout';
import DataTable from '../../components/Table/DataTable';
import { dbAdapter } from '../../api/dbAdapter';

export default function StudentsPage() {
  const [rows, setRows] = useState([]);
  useEffect(() => {
    (async () => {
      const data = await dbAdapter.all('SELECT id, full_name_ar, student_code FROM students');
      setRows(data || []);
    })();
  }, []);

  const columns = [
    { key: 'full_name_ar', title: 'الاسم' },
    { key: 'student_code', title: 'كود الطالب' }
  ];

  return (
    <AppLayout role="admin">
      <h2 className="text-xl font-semibold mb-4">الطلاب</h2>
      <DataTable columns={columns} data={rows} actions={(r) => <button className="text-blue-600">ملف</button>} />
    </AppLayout>
  );
}
