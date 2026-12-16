import { mkdir, readFile, rename, writeFile } from 'node:fs/promises';
import path from 'node:path';

/**
 * Simple serialized JSON array store with atomic temp-file writes.
 */
export class JsonStore {
  constructor(dataDir) {
    this.dataDir = dataDir;
    this.queues = new Map();
  }

  async ensureDir() {
    await mkdir(this.dataDir, { recursive: true });
  }

  resolveFile(filename) {
    return path.join(this.dataDir, filename);
  }

  async readAll(filename) {
    await this.ensureDir();
    const filePath = this.resolveFile(filename);
    try {
      const raw = await readFile(filePath, 'utf8');
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : [];
    } catch (err) {
      if (err && err.code === 'ENOENT') {
        return [];
      }
      throw err;
    }
  }

  append(filename, record) {
    const previous = this.queues.get(filename) ?? Promise.resolve();
    const next = previous
      .catch(() => {})
      .then(async () => {
        const records = await this.readAll(filename);
        records.push(record);
        const filePath = this.resolveFile(filename);
        const tmpPath = `${filePath}.${process.pid}.${Date.now()}.tmp`;
        await writeFile(tmpPath, `${JSON.stringify(records, null, 2)}\n`, 'utf8');
        await rename(tmpPath, filePath);
        return record;
      });
    this.queues.set(filename, next);
    return next;
  }
}
