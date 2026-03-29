import { useState } from 'react'
import { Link } from 'react-router-dom'
import CreateBlogModal from './CreateBlogModal'

export default function Navbar({ onBlogCreated }) {
  const [showModal, setShowModal] = useState(false)

  return (
    <>
      <header className="bg-ink text-paper shadow-lg">
        <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3 group">
            <div className="w-9 h-9 bg-accent rounded-sm flex items-center justify-center">
              <span className="font-display text-paper font-bold text-lg">B</span>
            </div>
            <span className="font-display text-2xl tracking-tight">
              The <span className="italic text-accent">Blog</span>
            </span>
          </Link>

          {/* Nav links */}
          <nav className="hidden md:flex items-center gap-6 text-sm font-body text-paper/70">
            <Link to="/" className="hover:text-accent transition-colors">Home</Link>
            <span className="text-paper/30">|</span>
            <span className="text-paper/50">University Blog Platform</span>
          </nav>

          {/* CTA Button */}
          <button
            onClick={() => setShowModal(true)}
            className="bg-accent hover:bg-red-700 text-paper px-5 py-2 text-sm font-body font-semibold transition-all duration-200 rounded-sm shadow-md hover:shadow-lg hover:-translate-y-0.5"
          >
            + Write Post
          </button>
        </div>

        {/* Decorative rule */}
        <div className="h-0.5 bg-gradient-to-r from-accent via-paper/20 to-transparent" />
      </header>

      {showModal && (
        <CreateBlogModal
          onClose={() => setShowModal(false)}
          onCreated={() => {
            setShowModal(false)
            if (onBlogCreated) onBlogCreated()
          }}
        />
      )}
    </>
  )
}