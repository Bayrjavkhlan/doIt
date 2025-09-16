import * as SQLite from "expo-sqlite";

export let db: SQLite.SQLiteDatabase | null = null;

export const initDB = async () => {
  db = await SQLite.openDatabaseAsync("flashcards.db");

  await db.execAsync(`
    CREATE TABLE IF NOT EXISTS folders (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT,
      description TEXT,
      parent_id INTEGER,
      created_at TEXT DEFAULT (datetime('now','localtime'))
    );

    CREATE TABLE IF NOT EXISTS flashcards (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      question TEXT,
      answer TEXT,
      priority INTEGER,
      folder_id INTEGER,
      created_at TEXT DEFAULT (datetime('now','localtime'))
    );

    CREATE TABLE IF NOT EXISTS labels (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT,
      created_at TEXT DEFAULT (datetime('now','localtime'))
    );

    CREATE TABLE IF NOT EXISTS flashcard_labels (
      flashcard_id INTEGER,
      label_id INTEGER
    );

    CREATE TABLE IF NOT EXISTS sm2 (
      flashcard_id INTEGER PRIMARY KEY,
      interval INTEGER,
      repetition INTEGER,
      ef REAL,
      next_review TEXT
    );
  `);

  return db;
};
