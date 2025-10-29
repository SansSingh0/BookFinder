import React from 'react'

export default function Pagination({ page, setPage, pages }) {
  function go(n) {
    if (n < 1) n = 1
    if (n > pages) n = pages
    setPage(n)
  }

  return (
    <div className="flex gap-2 mt-4 items-center">
      <button onClick={() => go(page - 1)} className="px-3 py-1 border rounded">Prev</button>
      <div className="text-sm">Page {page} of {pages}</div>
      <button onClick={() => go(page + 1)} className="px-3 py-1 border rounded">Next</button>
    </div>
  )
}
