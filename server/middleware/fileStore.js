import { readFileSync, writeFileSync } from 'fs'
import { fileURLToPath } from 'url'
import { dirname, join, resolve } from 'path'

const __dirname = dirname(fileURLToPath(import.meta.url))
const DATA_DIR = resolve(join(__dirname, '../data'))

function safePath(file) {
  if (!file || typeof file !== 'string') throw new Error('Invalid filename')
  const resolved = resolve(join(DATA_DIR, file))
  if (!resolved.startsWith(DATA_DIR + '/') && resolved !== DATA_DIR) {
    throw new Error('Path traversal detected')
  }
  return resolved
}

export function readData(file) {
  return JSON.parse(readFileSync(safePath(file), 'utf-8'))
}

export function writeData(file, data) {
  writeFileSync(safePath(file), JSON.stringify(data, null, 2))
}
