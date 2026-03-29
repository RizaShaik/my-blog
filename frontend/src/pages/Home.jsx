import { useState, useEffect, useCallback } from 'react'
import axios from 'axios'
import BlogCard from '../components/BlogCard'
import CreateBlogModal from '../components/CreateBlogModal'

const API_BASE = import.meta.env.VITE_API_URL || '/api'

export default function Home() {
  const [blogs, setBlogs] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [showModal, setShowModal] = useState(false)

  const fetchBlogs = useCallback(async () => {
    setLoading(true)
    setError('')
    try {
      const res = await axios.get(`${API_BASE}/blogs`)
      setBlogs(res.data.data || [])
    } catch (err) {
      setError('Could not load blogs. Please ensure the backend server is running.')
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    fetchBlogs()
  }, [fetchBlogs])

  return (
    <>
      {/* Hero Header */}
      <section className="mb-12 text-center py-10 border-b-2 border-ink/10">
        <p className="text-xs font-body font-semibold uppercase tracking-[0.3em] text-accent mb-3">
          University Blog Platform
        </p>
        <h1 className="font-display text-5xl md:text-6xl font-bold text-ink leading-tight mb-4">
          Ideas Worth <span className="italic text-accent">Reading</span>
        </h1>
        <p className="font-body text-muted text-lg max-w-xl mx-auto leading-relaxed">
          A community space for students to share knowledge, research, and stories.
        </p>
        <button
          onClick={() => setShowModal(true)}
          className="mt-7 inline-block bg-ink hover:bg-accent text-paper font-body font-semibold px-8 py-3 rounded-sm transition-all duration-200 shadow-md hover:shadow-lg hover:-translate-y-0.5"
        >
          Start Writing →
        </button>
      </section>

      {/* Blog Grid */}
      <section>
        <div className="flex items-center justify-between mb-6">
          <h2 className="font-display text-2xl font-bold text-ink">
            Latest Posts
            {!loading && (
              <span className="ml-2 text-sm font-body font-normal text-muted">
                ({blogs.length} {blogs.length === 1 ? 'post' : 'posts'})
              </span>
            )}
          </h2>
          <button
            onClick={fetchBlogs}
            className="text-xs text-muted hover:text-accent font-body transition-colors"
          >
            ↻ Refresh
          </button>
        </div>

        {/* Loading State */}
        {loading && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3].map((i) => (
              <div key={i} className="bg-white rounded-sm h-72 animate-pulse">
                <div className="bg-gray-200 h-48 rounded-t-sm" />
                <div className="p-5 space-y-3">
                  <div className="bg-gray-200 h-3 w-1/3 rounded" />
                  <div className="bg-gray-200 h-4 w-3/4 rounded" />
                  <div className="bg-gray-200 h-3 w-full rounded" />
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Error State */}
        {!loading && error && (
          <div className="text-center py-16 border-2 border-dashed border-red-200 rounded-sm bg-red-50">
            <p className="text-4xl mb-3">⚠️</p>
            <p className="text-red-600 font-body font-semibold mb-1">Connection Error</p>
            <p className="text-red-500 text-sm font-body">{error}</p>
            <button
              onClick={fetchBlogs}
              className="mt-4 text-sm text-accent font-body font-semibold hover:underline"
            >
              Try Again
            </button>
          </div>
        )}

        {/* Empty State */}
        {!loading && !error && blogs.length === 0 && (
          <div className="text-center py-16 border-2 border-dashed border-gray-200 rounded-sm">
            <p className="text-5xl mb-4">✍️</p>
            <p className="font-display text-2xl text-ink mb-2">No posts yet</p>
            <p className="text-muted font-body mb-6">Be the first to share your ideas with the community.</p>
            <button
              onClick={() => setShowModal(true)}
              className="bg-accent text-paper font-body font-semibold px-6 py-2.5 rounded-sm hover:bg-red-700 transition-colors"
            >
              Write the First Post
            </button>
          </div>
        )}

        {/* Blog Cards Grid */}
        {!loading && !error && blogs.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {blogs.map((blog) => (
              <BlogCard key={blog._id} blog={blog} />
            ))}
          </div>
        )}
      </section>

      {/* Create Modal from Hero Button */}
      {showModal && (
        <CreateBlogModal
          onClose={() => setShowModal(false)}
          onCreated={() => {
            setShowModal(false)
            fetchBlogs()
          }}
        />
      )}
    </>
  )
}