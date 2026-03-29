import { useState, useEffect, useCallback } from 'react'
import axios from 'axios'
import BlogCard from '../components/BlogCard'
import CreateBlogModal from '../components/CreateBlogModal'

const API_BASE = import.meta.env.VITE_API_URL || '/api'

function SkeletonCard() {
  return (
    <div className="skeleton-card">
      <div className="skeleton skeleton-img" />
      <div className="skeleton-body">
        <div className="skeleton skeleton-line skeleton-sm" />
        <div className="skeleton skeleton-line skeleton-md" style={{ marginTop: 14 }} />
        <div className="skeleton skeleton-line skeleton-full" style={{ marginTop: 10 }} />
        <div className="skeleton skeleton-line skeleton-lg" style={{ marginTop: 8 }} />
      </div>
    </div>
  )
}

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
    } catch {
      setError('Could not connect to the server. Ensure the backend is running.')
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => { fetchBlogs() }, [fetchBlogs])

  return (
    <>
      <section className="hero">
        <span className="hero-eyebrow">University Blog Platform</span>
        <h1 className="hero-title">
          Ideas Worth <em>Reading</em>
        </h1>
        <p className="hero-subtitle">
          A community space for students to share knowledge, research, and stories.
        </p>
        <button className="btn-primary" onClick={() => setShowModal(true)}>
          Start Writing →
        </button>
      </section>

      <div className="container">
        <div className="section-header">
          <h2 className="section-title">
            Latest Posts
            {!loading && (
              <span className="section-count">
                ({blogs.length} {blogs.length === 1 ? 'post' : 'posts'})
              </span>
            )}
          </h2>
          <button className="refresh-btn" onClick={fetchBlogs}>↻ Refresh</button>
        </div>

        {loading && (
          <div className="blog-grid">
            {[1, 2, 3].map((i) => <SkeletonCard key={i} />)}
          </div>
        )}

        {!loading && error && (
          <div className="state-box error">
            <div className="state-emoji">⚠️</div>
            <p className="state-title">Connection Error</p>
            <p className="state-message">{error}</p>
            <button className="btn-primary" onClick={fetchBlogs}>Try Again</button>
          </div>
        )}

        {!loading && !error && blogs.length === 0 && (
          <div className="state-box">
            <div className="state-emoji">✍️</div>
            <p className="state-title">No posts yet</p>
            <p className="state-message">Be the first to share your ideas with the community.</p>
            <button className="btn-primary" onClick={() => setShowModal(true)}>
              Write the First Post
            </button>
          </div>
        )}

        {!loading && !error && blogs.length > 0 && (
          <div className="blog-grid">
            {blogs.map((blog) => <BlogCard key={blog._id} blog={blog} />)}
          </div>
        )}
      </div>

      {showModal && (
        <CreateBlogModal
          onClose={() => setShowModal(false)}
          onCreated={() => { setShowModal(false); fetchBlogs() }}
        />
      )}
    </>
  )
}