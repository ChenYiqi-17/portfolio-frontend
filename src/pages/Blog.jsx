import { useState, useEffect } from 'react'
import BlogPostCard from '../components/BlogPostCard'
import { API_URL } from '../config'

const Blog = () => {
  const [posts, setPosts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        const response = await fetch(`${API_URL}/api/blog`)
        const data = await response.json()

        if (data.success) {
          setPosts(data.data)
        } else {
          throw new Error(data.error)
        }
      } catch (err) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }

    fetchPosts()
  }, [])

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-paper-100">
        <div className="text-center">
          <div className="w-8 h-8 border-2 border-ink-300 border-t-ink-600 rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-ink-400 text-sm">Loading...</p>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-paper-100">
        <div className="text-center max-w-md px-6">
          <div className="w-12 h-12 mx-auto mb-4 text-vermilion-500">
            <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
            </svg>
          </div>
          <h3 className="font-serif text-xl font-semibold text-ink-800 mb-2">Failed to load</h3>
          <p className="text-ink-500 text-sm">{error}</p>
        </div>
      </div>
    )
  }

  return (
    <div className="page-enter bg-paper-100 min-h-screen">
      {/* Page Header */}
      <section className="py-16 border-b border-ink-200/30">
        <div className="max-w-6xl mx-auto px-6">
          <div className="max-w-2xl">
            <span className="text-xs text-ink-400 tracking-[0.3em] uppercase">Journal</span>
            <h1 className="font-serif text-4xl md:text-5xl font-bold text-ink-900 mt-4">
              Blog
            </h1>
            <div className="decorative-line mt-6"></div>
            <p className="text-ink-500 text-lg mt-6 leading-relaxed">
              Thoughts on development, design, and the journey of building things.
            </p>
          </div>
        </div>
      </section>

      {/* Posts Grid */}
      <section className="py-12">
        <div className="max-w-6xl mx-auto px-6">
          {posts.length === 0 ? (
            <div className="text-center py-20">
              <div className="w-16 h-16 mx-auto mb-6 border border-ink-200 flex items-center justify-center">
                <svg className="w-8 h-8 text-ink-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z" />
                </svg>
              </div>
              <h3 className="font-serif text-xl font-semibold text-ink-800 mb-2">No posts yet</h3>
              <p className="text-ink-400">New content coming soon.</p>
            </div>
          ) : (
            <>
              <div className="flex items-center justify-between mb-10">
                <p className="text-ink-500 text-sm">{posts.length} posts</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {posts.map((post) => (
                  <BlogPostCard key={post._id} post={post} />
                ))}
              </div>
            </>
          )}
        </div>
      </section>
    </div>
  )
}

export default Blog
