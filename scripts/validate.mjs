import { readFile } from 'node:fs/promises';
import Ajv from 'ajv';
const read = async (path) => JSON.parse(await readFile(new URL(path, import.meta.url), 'utf8'));
const schema = await read('../registry/schema.json');
const index = await read('../public/index.json');
const validate = new Ajv({allErrors:true}).compile(schema);
if (!validate(index)) { console.error(validate.errors); process.exit(1); }
for (const p of Object.values(index.packages)) for (const [v, m] of Object.entries(p.versions)) { if (v !== m.version) throw new Error('Version key mismatch: '+v); }
console.log('Registry validation passed');
