// src/pages/SyncPage.jsx
import React from 'react';
import SyncButton from '../components/SyncButton';

export default function SyncPage() {
  return (
    <div>
      <h2>مزامنة البيانات</h2>
      <p>في هذه الصفحة يمكنك رفع البيانات المحلية أو جلب التحديثات من Supabase.</p>
      <SyncButton />
    </div>
  );
}
