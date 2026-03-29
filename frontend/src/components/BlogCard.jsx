import { Link } from 'react-router-dom'

export default function BlogCard({ blog }) {
  const formattedDate = new Date(blog.createdAt).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })

  const excerpt = blog.content.length > 160
    ? blog.content.substring(0, 160) + '…'
    : blog.content

  return (
    <article className="bg-white border border-paper/60 rounded-sm shadow-sm hover:shadow-md transition-all duration-300 group overflow-hidden flex flex-col">
      {/* Image */}
      <div className="h-48 overflow-hidden bg-gray-100">
        <img
          src={blog.imageUrl || 'https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?w=800'}
          alt={blog.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          onError={(e) => {
            e.target.src = 'https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?w=800'
          }}
        />
      </div>

      {/* Content */}
      <div className="p-5 flex flex-col flex-1">
        {/* Meta */}
        <div className="flex items-center gap-2 text-xs text-muted font-body mb-3">
          <span className="bg-accent/10 text-accent px-2 py-0.5 rounded-sm font-semibold uppercase tracking-wide text-[10px]">
            {blog.author || 'Anonymous'}
          </span>
          <span>·</span>
          <time>{formattedDate}</time>
        </div>

        {/* Title */}
        <h2 className="font-display text-xl font-bold text-ink leading-snug mb-3 group-hover:text-accent transition-colors line-clamp-2">
          {blog.title}
        </h2>

        {/* Excerpt */}
        <p className="text-muted text-sm font-body leading-relaxed flex-1 mb-4">
          {excerpt}
        </p>

        {/* Read more */}
        <Link
          to={`/blog/${blog._id}`}
          className="mt-auto text-accent font-semibold text-sm font-body flex items-center gap-1 hover:gap-2 transition-all"
        >
          Read More <span aria-hidden>→</span>
        </Link>
      </div>
    </article>
  )
}