// src/components/SyncButton.jsx
import React from 'react';
import { pushLocalStudentsToSupabase, pullStudentsFromSupabase } from '../api/syncService';

export default function SyncButton() {
  async function handlePush() {
    try {
      await pushLocalStudentsToSupabase();
      alert('تم رفع البيانات المحلية إلى Supabase');
    } catch (e) {
      console.error(e);
      alert('خطأ أثناء الرفع: ' + e.message);
    }
  }

  async function handlePull() {
    try {
      await pullStudentsFromSupabase();
      alert('تم جلب البيانات من Supabase');
    } catch (e) {
      console.error(e);
      alert('خطأ أثناء الجلب: ' + e.message);
    }
  }

  return (
    <div style={{display:'flex',gap:8}}>
      <button onClick={handlePush}>رفع للـSupabase</button>
      <button onClick={handlePull}>جلب من الـSupabase</button>
    </div>
  );
}
