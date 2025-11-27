import { useState, useEffect } from 'react'
import { useAuth } from '../context/AuthContext'
import { API_URL } from '../config'

const Admin = () => {
  const { token, user } = useAuth()
  const [activeTab, setActiveTab] = useState('projects')
  const [projects, setProjects] = useState([])
  const [posts, setPosts] = useState([])
  const [messages, setMessages] = useState([])
  const [loading, setLoading] = useState(true)

  // Form states
  const [showProjectForm, setShowProjectForm] = useState(false)
  const [showPostForm, setShowPostForm] = useState(false)
  const [editingProject, setEditingProject] = useState(null)
  const [editingPost, setEditingPost] = useState(null)

  const [projectForm, setProjectForm] = useState({
    title: '',
    description: '',
    imageUrl: '',
    repoUrl: '',
    liveUrl: '',
    technologies: ''
  })

  const [postForm, setPostForm] = useState({
    title: '',
    content: '',
    excerpt: '',
    coverImage: '',
    tags: ''
  })

  const fetchData = async () => {
    setLoading(true)
    try {
      const [projectsRes, postsRes, messagesRes] = await Promise.all([
        fetch(`${API_URL}/api/projects`),
        fetch(`${API_URL}/api/blog`),
        fetch(`${API_URL}/api/contact`, {
          headers: { 'Authorization': `Bearer ${token}` }
        })
      ])

      const projectsData = await projectsRes.json()
      const postsData = await postsRes.json()
      const messagesData = await messagesRes.json()

      if (projectsData.success) setProjects(projectsData.data)
      if (postsData.success) setPosts(postsData.data)
      if (messagesData.success) setMessages(messagesData.data)
    } catch (err) {
      console.error('Error fetching data:', err)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchData()
  }, [token])

  // Project CRUD
  const handleProjectSubmit = async (e) => {
    e.preventDefault()
    const url = editingProject
      ? `${API_URL}/api/projects/${editingProject._id}`
      : `${API_URL}/api/projects`
    const method = editingProject ? 'PUT' : 'POST'

    try {
      const response = await fetch(url, {
        method,
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({
          ...projectForm,
          technologies: projectForm.technologies.split(',').map(t => t.trim()).filter(Boolean)
        })
      })

      const data = await response.json()
      if (data.success) {
        fetchData()
        resetProjectForm()
      } else {
        alert(data.error)
      }
    } catch (err) {
      alert(err.message)
    }
  }

  const deleteProject = async (id) => {
    if (!confirm('Are you sure you want to delete this project?')) return

    try {
      const response = await fetch(`${API_URL}/api/projects/${id}`, {
        method: 'DELETE',
        headers: { 'Authorization': `Bearer ${token}` }
      })
      const data = await response.json()
      if (data.success) fetchData()
      else alert(data.error)
    } catch (err) {
      alert(err.message)
    }
  }

  const editProject = (project) => {
    setEditingProject(project)
    setProjectForm({
      title: project.title,
      description: project.description,
      imageUrl: project.imageUrl || '',
      repoUrl: project.repoUrl || '',
      liveUrl: project.liveUrl || '',
      technologies: project.technologies?.join(', ') || ''
    })
    setShowProjectForm(true)
  }

  const resetProjectForm = () => {
    setProjectForm({ title: '', description: '', imageUrl: '', repoUrl: '', liveUrl: '', technologies: '' })
    setEditingProject(null)
    setShowProjectForm(false)
  }

  // Blog Post CRUD
  const handlePostSubmit = async (e) => {
    e.preventDefault()
    const url = editingPost
      ? `${API_URL}/api/blog/${editingPost._id}`
      : `${API_URL}/api/blog`
    const method = editingPost ? 'PUT' : 'POST'

    try {
      const response = await fetch(url, {
        method,
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({
          ...postForm,
          tags: postForm.tags.split(',').map(t => t.trim()).filter(Boolean)
        })
      })

      const data = await response.json()
      if (data.success) {
        fetchData()
        resetPostForm()
      } else {
        alert(data.error)
      }
    } catch (err) {
      alert(err.message)
    }
  }

  const deletePost = async (id) => {
    if (!confirm('Are you sure you want to delete this post?')) return

    try {
      const response = await fetch(`${API_URL}/api/blog/${id}`, {
        method: 'DELETE',
        headers: { 'Authorization': `Bearer ${token}` }
      })
      const data = await response.json()
      if (data.success) fetchData()
      else alert(data.error)
    } catch (err) {
      alert(err.message)
    }
  }

  const editPost = (post) => {
    setEditingPost(post)
    setPostForm({
      title: post.title,
      content: post.content,
      excerpt: post.excerpt || '',
      coverImage: post.coverImage || '',
      tags: post.tags?.join(', ') || ''
    })
    setShowPostForm(true)
  }

  const resetPostForm = () => {
    setPostForm({ title: '', content: '', excerpt: '', coverImage: '', tags: '' })
    setEditingPost(null)
    setShowPostForm(false)
  }

  // Messages
  const deleteMessage = async (id) => {
    if (!confirm('Delete this message?')) return
    try {
      await fetch(`${API_URL}/api/contact/${id}`, {
        method: 'DELETE',
        headers: { 'Authorization': `Bearer ${token}` }
      })
      fetchData()
    } catch (err) {
      alert(err.message)
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="w-12 h-12 border-4 border-violet-500 border-t-transparent rounded-full animate-spin"></div>
      </div>
    )
  }

  return (
    <div className="py-8">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
            <p className="text-gray-500">Welcome back, {user?.username}</p>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white rounded-2xl p-6 border border-gray-100">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-violet-100 rounded-xl flex items-center justify-center">
                <svg className="w-6 h-6 text-violet-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                </svg>
              </div>
              <div>
                <p className="text-2xl font-bold text-gray-900">{projects.length}</p>
                <p className="text-gray-500">Projects</p>
              </div>
            </div>
          </div>
          <div className="bg-white rounded-2xl p-6 border border-gray-100">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center">
                <svg className="w-6 h-6 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z" />
                </svg>
              </div>
              <div>
                <p className="text-2xl font-bold text-gray-900">{posts.length}</p>
                <p className="text-gray-500">Blog Posts</p>
              </div>
            </div>
          </div>
          <div className="bg-white rounded-2xl p-6 border border-gray-100">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-pink-100 rounded-xl flex items-center justify-center">
                <svg className="w-6 h-6 text-pink-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              </div>
              <div>
                <p className="text-2xl font-bold text-gray-900">{messages.length}</p>
                <p className="text-gray-500">Messages</p>
              </div>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex gap-4 mb-8 border-b border-gray-200">
          {['projects', 'posts', 'messages'].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-4 py-3 font-semibold capitalize transition-colors ${
                activeTab === tab
                  ? 'text-violet-600 border-b-2 border-violet-600'
                  : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Projects Tab */}
        {activeTab === 'projects' && (
          <div>
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-bold text-gray-900">Manage Projects</h2>
              <button
                onClick={() => setShowProjectForm(true)}
                className="btn-primary"
              >
                Add Project
              </button>
            </div>

            {showProjectForm && (
              <div className="bg-white rounded-2xl p-6 border border-gray-100 mb-6">
                <h3 className="text-lg font-bold mb-4">
                  {editingProject ? 'Edit Project' : 'New Project'}
                </h3>
                <form onSubmit={handleProjectSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="label">Title</label>
                      <input
                        type="text"
                        value={projectForm.title}
                        onChange={(e) => setProjectForm({ ...projectForm, title: e.target.value })}
                        className="input"
                        required
                      />
                    </div>
                    <div>
                      <label className="label">Technologies (comma-separated)</label>
                      <input
                        type="text"
                        value={projectForm.technologies}
                        onChange={(e) => setProjectForm({ ...projectForm, technologies: e.target.value })}
                        className="input"
                        placeholder="React, Node.js, MongoDB"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="label">Description</label>
                    <textarea
                      value={projectForm.description}
                      onChange={(e) => setProjectForm({ ...projectForm, description: e.target.value })}
                      className="input"
                      rows={3}
                      required
                    />
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div>
                      <label className="label">Image URL</label>
                      <input
                        type="url"
                        value={projectForm.imageUrl}
                        onChange={(e) => setProjectForm({ ...projectForm, imageUrl: e.target.value })}
                        className="input"
                      />
                    </div>
                    <div>
                      <label className="label">Repository URL</label>
                      <input
                        type="url"
                        value={projectForm.repoUrl}
                        onChange={(e) => setProjectForm({ ...projectForm, repoUrl: e.target.value })}
                        className="input"
                      />
                    </div>
                    <div>
                      <label className="label">Live URL</label>
                      <input
                        type="url"
                        value={projectForm.liveUrl}
                        onChange={(e) => setProjectForm({ ...projectForm, liveUrl: e.target.value })}
                        className="input"
                      />
                    </div>
                  </div>
                  <div className="flex gap-3">
                    <button type="submit" className="btn-primary">
                      {editingProject ? 'Update' : 'Create'}
                    </button>
                    <button type="button" onClick={resetProjectForm} className="btn-secondary">
                      Cancel
                    </button>
                  </div>
                </form>
              </div>
            )}

            <div className="space-y-4">
              {projects.length === 0 ? (
                <p className="text-gray-500 text-center py-8">No projects yet</p>
              ) : (
                projects.map((project) => (
                  <div key={project._id} className="bg-white rounded-xl p-6 border border-gray-100 flex justify-between items-center">
                    <div>
                      <h3 className="font-bold text-gray-900">{project.title}</h3>
                      <p className="text-gray-500 text-sm line-clamp-1">{project.description}</p>
                    </div>
                    <div className="flex gap-2">
                      <button
                        onClick={() => editProject(project)}
                        className="px-4 py-2 text-violet-600 hover:bg-violet-50 rounded-lg transition-colors"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => deleteProject(project._id)}
                        className="px-4 py-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        )}

        {/* Posts Tab */}
        {activeTab === 'posts' && (
          <div>
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-bold text-gray-900">Manage Blog Posts</h2>
              <button
                onClick={() => setShowPostForm(true)}
                className="btn-primary"
              >
                Add Post
              </button>
            </div>

            {showPostForm && (
              <div className="bg-white rounded-2xl p-6 border border-gray-100 mb-6">
                <h3 className="text-lg font-bold mb-4">
                  {editingPost ? 'Edit Post' : 'New Post'}
                </h3>
                <form onSubmit={handlePostSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="label">Title</label>
                      <input
                        type="text"
                        value={postForm.title}
                        onChange={(e) => setPostForm({ ...postForm, title: e.target.value })}
                        className="input"
                        required
                      />
                    </div>
                    <div>
                      <label className="label">Tags (comma-separated)</label>
                      <input
                        type="text"
                        value={postForm.tags}
                        onChange={(e) => setPostForm({ ...postForm, tags: e.target.value })}
                        className="input"
                        placeholder="javascript, react, tutorial"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="label">Excerpt</label>
                    <input
                      type="text"
                      value={postForm.excerpt}
                      onChange={(e) => setPostForm({ ...postForm, excerpt: e.target.value })}
                      className="input"
                      placeholder="Brief summary of the post"
                    />
                  </div>
                  <div>
                    <label className="label">Content</label>
                    <textarea
                      value={postForm.content}
                      onChange={(e) => setPostForm({ ...postForm, content: e.target.value })}
                      className="input"
                      rows={8}
                      required
                    />
                  </div>
                  <div>
                    <label className="label">Cover Image URL</label>
                    <input
                      type="url"
                      value={postForm.coverImage}
                      onChange={(e) => setPostForm({ ...postForm, coverImage: e.target.value })}
                      className="input"
                    />
                  </div>
                  <div className="flex gap-3">
                    <button type="submit" className="btn-primary">
                      {editingPost ? 'Update' : 'Create'}
                    </button>
                    <button type="button" onClick={resetPostForm} className="btn-secondary">
                      Cancel
                    </button>
                  </div>
                </form>
              </div>
            )}

            <div className="space-y-4">
              {posts.length === 0 ? (
                <p className="text-gray-500 text-center py-8">No posts yet</p>
              ) : (
                posts.map((post) => (
                  <div key={post._id} className="bg-white rounded-xl p-6 border border-gray-100 flex justify-between items-center">
                    <div>
                      <h3 className="font-bold text-gray-900">{post.title}</h3>
                      <p className="text-gray-500 text-sm">
                        {new Date(post.createdAt).toLocaleDateString()}
                      </p>
                    </div>
                    <div className="flex gap-2">
                      <button
                        onClick={() => editPost(post)}
                        className="px-4 py-2 text-violet-600 hover:bg-violet-50 rounded-lg transition-colors"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => deletePost(post._id)}
                        className="px-4 py-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        )}

        {/* Messages Tab */}
        {activeTab === 'messages' && (
          <div>
            <h2 className="text-xl font-bold text-gray-900 mb-6">Contact Messages</h2>
            <div className="space-y-4">
              {messages.length === 0 ? (
                <p className="text-gray-500 text-center py-8">No messages yet</p>
              ) : (
                messages.map((msg) => (
                  <div key={msg._id} className="bg-white rounded-xl p-6 border border-gray-100">
                    <div className="flex justify-between items-start mb-4">
                      <div>
                        <h3 className="font-bold text-gray-900">{msg.name}</h3>
                        <p className="text-violet-600 text-sm">{msg.email}</p>
                      </div>
                      <div className="flex items-center gap-4">
                        <span className="text-gray-400 text-sm">
                          {new Date(msg.createdAt).toLocaleDateString()}
                        </span>
                        <button
                          onClick={() => deleteMessage(msg._id)}
                          className="text-red-500 hover:text-red-700"
                        >
                          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                          </svg>
                        </button>
                      </div>
                    </div>
                    <p className="text-gray-600">{msg.message}</p>
                  </div>
                ))
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default Admin
