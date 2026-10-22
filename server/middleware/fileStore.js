import { readFileSync, writeFileSync } from 'fs'
import { fileURLToPath } from 'url'
import { dirname, join } from 'path'

const __dirname = dirname(fileURLToPath(import.meta.url))

export function readData(file) {
  const path = join(__dirname, '../data', file)
  return JSON.parse(readFileSync(path, 'utf-8'))
}

export function writeData(file, data) {
  const path = join(__dirname, '../data', file)
  writeFileSync(path, JSON.stringify(data, null, 2))
}
