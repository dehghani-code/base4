import Database from 'better-sqlite3';
import fs from 'node:fs';
import path from 'node:path';

let database: Database.Database | null = null;

export function getDb(): Database.Database {
  if (database) return database;

  const directory = process.env.DATA_DIR || path.join(process.cwd(), '.data');
  fs.mkdirSync(directory, { recursive: true });

  database = new Database(path.join(directory, 'forma.db'));
  database.pragma('journal_mode = WAL');
  database.exec(`
    CREATE TABLE IF NOT EXISTS inquiries (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      email TEXT NOT NULL,
      phone TEXT,
      project_type TEXT NOT NULL,
      location TEXT NOT NULL,
      budget TEXT NOT NULL,
      description TEXT NOT NULL,
      created_at TEXT NOT NULL
    );
  `);

  return database;
}

export type Inquiry = {
  name: string;
  email: string;
  phone: string;
  projectType: string;
  location: string;
  budget: string;
  description: string;
};

export function saveInquiry(inquiry: Inquiry): number {
  const db = getDb();
  const result = db
    .prepare(
      `INSERT INTO inquiries (name, email, phone, project_type, location, budget, description, created_at)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
    )
    .run(
      inquiry.name,
      inquiry.email,
      inquiry.phone,
      inquiry.projectType,
      inquiry.location,
      inquiry.budget,
      inquiry.description,
      new Date().toISOString(),
    );

  return Number(result.lastInsertRowid);
}
