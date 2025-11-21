// src/hooks/useMode.js
import { useState, useEffect } from 'react';

export function useMode(initial = 'local') {
  const [mode, setMode] = useState(initial); // 'local' | 'online'
  useEffect(() => {
    // حفظ تفضيل المستخدم في localStorage
    localStorage.setItem('taq_mode', mode);
  }, [mode]);
  return { mode, setMode };
}
