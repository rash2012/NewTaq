// src/api/localSqlAdapters/nodeAdapter.js
import Database from 'better-sqlite3';
import path from 'path';
import fs from 'fs';

const dbPath = path.resolve(process.cwd(), 'localdb', 'school_app.db');

function ensureDb() {
  if (!fs.existsSync(dbPath)) {
    throw new Error('Local DB not found. Run: npm run init-db');
  }
  const db = new Database(dbPath, { fileMustExist: true });
  db.pragma('journal_mode = WAL');
  db.pragma('foreign_keys = ON');
  return db;
}

export const nodeAdapter = {
  run(sql, params = []) {
    const db = ensureDb();
    const stmt = db.prepare(sql);
    const res = stmt.run(...params);
    db.close();
    return res;
  },
  all(sql, params = []) {
    const db = ensureDb();
    const stmt = db.prepare(sql);
    const res = stmt.all(...params);
    db.close();
    return res;
  },
  get(sql, params = []) {
    const db = ensureDb();
    const stmt = db.prepare(sql);
    const res = stmt.get(...params);
    db.close();
    return res;
  }
};
