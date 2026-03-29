import { useState } from 'react'
import { Link } from 'react-router-dom'
import CreateBlogModal from './CreateBlogModal'

export default function Navbar({ onBlogCreated }) {
  const [showModal, setShowModal] = useState(false)

  return (
    <>
      <nav className="navbar">
        <div className="navbar-inner">
          <Link to="/" className="navbar-logo">
            <div className="navbar-logo-mark">B</div>
            <div>
              <div className="navbar-title">
                The <span>Blog</span>
              </div>
              <div className="navbar-subtitle">University Platform</div>
            </div>
          </Link>

          <button
            className="btn-primary"
            onClick={() => setShowModal(true)}
          >
            + Write Post
          </button>
        </div>
        <div className="navbar-accent-line" />
      </nav>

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