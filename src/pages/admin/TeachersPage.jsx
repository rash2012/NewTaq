// src/pages/admin/TeachersPage.jsx
import React, { useEffect, useState } from 'react';
import AppLayout from '../../layout/AppLayout';
import DataTable from '../../components/Table/DataTable';
import { dbAdapter } from '../../api/dbAdapter';

export default function TeachersPage() {
  const [rows, setRows] = useState([]);
  useEffect(() => {
    (async () => {
      const data = await dbAdapter.all('SELECT id, full_name_ar, phone FROM user_profiles WHERE role = ?', ['teacher']);
      setRows(data || []);
    })();
  }, []);

  const columns = [
    { key: 'full_name_ar', title: 'الاسم' },
    { key: 'phone', title: 'الهاتف' }
  ];

  return (
    <AppLayout role="admin">
      <h2 className="text-xl font-semibold mb-4">المعلمين</h2>
      <DataTable columns={columns} data={rows} actions={(r) => <button className="text-blue-600">عرض</button>} />
    </AppLayout>
  );
}
