// src/api/syncService.js
import { dbAdapter } from './dbAdapter';
import { supabase } from './supabaseClient';

/**
 * مثال بسيط: دفع طلاب محليين إلى Supabase (upsert)
 * يعتمد على أن جداول Supabase نفسها موجودة وأن الحقول متوافقة.
 */
export async function pushLocalStudentsToSupabase() {
  const students = await dbAdapter.all('SELECT * FROM students');
  for (const st of students) {
    // supabase expects JS objects with same keys
    const { data, error } = await supabase.from('students').upsert(st);
    if (error) console.error('upsert error', error);
  }
}

/**
 * جلب الطلبة من Supabase وتخزينهم محلياً (بـ upsert بسيط)
 */
export async function pullStudentsFromSupabase() {
  const { data, error } = await supabase.from('students').select('*');
  if (error) throw error;
  for (const s of data) {
    // استخدم REPLACE INTO أو INSERT OR REPLACE
    const sql = `INSERT OR REPLACE INTO students (id, school_id, full_name_ar, full_name_en, national_id, birth_date, gender, created_at, updated_at)
                 VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`;
    await dbAdapter.run(sql, [s.id, s.school_id, s.full_name_ar, s.full_name_en, s.national_id, s.birth_date, s.gender, s.created_at || new Date().toISOString(), s.updated_at || new Date().toISOString()]);
  }
}
