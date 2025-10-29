import React from 'react'

export default function BookCard({ book, onToggleFav, isFav }) {
  const coverId = book.cover_i
  const cover = coverId ? `https://covers.openlibrary.org/b/id/${coverId}-M.jpg` : null
  const authors = book.author_name || []
  const year = book.first_publish_year

  return (
    <article className="border rounded bg-white p-3 flex flex-col">
      <div className="flex items-start gap-3">
        <div className="w-20 h-28 bg-gray-100 flex-shrink-0 flex items-center justify-center overflow-hidden rounded">
          {cover ? (
            <img src={cover} alt={book.title} className="w-full h-full object-cover" />
          ) : (
            <div className="text-xs text-gray-500">No cover</div>
          )}
        </div>
        <div className="flex-1">
          <h3 className="font-semibold">{book.title}</h3>
          <div className="text-sm text-gray-600">{authors.slice(0,2).join(', ')}</div>
          <div className="text-xs text-gray-500 mt-2">First published: {year || '—'}</div>
        </div>
        <div className="flex flex-col items-end">
          <button onClick={onToggleFav} aria-label="favorite" className="text-2xl">{isFav ? '❤️' : '🤍'}</button>
          <a href={`https://openlibrary.org${book.key}`} target="_blank" rel="noreferrer" className="text-xs mt-2 text-blue-600">View</a>
        </div>
      </div>
    </article>
  )
}
