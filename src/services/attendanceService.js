// src/services/attendanceService.js
import { dbAdapter } from '../api/dbAdapter';
import { v4 as uuidv4 } from 'uuid';

export async function markAttendance(payload) {
  const id = payload.id || uuidv4();
  const sql = `INSERT INTO student_attendance (id, student_id, section_id, academic_year_id, attendance_date, status, created_at)
               VALUES (?, ?, ?, ?, ?, ?, datetime('now'))`;
  return dbAdapter.run(sql, [id, payload.student_id, payload.section_id, payload.academic_year_id, payload.attendance_date, payload.status]);
}
