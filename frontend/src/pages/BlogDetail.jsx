import { useState, useEffect } from 'react'
import { useParams, Link, useNavigate } from 'react-router-dom'
import axios from 'axios'

const API_BASE = import.meta.env.VITE_API_URL || '/api'
const FALLBACK_IMAGE = 'https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?w=800&auto=format&fit=crop'

export default function BlogDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [blog, setBlog] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    axios.get(`${API_BASE}/blogs/${id}`)
      .then((res) => setBlog(res.data.data))
      .catch(() => setError('Post not found or server unavailable.'))
      .finally(() => setLoading(false))
  }, [id])

  const handleDelete = async () => {
    if (!window.confirm('Delete this post permanently?')) return
    try {
      await axios.delete(`${API_BASE}/blogs/${id}`)
      navigate('/')
    } catch {
      alert('Failed to delete post.')
    }
  }

  if (loading) {
    return (
      <div className="detail-wrapper">
        <div className="skeleton" style={{ height: 14, width: '15%', marginBottom: 32 }} />
        <div className="skeleton" style={{ height: 380, borderRadius: 8, marginBottom: 36 }} />
        <div className="skeleton" style={{ height: 18, width: '70%', marginBottom: 14 }} />
        <div className="skeleton" style={{ height: 14, width: '90%', marginBottom: 10 }} />
        <div className="skeleton" style={{ height: 14, width: '80%' }} />
      </div>
    )
  }

  if (error || !blog) {
    return (
      <div className="detail-wrapper" style={{ textAlign: 'center', paddingTop: 80 }}>
        <div className="state-emoji">🔍</div>
        <p className="state-title">Post Not Found</p>
        <p className="state-message">{error}</p>
        <Link to="/" className="btn-primary" style={{ display: 'inline-flex' }}>← Back to Home</Link>
      </div>
    )
  }

  const formattedDate = new Date(blog.createdAt).toLocaleDateString('en-US', {
    weekday: 'long', year: 'numeric', month: 'long', day: 'numeric',
  })

  return (
    <div className="detail-wrapper">
      <Link to="/" className="detail-back">← Back to all posts</Link>

      {blog.imageUrl && (
        <img
          className="detail-hero-image"
          src={blog.imageUrl}
          alt={blog.title}
          onError={(e) => { e.target.src = FALLBACK_IMAGE }}
        />
      )}

      <div className="detail-meta">
        <div className="detail-avatar">
          {(blog.author || 'A')[0].toUpperCase()}
        </div>
        <div>
          <div className="detail-author-name">{blog.author || 'Anonymous'}</div>
          <div className="detail-author-date">{formattedDate}</div>
        </div>
      </div>

      <h1 className="detail-title">{blog.title}</h1>

      <div className="detail-divider">
        <div className="detail-divider-line-short" />
        <div className="detail-divider-dot" />
        <div className="detail-divider-line-long" />
      </div>

      <div className="detail-content">{blog.content}</div>

      <div className="detail-footer">
        <Link to="/" className="detail-back">← All Posts</Link>
        <button className="btn-danger" onClick={handleDelete}>Delete Post</button>
      </div>
    </div>
  )
}