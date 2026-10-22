import { Router } from 'express'
import { readData, writeData } from '../middleware/fileStore.js'
import { authenticate, adminOnly } from '../middleware/auth.js'

const router = Router()

router.get('/', (req, res) => {
  res.json(readData('books.json'))
})

router.get('/:id', (req, res) => {
  const books = readData('books.json')
  const book = books.find((b) => b.id === Number(req.params.id))
  if (!book) return res.status(404).json({ message: 'Book not found' })
  res.json(book)
})

router.post('/', authenticate, adminOnly, (req, res) => {
  const { title, author, price, category, description } = req.body
  if (!title || !author || !price || !category) return res.status(400).json({ message: 'Missing required fields' })
  const books = readData('books.json')
  const newBook = { id: Date.now(), title, author, price: Number(price), category, description: description || '' }
  books.push(newBook)
  writeData('books.json', books)
  res.status(201).json(newBook)
})

router.put('/:id', authenticate, adminOnly, (req, res) => {
  const books = readData('books.json')
  const idx = books.findIndex((b) => b.id === Number(req.params.id))
  if (idx === -1) return res.status(404).json({ message: 'Book not found' })
  books[idx] = { ...books[idx], ...req.body, id: books[idx].id }
  writeData('books.json', books)
  res.json(books[idx])
})

router.delete('/:id', authenticate, adminOnly, (req, res) => {
  const books = readData('books.json')
  const filtered = books.filter((b) => b.id !== Number(req.params.id))
  if (filtered.length === books.length) return res.status(404).json({ message: 'Book not found' })
  writeData('books.json', filtered)
  res.json({ message: 'Book deleted' })
})

export default router
