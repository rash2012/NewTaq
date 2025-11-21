import React, { createContext, useContext, useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

// إنشاء السياق
const AuthContext = createContext();

// هوك الاستخدام
export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

// مقدم السياق
export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    // التحقق من جلسة المستخدم المخزنة
    const storedUser = localStorage.getItem('user');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
    setLoading(false);
  }, []);

  const login = async (email, password, userType) => {
    try {
      // محاكاة عملية تسجيل الدخول
      const mockUser = {
        id: '1',
        email,
        userType,
        fullName: userType === 'teacher' ? 'أحمد محمد' : 'محمد أحمد',
        schoolId: 'school-1',
        avatar: null
      };
navigate('/dashboard');
      setUser(mockUser);
      localStorage.setItem('user', JSON.stringify(mockUser));
      
      // التوجيه بعد تسجيل الدخول
      navigate('/dashboard');
      
      return mockUser;
    } catch (error) {
      throw new Error('فشل تسجيل الدخول. يرجى التحقق من بيانات الاعتماد.');
    }
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('user');
    navigate('/login');
  };

  const value = {
    user,
    login,
    logout,
    loading
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};