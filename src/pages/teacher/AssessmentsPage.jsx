// src/pages/teacher/AssessmentsPage.jsx
import React, { useEffect, useState } from 'react';
import AppLayout from '../../layout/AppLayout';
import DataTable from '../../components/Table/DataTable';
import { dbAdapter } from '../../api/dbAdapter';
import { Link } from 'react-router-dom';

export default function AssessmentsPage() {
  const [rows, setRows] = useState([]);
  useEffect(() => {
    (async () => {
      const data = await dbAdapter.all('SELECT id, title_ar, assessment_date FROM assessments ORDER BY assessment_date DESC');
      setRows(data || []);
    })();
  }, []);

  const columns = [
    { key: 'title_ar', title: 'عنوان التقييم' },
    { key: 'assessment_date', title: 'التاريخ' }
  ];

  return (
    <AppLayout role="teacher">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-semibold">التقييمات</h2>
        <Link to="/teacher/assessments/new" className="bg-blue-600 text-white px-4 py-2 rounded">إنشاء تقييم جديد</Link>
      </div>

      <DataTable columns={columns} data={rows} actions={(r) => <Link to={`/teacher/assessments/${r.id}`} className="text-blue-600">تعديل</Link>} />
    </AppLayout>
  );
}
export default function AttendancePage() {
  return (
    <AppLayout role="teacher">
      <h2 className="text-xl font-semibold mb-4">تسجيل الحضور</h2>
      <div className="bg-white p-4 rounded shadow">
        <p>يمكن اختيار الصف والشعبة ثم تسجيل حالة الحضور لكل طالب.</p>
        <div className="mt-4">
          <Button>احفظ الحضور</Button>
        </div>
      </div>
    </AppLayout>
  );
}