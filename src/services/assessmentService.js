// src/services/assessmentsService.js
import { dbAdapter } from '../api/dbAdapter';
import { v4 as uuidv4 } from 'uuid';

export async function createAssessment(payload) {
  const id = payload.id || uuidv4();
  const sql = `INSERT INTO assessments (id, teacher_id, subject_id, class_id, section_id, academic_year_id, title_ar, description, category, assessment_date, created_at, updated_at)
               VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, date('now'), datetime('now'), datetime('now'))`;
  return dbAdapter.run(sql, [id, payload.teacher_id, payload.subject_id, payload.class_id, payload.section_id, payload.academic_year_id, payload.title_ar, payload.description, payload.category, payload.assessment_date]);
}

export async function getAssessmentsForTeacher(teacherId) {
  return dbAdapter.all('SELECT * FROM assessments WHERE teacher_id = ? ORDER BY assessment_date DESC', [teacherId]);
}
