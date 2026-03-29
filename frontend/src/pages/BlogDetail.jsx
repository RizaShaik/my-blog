import { useState, useEffect } from 'react'
import { useParams, Link, useNavigate } from 'react-router-dom'
import axios from 'axios'

const API_BASE = import.meta.env.VITE_API_URL || '/api'

export default function BlogDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [blog, setBlog] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const fetchBlog = async () => {
      try {
        const res = await axios.get(`${API_BASE}/blogs/${id}`)
        setBlog(res.data.data)
      } catch (err) {
        setError('Blog post not found or the server is unavailable.')
      } finally {
        setLoading(false)
      }
    }
    fetchBlog()
  }, [id])

  const handleDelete = async () => {
    if (!window.confirm('Are you sure you want to delete this post?')) return
    try {
      await axios.delete(`${API_BASE}/blogs/${id}`)
      navigate('/')
    } catch (err) {
      alert('Failed to delete post.')
    }
  }

  if (loading) {
    return (
      <div className="max-w-3xl mx-auto animate-pulse">
        <div className="bg-gray-200 h-8 w-1/3 rounded mb-4" />
        <div className="bg-gray-200 h-64 rounded-sm mb-6" />
        <div className="space-y-3">
          <div className="bg-gray-200 h-4 w-full rounded" />
          <div className="bg-gray-200 h-4 w-5/6 rounded" />
          <div className="bg-gray-200 h-4 w-4/6 rounded" />
        </div>
      </div>
    )
  }

  if (error || !blog) {
    return (
      <div className="max-w-3xl mx-auto text-center py-20">
        <p className="text-5xl mb-4">🔍</p>
        <p className="font-display text-2xl text-ink mb-2">Post Not Found</p>
        <p className="text-muted font-body mb-6">{error}</p>
        <Link to="/" className="text-accent font-semibold hover:underline font-body">
          ← Back to Home
        </Link>
      </div>
    )
  }

  const formattedDate = new Date(blog.createdAt).toLocaleDateString('en-US', {
    weekday: 'long', year: 'numeric', month: 'long', day: 'numeric',
  })

  return (
    <article className="max-w-3xl mx-auto">
      {/* Back Link */}
      <Link to="/" className="inline-flex items-center gap-1 text-sm text-muted hover:text-accent font-body transition-colors mb-8">
        ← Back to all posts
      </Link>

      {/* Hero Image */}
      {blog.imageUrl && (
        <div className="rounded-sm overflow-hidden h-80 mb-8 shadow-md">
          <img
            src={blog.imageUrl}
            alt={blog.title}
            className="w-full h-full object-cover"
            onError={(e) => { e.target.style.display = 'none' }}
          />
        </div>
      )}

      {/* Meta */}
      <div className="flex items-center gap-3 mb-4">
        <div className="w-9 h-9 bg-accent text-paper rounded-full flex items-center justify-center font-display font-bold text-sm">
          {(blog.author || 'A')[0].toUpperCase()}
        </div>
        <div>
          <p className="font-body font-semibold text-ink text-sm">{blog.author || 'Anonymous'}</p>
          <p className="font-body text-xs text-muted">{formattedDate}</p>
        </div>
      </div>

      {/* Title */}
      <h1 className="font-display text-4xl md:text-5xl font-bold text-ink leading-tight mb-6">
        {blog.title}
      </h1>

      {/* Divider */}
      <div className="flex items-center gap-3 mb-8">
        <div className="w-12 h-0.5 bg-accent" />
        <div className="w-2 h-2 bg-accent rounded-full" />
        <div className="flex-1 h-px bg-gray-200" />
      </div>

      {/* Content */}
      <div className="prose prose-lg font-body text-ink/80 leading-relaxed max-w-none whitespace-pre-line">
        {blog.content}
      </div>

      {/* Delete Button */}
      <div className="mt-16 pt-8 border-t border-gray-200 flex justify-between items-center">
        <Link to="/" className="text-sm text-muted hover:text-ink font-body transition-colors">
          ← All Posts
        </Link>
        <button
          onClick={handleDelete}
          className="text-xs text-red-400 hover:text-red-600 font-body border border-red-200 hover:border-red-400 px-3 py-1.5 rounded-sm transition-colors"
        >
          Delete Post
        </button>
      </div>
    </article>
  )
}