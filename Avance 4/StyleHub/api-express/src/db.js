// Persistencia en un archivo JSON
import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const FILE = fileURLToPath(new URL('../db.json', import.meta.url));

export const db = JSON.parse(readFileSync(FILE, 'utf-8'));

export function save() {
  writeFileSync(FILE, JSON.stringify(db, null, 2));
}
