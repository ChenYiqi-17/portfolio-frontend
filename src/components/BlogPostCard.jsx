import { Link } from 'react-router-dom'

const BlogPostCard = ({ post }) => {
  const formatDate = (dateString) => {
    const date = new Date(dateString)
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    })
  }

  return (
    <Link
      to={`/blog/${post._id}`}
      className="group block bg-paper-50 border border-ink-200/30 overflow-hidden hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
    >
      {/* Image */}
      {post.coverImage ? (
        <div className="h-44 overflow-hidden">
          <img
            src={post.coverImage}
            alt={post.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
        </div>
      ) : (
        <div className="h-44 bg-paper-200 flex items-center justify-center">
          <svg className="w-10 h-10 text-ink-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z" />
          </svg>
        </div>
      )}

      {/* Content */}
      <div className="p-5">
        {/* Meta */}
        <div className="flex items-center gap-2 text-xs text-ink-400 mb-3">
          <span>{post.author?.username || 'Anonymous'}</span>
          <span className="w-1 h-1 rounded-full bg-ink-300"></span>
          <span>{formatDate(post.createdAt)}</span>
        </div>

        {/* Title */}
        <h3 className="font-serif text-lg font-semibold text-ink-800 mb-2 group-hover:text-ink-900 transition-colors line-clamp-2">
          {post.title}
        </h3>

        {/* Excerpt */}
        <p className="text-ink-500 text-sm leading-relaxed mb-4 line-clamp-2">
          {post.excerpt || post.content?.substring(0, 100) + '...'}
        </p>

        {/* Tags */}
        {post.tags && post.tags.length > 0 && (
          <div className="flex flex-wrap gap-2">
            {post.tags.slice(0, 3).map((tag, index) => (
              <span
                key={index}
                className="px-2 py-1 border border-ink-200 text-ink-500 text-xs"
              >
                #{tag}
              </span>
            ))}
          </div>
        )}

        {/* Read More */}
        <div className="mt-4 pt-4 border-t border-ink-200/30 flex items-center justify-between">
          <span className="text-xs text-ink-400">Read more</span>
          <svg className="w-4 h-4 text-ink-400 transform group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 8l4 4m0 0l-4 4m4-4H3" />
          </svg>
        </div>
      </div>
    </Link>
  )
}

export default BlogPostCard
