// src/pages/admin/SettingsPage.jsx
import React from 'react';
import AppLayout from '../../layout/AppLayout';

export default function SettingsPage() {
  return (
    <AppLayout role="admin">
      <h2 className="text-xl font-semibold mb-4">إعدادات النظام</h2>
      <div className="bg-white p-4 rounded shadow">
        <p>هنا يمكنك تعديل إعدادات عامة للنظام (مدارس، أعوام دراسية، سياسات الـ sync...)</p>
      </div>
    </AppLayout>
  );
}
