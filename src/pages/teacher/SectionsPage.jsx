// src/pages/teacher/SectionsPage.jsx
import React, { useEffect, useState } from 'react';
import AppLayout from '../../layout/AppLayout';
import DataTable from '../../components/Table/DataTable';
import { dbAdapter } from '../../api/dbAdapter';

export default function SectionsPage() {
  const [rows, setRows] = useState([]);
  useEffect(() => {
    (async () => {
      const data = await dbAdapter.all('SELECT id, name_ar, capacity FROM sections');
      setRows(data || []);
    })();
  }, []);

  const columns = [
    { key: 'name_ar', title: 'اسم الشعبة' },
    { key: 'capacity', title: 'السعة' }
  ];

  return (
    <AppLayout role="teacher">
      <h2 className="text-xl font-semibold mb-4">الشُعب</h2>
      <DataTable columns={columns} data={rows} actions={(r) => <button className="text-blue-600">الطلاب</button>} />
    </AppLayout>
  );
}
