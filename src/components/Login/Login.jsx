import React, { useState } from 'react';
import { useAuth } from '../../contexts/AuthContext';

const Login = () => {
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    userType: 'teacher'
  });
  const [isLoading, setIsLoading] = useState(false);
  const { login } = useAuth();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    
    try {
      await login(formData.email, formData.password, formData.userType);
      console.log('تم تسجيل الدخول بنجاح!');
    } catch (error) {
      console.error('خطأ في تسجيل الدخول:', error.message);
      alert(error.message);
    } finally {
      setIsLoading(false);
    }
  };

  const handleChange = (e) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  return (
    <div style={{
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '20px',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      fontFamily: 'Tajawal, sans-serif'
    }}>
      <div style={{
        background: 'rgba(255, 255, 255, 0.95)',
        padding: '40px',
        borderRadius: '20px',
        boxShadow: '0 20px 40px rgba(0,0,0,0.1)',
        width: '100%',
        maxWidth: '400px',
        backdropFilter: 'blur(10px)',
        border: '1px solid rgba(255,255,255,0.2)'
      }}>
        <div style={{ textAlign: 'center', marginBottom: '30px' }}>
          <div style={{
            width: '80px',
            height: '80px',
            background: 'linear-gradient(135deg, #667eea, #764ba2)',
            borderRadius: '50%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            margin: '0 auto 20px',
            color: 'white',
            fontSize: '24px'
          }}>
            🎓
          </div>
          <h1 style={{ 
            fontSize: '28px', 
            fontWeight: '700', 
            color: '#2d3748',
            marginBottom: '8px'
          }}>
            منصة تقييم الطلاب
          </h1>
          <p style={{ color: '#718096' }}>سجل الدخول إلى حسابك</p>
        </div>

        <form onSubmit={handleSubmit}>
          {/* اختيار نوع المستخدم */}
          <div style={{ marginBottom: '20px' }}>
            <label style={{ display: 'block', marginBottom: '8px', fontWeight: '600', color: '#4a5568' }}>
              نوع المستخدم:
            </label>
            <select 
              name="userType" 
              value={formData.userType}
              onChange={handleChange}
              style={{ 
                width: '100%', 
                padding: '12px 16px',
                border: '2px solid #e2e8f0',
                borderRadius: '12px',
                fontSize: '16px',
                transition: 'all 0.3s ease',
                background: 'white'
              }}
            >
              <option value="teacher">👨‍🏫 معلم</option>
              <option value="student">👨‍🎓 طالب</option>
              <option value="admin">👨‍💼 إداري</option>
            </select>
          </div>

          {/* حقل البريد الإلكتروني */}
          <div style={{ marginBottom: '20px' }}>
            <label style={{ display: 'block', marginBottom: '8px', fontWeight: '600', color: '#4a5568' }}>
              📧 البريد الإلكتروني:
            </label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="أدخل بريدك الإلكتروني"
              style={{ 
                width: '100%', 
                padding: '12px 16px',
                border: '2px solid #e2e8f0',
                borderRadius: '12px',
                fontSize: '16px',
                transition: 'all 0.3s ease',
                background: 'white'
              }}
              required
            />
          </div>

          {/* حقل كلمة المرور */}
          <div style={{ marginBottom: '20px' }}>
            <label style={{ display: 'block', marginBottom: '8px', fontWeight: '600', color: '#4a5568' }}>
              🔒 كلمة المرور:
            </label>
            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="أدخل كلمة المرور"
              style={{ 
                width: '100%', 
                padding: '12px 16px',
                border: '2px solid #e2e8f0',
                borderRadius: '12px',
                fontSize: '16px',
                transition: 'all 0.3s ease',
                background: 'white'
              }}
              required
            />
          </div>

          {/* زر تسجيل الدخول */}
          <button 
            type="submit"
            disabled={isLoading}
            style={{
              width: '100%',
              padding: '14px',
              background: 'linear-gradient(135deg, #667eea, #764ba2)',
              color: 'white',
              border: 'none',
              borderRadius: '12px',
              fontSize: '16px',
              fontWeight: '600',
              cursor: isLoading ? 'not-allowed' : 'pointer',
              opacity: isLoading ? 0.7 : 1,
              transition: 'all 0.3s ease'
            }}
          >
            {isLoading ? (
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <div style={{
                  width: '20px',
                  height: '20px',
                  border: '2px solid transparent',
                  borderTop: '2px solid white',
                  borderRadius: '50%',
                  animation: 'spin 1s linear infinite',
                  marginRight: '8px'
                }}></div>
                جاري التسجيل...
              </div>
            ) : (
              'تسجيل الدخول'
            )}
          </button>
        </form>

        {/* حسابات تجريبية */}
        <div style={{ marginTop: '30px', paddingTop: '20px', borderTop: '1px solid #e2e8f0' }}>
          <p style={{ textAlign: 'center', color: '#718096', marginBottom: '12px' }}>حسابات تجريبية:</p>
          <div style={{ display: 'flex', gap: '8px' }}>
            <button
              onClick={() => setFormData({
                email: 'teacher@demo.com',
                password: 'demo123',
                userType: 'teacher'
              })}
              style={{
                flex: 1,
                padding: '8px 12px',
                border: '1px solid #48bb78',
                borderRadius: '8px',
                background: 'white',
                color: '#48bb78',
                fontSize: '12px',
                cursor: 'pointer',
                transition: 'all 0.3s ease'
              }}
            >
              معلم تجريبي
            </button>
            <button
              onClick={() => setFormData({
                email: 'student@demo.com',
                password: 'demo123',
                userType: 'student'
              })}
              style={{
                flex: 1,
                padding: '8px 12px',
                border: '1px solid #ed8936',
                borderRadius: '8px',
                background: 'white',
                color: '#ed8936',
                fontSize: '12px',
                cursor: 'pointer',
                transition: 'all 0.3s ease'
              }}
            >
              طالب تجريبي
            </button>
          </div>
        </div>

        {/* تذييل الصفحة */}
        <div style={{ marginTop: '30px', textAlign: 'center', color: '#a0aec0', fontSize: '12px' }}>
          <p>© 2024 منصة تقييم الطلاب. جميع الحقوق محفوظة.</p>
        </div>
      </div>

      <style>{`
        @keyframes spin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
        
        select:focus, input:focus {
          outline: none;
          border-color: #667eea;
          box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.1);
        }
        
        button:hover:not(:disabled) {
          transform: translateY(-1px);
          box-shadow: 0 10px 20px rgba(0,0,0,0.2);
        }
      `}</style>
    </div>
  );
};

export default Login;