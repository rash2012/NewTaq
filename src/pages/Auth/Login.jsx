// src/pages/Auth/Login.jsx
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Button from '../../components/ui/Button';

export default function Login() {
  const [email, setEmail] = useState('');
  const [role, setRole] = useState('teacher');
  const nav = useNavigate();

  function handleLogin(e) {
    e.preventDefault();
    // تبسيط: حفظ role في localStorage
    localStorage.setItem('taq_user_role', role);
    localStorage.setItem('taq_user_id', 'demo-student-id'); // استبدال لاحقاً بتسجيل حقيقي
    nav('/');
  }

  return (
    <div className="min-h-screen flex items-center justify-center">
      <form onSubmit={handleLogin} className="bg-white p-6 rounded shadow w-96">
        <h2 className="text-lg font-semibold mb-4">تسجيل الدخول</h2>
        <div className="mb-3">
          <label className="block text-sm">البريد</label>
          <input className="mt-1 w-full border rounded px-3 py-2" value={email} onChange={e => setEmail(e.target.value)} />
        </div>
        <div className="mb-3">
          <label className="block text-sm">الدور</label>
          <select className="mt-1 w-full border rounded px-3 py-2" value={role} onChange={e => setRole(e.target.value)}>
            <option value="teacher">معلم</option>
            <option value="admin">إداري</option>
            <option value="student">طالب</option>
          </select>
        </div>
        <Button type="submit">دخول</Button>
      </form>
    </div>
  );
}
