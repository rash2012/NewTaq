// src/pages/teacher/StudentProfile.jsx
import React, { useEffect, useState } from 'react';
import AppLayout from '../../layout/AppLayout';
import { useParams } from 'react-router-dom';
import { dbAdapter } from '../../api/dbAdapter';

export default function StudentProfile() {
  const { id } = useParams();
  const [student, setStudent] = useState(null);

  useEffect(() => {
    (async () => {
      const s = await dbAdapter.get('SELECT * FROM students WHERE id = ?', [id]);
      setStudent(s);
    })();
  }, [id]);

  if (!student) return <AppLayout role="teacher"><div>جارٍ التحميل...</div></AppLayout>;

  return (
    <AppLayout role="teacher">
      <h2 className="text-xl font-semibold mb-4">ملف الطالب: {student.full_name_ar}</h2>
      <div className="bg-white p-4 rounded shadow">
        <p><strong>رقم قومي:</strong> {student.national_id}</p>
        <p><strong>تاريخ الميلاد:</strong> {student.birth_date}</p>
        <p><strong>ملاحظات طبية:</strong> {student.medical_notes || 'لا توجد'}</p>
      </div>
    </AppLayout>
  );
}
