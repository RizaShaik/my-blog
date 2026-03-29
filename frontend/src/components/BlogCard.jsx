import { Link } from 'react-router-dom'

const FALLBACK_IMAGE = 'https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?w=800&auto=format&fit=crop'

export default function BlogCard({ blog }) {
  const formattedDate = new Date(blog.createdAt).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  })

  const excerpt = blog.content.length > 150
    ? blog.content.substring(0, 150) + '…'
    : blog.content

  return (
    <Link to={`/blog/${blog._id}`} className="blog-card">
      <div className="blog-card-image">
        <img
          src={blog.imageUrl || FALLBACK_IMAGE}
          alt={blog.title}
          onError={(e) => { e.target.src = FALLBACK_IMAGE }}
        />
      </div>
      <div className="blog-card-body">
        <div className="blog-card-meta">
          <span className="blog-card-author-badge">
            {blog.author || 'Anonymous'}
          </span>
          <span className="blog-card-dot">·</span>
          <time className="blog-card-date">{formattedDate}</time>
        </div>
        <h2 className="blog-card-title">{blog.title}</h2>
        <p className="blog-card-excerpt">{excerpt}</p>
        <span className="blog-card-link">Read More →</span>
      </div>
    </Link>
  )
}