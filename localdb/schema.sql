-- ملف schema.sql (متوافق مع SQLite)
PRAGMA foreign_keys = ON;

CREATE TABLE IF NOT EXISTS countries (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name_ar TEXT NOT NULL,
  name_en TEXT,
  code TEXT UNIQUE NOT NULL,
  phone_code TEXT,
  currency TEXT,
  created_at TEXT DEFAULT CURRENT_TIMESTAMP,
  updated_at TEXT DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS governorates (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  country_id INTEGER NOT NULL REFERENCES countries(id) ON DELETE CASCADE,
  name_ar TEXT NOT NULL,
  name_en TEXT,
  created_at TEXT DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS cities (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  governorate_id INTEGER NOT NULL REFERENCES governorates(id) ON DELETE CASCADE,
  name_ar TEXT NOT NULL,
  name_en TEXT,
  created_at TEXT DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS schools (
  id TEXT PRIMARY KEY,
  name_ar TEXT NOT NULL,
  name_en TEXT,
  logo_url TEXT,
  country_id INTEGER NOT NULL,
  governorate_id INTEGER NOT NULL,
  city_id INTEGER NOT NULL,
  address_detail TEXT,
  phone TEXT,
  email TEXT,
  website TEXT,
  established_year INTEGER,
  school_type TEXT,
  description TEXT,
  is_active INTEGER DEFAULT 1,
  created_at TEXT DEFAULT CURRENT_TIMESTAMP,
  updated_at TEXT DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS user_profiles (
  id TEXT PRIMARY KEY,
  school_id TEXT,
  full_name_ar TEXT NOT NULL,
  full_name_en TEXT,
  phone TEXT,
  whatsapp TEXT,
  photo_url TEXT,
  role TEXT DEFAULT 'teacher',
  is_active INTEGER DEFAULT 1,
  email_verified INTEGER DEFAULT 0,
  last_login TEXT,
  created_at TEXT DEFAULT CURRENT_TIMESTAMP,
  updated_at TEXT DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS teachers (
  id TEXT PRIMARY KEY,
  school_id TEXT NOT NULL,
  specialization TEXT NOT NULL,
  qualifications TEXT,
  years_of_experience INTEGER,
  bio TEXT,
  teaching_style TEXT,
  office_hours TEXT,
  social_links TEXT,
  created_at TEXT DEFAULT CURRENT_TIMESTAMP,
  updated_at TEXT DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS academic_years (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  school_id TEXT NOT NULL,
  name TEXT NOT NULL,
  start_date TEXT NOT NULL,
  end_date TEXT NOT NULL,
  is_current INTEGER DEFAULT 0,
  status TEXT DEFAULT 'active',
  created_at TEXT DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS classes (
  id TEXT PRIMARY KEY,
  school_id TEXT NOT NULL,
  academic_year_id INTEGER NOT NULL,
  name_ar TEXT NOT NULL,
  name_en TEXT,
  grade_level TEXT NOT NULL,
  stage TEXT NOT NULL,
  is_active INTEGER DEFAULT 1,
  created_at TEXT DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS sections (
  id TEXT PRIMARY KEY,
  class_id TEXT NOT NULL,
  name_ar TEXT NOT NULL,
  name_en TEXT,
  capacity INTEGER,
  homeroom_teacher_id TEXT,
  is_active INTEGER DEFAULT 1,
  created_at TEXT DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS subjects (
  id TEXT PRIMARY KEY,
  school_id TEXT NOT NULL,
  name_ar TEXT NOT NULL,
  name_en TEXT,
  code TEXT,
  total_score INTEGER DEFAULT 100,
  is_active INTEGER DEFAULT 1,
  created_at TEXT DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS teacher_subjects (
  id TEXT PRIMARY KEY,
  teacher_id TEXT NOT NULL,
  subject_id TEXT NOT NULL,
  class_id TEXT NOT NULL,
  section_id TEXT NOT NULL,
  academic_year_id INTEGER NOT NULL,
  is_active INTEGER DEFAULT 1,
  created_at TEXT DEFAULT CURRENT_TIMESTAMP
);
CREATE UNIQUE INDEX IF NOT EXISTS idx_teacher_subjects_unique ON teacher_subjects(teacher_id, subject_id, class_id, section_id, academic_year_id);

CREATE TABLE IF NOT EXISTS students (
  id TEXT PRIMARY KEY,
  school_id TEXT NOT NULL,
  full_name_ar TEXT NOT NULL,
  full_name_en TEXT,
  national_id TEXT UNIQUE,
  birth_date TEXT,
  gender TEXT,
  nationality TEXT,
  parent_name TEXT,
  parent_phone TEXT,
  parent_relation TEXT,
  student_code TEXT UNIQUE,
  enrollment_date TEXT DEFAULT (date('now')),
  medical_notes TEXT,
  special_needs TEXT,
  is_active INTEGER DEFAULT 1,
  created_at TEXT DEFAULT CURRENT_TIMESTAMP,
  updated_at TEXT DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS student_enrollments (
  id TEXT PRIMARY KEY,
  student_id TEXT NOT NULL,
  school_id TEXT NOT NULL,
  academic_year_id INTEGER NOT NULL,
  class_id TEXT NOT NULL,
  section_id TEXT NOT NULL,
  enrollment_status TEXT DEFAULT 'active',
  created_at TEXT DEFAULT CURRENT_TIMESTAMP
);
CREATE UNIQUE INDEX IF NOT EXISTS idx_enrollment_unique ON student_enrollments(student_id, academic_year_id);

CREATE TABLE IF NOT EXISTS assessments (
  id TEXT PRIMARY KEY,
  teacher_id TEXT NOT NULL,
  subject_id TEXT NOT NULL,
  class_id TEXT NOT NULL,
  section_id TEXT NOT NULL,
  academic_year_id INTEGER NOT NULL,
  title_ar TEXT NOT NULL,
  description TEXT,
  category TEXT NOT NULL,
  stage TEXT,
  term TEXT,
  assessment_date TEXT DEFAULT (date('now')),
  total_score REAL DEFAULT 100,
  weight REAL DEFAULT 100,
  config TEXT,
  status TEXT DEFAULT 'draft',
  created_at TEXT DEFAULT CURRENT_TIMESTAMP,
  updated_at TEXT DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS assessment_criteria (
  id TEXT PRIMARY KEY,
  assessment_id TEXT NOT NULL,
  name_ar TEXT NOT NULL,
  max_score REAL NOT NULL,
  weight_percentage REAL DEFAULT 100,
  order_index INTEGER DEFAULT 0,
  created_at TEXT DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS student_assessment_results (
  id TEXT PRIMARY KEY,
  assessment_id TEXT NOT NULL,
  student_id TEXT NOT NULL,
  criterion_id TEXT NOT NULL,
  score REAL,
  error_type TEXT DEFAULT 'none',
  confidence_level TEXT,
  anxiety_level TEXT,
  qualitative_rating INTEGER,
  intervention_suggested TEXT,
  teacher_feedback TEXT,
  custom_metrics TEXT,
  created_at TEXT DEFAULT CURRENT_TIMESTAMP,
  updated_at TEXT DEFAULT CURRENT_TIMESTAMP,
  UNIQUE(assessment_id, student_id, criterion_id)
);

CREATE TABLE IF NOT EXISTS student_assessment_summaries (
  id TEXT PRIMARY KEY,
  assessment_id TEXT NOT NULL,
  student_id TEXT NOT NULL,
  total_score REAL,
  percentage REAL,
  calculated_risk_score REAL,
  hybrid_risk_level TEXT,
  teacher_general_notes TEXT,
  created_at TEXT DEFAULT CURRENT_TIMESTAMP,
  updated_at TEXT DEFAULT CURRENT_TIMESTAMP,
  UNIQUE(assessment_id, student_id)
);

CREATE TABLE IF NOT EXISTS student_attendance (
  id TEXT PRIMARY KEY,
  student_id TEXT NOT NULL,
  section_id TEXT NOT NULL,
  academic_year_id INTEGER NOT NULL,
  attendance_date TEXT DEFAULT (date('now')),
  status TEXT DEFAULT 'present',
  notes TEXT,
  created_at TEXT DEFAULT CURRENT_TIMESTAMP,
  UNIQUE(student_id, attendance_date)
);

CREATE TABLE IF NOT EXISTS student_observations (
  id TEXT PRIMARY KEY,
  student_id TEXT NOT NULL,
  teacher_id TEXT NOT NULL,
  observation_date TEXT DEFAULT (date('now')),
  observation TEXT NOT NULL,
  priority TEXT DEFAULT 'medium',
  tags TEXT,
  created_at TEXT DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS assignments (
  id TEXT PRIMARY KEY,
  teacher_id TEXT NOT NULL,
  subject_id TEXT NOT NULL,
  section_id TEXT NOT NULL,
  title_ar TEXT NOT NULL,
  description TEXT,
  due_date TEXT,
  created_at TEXT DEFAULT CURRENT_TIMESTAMP,
  updated_at TEXT DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS assignment_submissions (
  id TEXT PRIMARY KEY,
  assignment_id TEXT NOT NULL,
  student_id TEXT NOT NULL,
  submitted_content TEXT,
  score REAL,
  status TEXT DEFAULT 'not_submitted',
  created_at TEXT DEFAULT CURRENT_TIMESTAMP,
  updated_at TEXT DEFAULT CURRENT_TIMESTAMP,
  UNIQUE(assignment_id, student_id)
);

CREATE TABLE IF NOT EXISTS intervention_plans (
  id TEXT PRIMARY KEY,
  student_id TEXT NOT NULL,
  teacher_id TEXT NOT NULL,
  title TEXT NOT NULL,
  goals TEXT,
  strategies TEXT,
  status TEXT DEFAULT 'active',
  created_at TEXT DEFAULT CURRENT_TIMESTAMP,
  updated_at TEXT DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX IF NOT EXISTS idx_students_school ON students(school_id);
CREATE INDEX IF NOT EXISTS idx_enrollments_student ON student_enrollments(student_id);
CREATE INDEX IF NOT EXISTS idx_enrollments_section ON student_enrollments(section_id);
CREATE INDEX IF NOT EXISTS idx_assessments_teacher ON assessments(teacher_id);
CREATE INDEX IF NOT EXISTS idx_assessments_date ON assessments(assessment_date);
CREATE INDEX IF NOT EXISTS idx_results_assessment ON student_assessment_results(assessment_id);
CREATE INDEX IF NOT EXISTS idx_results_student ON student_assessment_results(student_id);
