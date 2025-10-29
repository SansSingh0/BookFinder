# 📚 Book Finder

Book Finder is a React-based web application that allows users to search for books using the [Open Library Search API](https://openlibrary.org/developers/api).
It provides book details such as title, author, publication year, and cover image — making it easy for students and readers to discover new books quickly.

---

## 🚀 Live Demo

👉 [Deployed Link](#) (Add your CodeSandbox, Netlify, or Vercel link here)

---

## 🎯 Features

* 🔍 Search books by title using the Open Library API
* 📖 Displays title, author, publication year, and cover image
* ⚡ Real-time search with instant results
* 🎨 Responsive design using Tailwind CSS
* 💡 Error handling for missing results or invalid searches

---

## 🛠️ Tech Stack

* **Frontend Framework:** React + Vite
* **Styling:** Tailwind CSS
* **API:** Open Library Search API
* **State Management:** React useState & useEffect hooks

---

## 🧩 API Reference

**Base URL:**

```
https://openlibrary.org/search.json?title={bookTitle}
```

**Example:**

```
https://openlibrary.org/search.json?title=harry%20potter
```

---

## ⚙️ Installation & Setup

1. **Clone the repository**

   ```bash
   git clone https://github.com/yourusername/book-finder.git
   cd book-finder
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Run the development server**

   ```bash
   npm run dev
   ```

4. **Open in browser**
   Visit [http://localhost:5173](http://localhost:5173)

---

## 📂 Project Structure

```
book-finder/
├── public/
├── src/
│   ├── components/
│   │   └── BookCard.jsx
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── index.html
├── package.json
├── vite.config.mjs
└── README.md
```

---

## 💡 Future Enhancements

* 📌 Add search filters (author, genre, year)
* ⭐ Add favorites/bookmark feature
* 📱 Add pagination and better mobile UI

---

## 👨‍🎓 About

**Project for:** Book Finder Assignment
**Created by:** Sanskriti Singh
**Purpose:** To help users (like college student Alex) easily find and explore books from the Open Library.

---
