import React, { useState, useEffect } from 'react'
import SearchBar from './components/SearchBar'
import BookCard from './components/BookCard'
import Pagination from './components/Pagination'

export default function App() {
  const [query, setQuery] = useState('')
  const [books, setBooks] = useState([])
  const [loading, setLoading] = useState(false)
  const [page, setPage] = useState(1)
  const [pages, setPages] = useState(0)
  const [error, setError] = useState(null)
  const [favorites, setFavorites] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('bf_favs') || '[]')
    } catch (e) {
      return []
    }
  })

  const PAGE_SIZE = 20

  useEffect(() => {
    localStorage.setItem('bf_favs', JSON.stringify(favorites))
  }, [favorites])

  useEffect(() => {
    if (!query) {
      setBooks([])
      setPages(0)
      setError(null)
      return
    }

    const controller = new AbortController()
    async function fetchBooks() {
      setLoading(true)
      setError(null)
      try {
        const start = (page - 1) * PAGE_SIZE
        const url = `https://openlibrary.org/search.json?title=${encodeURIComponent(
          query
        )}&limit=${PAGE_SIZE}&offset=${start}`
        const res = await fetch(url, { signal: controller.signal })
        if (!res.ok) throw new Error('Network response not ok')
        const data = await res.json()
        setBooks(data.docs || [])
        setPages(Math.ceil((data.numFound || 0) / PAGE_SIZE))
      } catch (err) {
        if (err.name !== 'AbortError') setError(err.message)
      } finally {
        setLoading(false)
      }
    }

    fetchBooks()
    return () => controller.abort()
  }, [query, page])

  function toggleFavorite(book) {
    const key = book.key || `${book.title}-${book.cover_i || ''}`
    setFavorites((prev) => {
      const exists = prev.find((b) => b.key === key)
      if (exists) return prev.filter((b) => b.key !== key)
      return [...prev, { key, title: book.title, author_name: book.author_name, cover_i: book.cover_i }]
    })
  }

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-5xl mx-auto">
        <header className="mb-6">
          <h1 className="text-3xl font-bold">Book Finder 📚</h1>
          <p className="text-sm text-gray-600">Search books by title. Powered by Open Library.</p>
        </header>

        <SearchBar
          defaultQuery="harry potter"
          onSearch={(q) => {
            setPage(1)
            setQuery(q)
          }}
        />

        <section className="mt-6">
          <div className="flex items-center justify-between">
            <div className="text-sm text-gray-700">Results: {books.length} — Page {page} of {pages || 0}</div>
          </div>

          {loading && <div className="mt-6">Loading...</div>}
          {error && <div className="mt-6 text-red-600">Error: {error}</div>}

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-4">
            {books.map((b) => (
              <BookCard key={b.key || b.cover_i} book={b} onToggleFav={() => toggleFavorite(b)} isFav={favorites.some(f => f.key === (b.key || `${b.title}-${b.cover_i || ''}`))} />
            ))}
          </div>

          {pages > 1 && (
            <Pagination page={page} setPage={setPage} pages={pages} />
          )}
        </section>
      </div>
    </div>
  )
}
