// scripts/init-db.js
import fs from 'fs';
import path from 'path';
import Database from 'better-sqlite3';

const dbDir = path.resolve('localdb');
const dbPath = path.join(dbDir, 'school_app.db');
const schemaPath = path.join(dbDir, 'schema.sql');

if (!fs.existsSync(dbDir)) fs.mkdirSync(dbDir, { recursive: true });

if (!fs.existsSync(schemaPath)) {
  console.error('schema.sql not found in localdb/. Put schema.sql there first.');
  process.exit(1);
}

const schema = fs.readFileSync(schemaPath, 'utf8');

const db = new Database(dbPath);
db.exec('PRAGMA foreign_keys = ON;');
db.exec(schema);

console.log('✔ SQLite DB created/updated at', dbPath);
db.close();
