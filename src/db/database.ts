import { DatabaseSync } from "node:sqlite";

const database = new DatabaseSync(':memory:');

export async function initDb() {
	await database.exec(`
			CREATE TABLE IF NOT EXISTS movies (
				id INTEGER PRIMARY KEY AUTOINCREMENT,
				year INTEGER,
				title TEXT,
				studios TEXT,
				producers TEXT,
				winner BOOLEAN
			)
		`);
    console.log('Database initialized.');
}

export function getDb(): DatabaseSync {
    return database;
}

export function closeDb() {
    database.close();
}

export type { DatabaseSync };