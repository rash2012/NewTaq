// src/pages/student/MyProfile.jsx
import React, { useEffect, useState } from 'react';
import AppLayout from '../../layout/AppLayout';
import { dbAdapter } from '../../api/dbAdapter';

export default function MyProfile() {
  const [profile, setProfile] = useState(null);

  useEffect(() => {
    (async () => {
      // مثال: افترض user id محفوظ في localStorage
      const id = localStorage.getItem('taq_user_id');
      if (!id) return;
      const p = await dbAdapter.get('SELECT * FROM students WHERE id = ?', [id]);
      setProfile(p);
    })();
  }, []);

  if (!profile) return <AppLayout role="student"><div>لا يوجد ملف</div></AppLayout>;

  return (
    <AppLayout role="student">
      <h2 className="text-xl font-semibold mb-4">ملفي الشخصي</h2>
      <div className="bg-white p-4 rounded shadow">
        <p><strong>الاسم:</strong> {profile.full_name_ar}</p>
        <p><strong>كود الطالب:</strong> {profile.student_code}</p>
        <p><strong>الهاتف ولي الأمر:</strong> {profile.parent_phone}</p>
      </div>
    </AppLayout>
  );
}
