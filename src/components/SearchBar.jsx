import React, { useState } from 'react'

export default function SearchBar({ defaultQuery = '', onSearch }) {
  const [value, setValue] = useState(defaultQuery)

  function submit(e) {
    e.preventDefault()
    if (value.trim()) onSearch(value.trim())
  }

  return (
    <form onSubmit={submit} className="flex gap-2">
      <input
        value={value}
        onChange={(e) => setValue(e.target.value)}
        placeholder="Search by book title"
        className="flex-1 p-3 border rounded"
      />
      <button className="px-4 py-2 bg-blue-600 text-white rounded" type="submit">Search</button>
    </form>
  )
}
