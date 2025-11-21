// src/pages/student/MyAssessments.jsx
import React, { useEffect, useState } from 'react';
import AppLayout from '../../layout/AppLayout';
import DataTable from '../../components/Table/DataTable';
import { dbAdapter } from '../../api/dbAdapter';

export default function MyAssessments() {
  const [rows, setRows] = useState([]);
  useEffect(() => {
    (async () => {
      // For demo: fetch assessments
      const data = await dbAdapter.all('SELECT id, title_ar, assessment_date FROM assessments LIMIT 20');
      setRows(data || []);
    })();
  }, []);

  const columns = [
    { key: 'title_ar', title: 'التقييم' },
    { key: 'assessment_date', title: 'التاريخ' }
  ];

  return (
    <AppLayout role="student">
      <h2 className="text-xl font-semibold mb-4">تقييماتي</h2>
      <DataTable columns={columns} data={rows} actions={(r) => <button className="text-blue-600">عرض</button>} />
    </AppLayout>
  );
}
