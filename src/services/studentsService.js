// src/services/studentsService.js
import { dbAdapter } from '../api/dbAdapter';
import { v4 as uuidv4 } from 'uuid';

export async function createStudent(payload) {
  const id = payload.id || uuidv4();
  const sql = `INSERT INTO students (id, school_id, full_name_ar, full_name_en, national_id, birth_date, gender, created_at, updated_at)
               VALUES (?, ?, ?, ?, ?, ?, ?, datetime('now'), datetime('now'))`;
  return dbAdapter.run(sql, [id, payload.school_id, payload.full_name_ar, payload.full_name_en, payload.national_id, payload.birth_date, payload.gender]);
}

export async function getStudentsBySchool(schoolId) {
  const sql = `SELECT * FROM students WHERE school_id = ? ORDER BY full_name_ar`;
  return dbAdapter.all(sql, [schoolId]);
}
