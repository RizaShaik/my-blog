import { useState } from 'react'
import axios from 'axios'

const API_BASE = import.meta.env.VITE_API_URL || '/api'

export default function CreateBlogModal({ onClose, onCreated }) {
  const [form, setForm] = useState({ title: '', content: '', imageUrl: '', author: '' })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
    setError('')
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!form.title.trim() || !form.content.trim()) {
      setError('Title and Content are required.')
      return
    }
    setLoading(true)
    try {
      await axios.post(`${API_BASE}/blogs`, form)
      onCreated()
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to publish. Is the backend running?')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="modal-overlay" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="modal">
        <div className="modal-header">
          <h2 className="modal-title">Write a New Post</h2>
          <button className="modal-close" onClick={onClose} aria-label="Close">×</button>
        </div>

        <div className="modal-body">
          <form onSubmit={handleSubmit}>
            {error && <div className="form-error">{error}</div>}

            <div className="form-group">
              <label className="form-label">
                Title <span className="required">*</span>
              </label>
              <input
                type="text"
                name="title"
                value={form.title}
                onChange={handleChange}
                placeholder="Enter a compelling title..."
                className="form-input"
              />
            </div>

            <div className="form-group">
              <label className="form-label">Author Name</label>
              <input
                type="text"
                name="author"
                value={form.author}
                onChange={handleChange}
                placeholder="Your name (optional)"
                className="form-input"
              />
            </div>

            <div className="form-group">
              <label className="form-label">Cover Image URL</label>
              <input
                type="url"
                name="imageUrl"
                value={form.imageUrl}
                onChange={handleChange}
                placeholder="https://example.com/image.jpg"
                className="form-input"
              />
            </div>

            <div className="form-group">
              <label className="form-label">
                Content <span className="required">*</span>
              </label>
              <textarea
                name="content"
                value={form.content}
                onChange={handleChange}
                placeholder="Write your blog post here..."
                className="form-textarea"
              />
            </div>

            <div className="form-actions">
              <button type="button" className="btn-secondary" onClick={onClose}>
                Cancel
              </button>
              <button type="submit" className="btn-primary" disabled={loading}>
                {loading ? 'Publishing…' : 'Publish Post'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  )
}