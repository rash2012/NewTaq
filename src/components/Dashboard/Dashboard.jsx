import React from 'react';
import { useAuth } from '../../contexts/AuthContext';

const Dashboard = () => {
  const { user, logout } = useAuth();

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      padding: '20px',
      fontFamily: 'Tajawal, sans-serif'
    }}>
      <div style={{
        background: 'rgba(255, 255, 255, 0.95)',
        borderRadius: '20px',
        padding: '40px',
        maxWidth: '800px',
        margin: '0 auto',
        textAlign: 'center'
      }}>
        <h1 style={{ fontSize: '32px', marginBottom: '20px' }}>مرحباً بك في لوحة التحكم</h1>
        <p style={{ fontSize: '18px', marginBottom: '30px' }}>
          أنت مسجل الدخول كـ <strong>{user?.userType === 'teacher' ? 'معلم' : user?.userType === 'student' ? 'طالب' : 'إداري'}</strong>
        </p>
        <p style={{ marginBottom: '20px' }}>البريد الإلكتروني: {user?.email}</p>
        
        <button
          onClick={logout}
          style={{
            padding: '12px 24px',
            background: '#f56565',
            color: 'white',
            border: 'none',
            borderRadius: '8px',
            cursor: 'pointer',
            fontSize: '16px'
          }}
        >
          تسجيل الخروج
        </button>
      </div>
    </div>
  );
};

export default Dashboard;