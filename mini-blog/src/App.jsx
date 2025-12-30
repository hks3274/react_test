import { useEffect, useState } from 'react'
import PostForm from './components/PostForm'
import PostDetail from './components/PostDetail'
import PostList from './components/PostList.'
import './App.css'

function App() {
  const [posts, setPosts] = useState([])
  const [selectedId, setSelectedId] = useState(null)
  const [editingPost, setEditingPost] = useState(null)

  const addPost = (title, content) => {
    const newPost = {
      id : Date.now(),
      title,
      content,
      createdAt : new Date().toLocaleString(),
    }

    setPosts([newPost, ...posts])
  }

  const selectedPost = posts.find((p) =>  p.id === selectedId)

  const deletePost = (id) => {
    setPosts(posts.filter((p) =>  p.id !== id))
    setSelectedId(null)
  }

  const updatePost = (id, title, content) => {
    setPosts(
      posts.map((p) => p.id === id ? {...p, title, content} : p)
    )
    setEditingPost(null)
    setSelectedId(null)
  }


  useEffect(() => {
    const saved = localStorage.getItem('posts')
    if (saved) setPosts(JSON.parse(saved))
  }, [])
  
  useEffect(() => {
    localStorage.setItem('posts', JSON.stringify(posts))
  }, [posts])



  return (
      <div className="container">
        <h1>미니 블로그</h1>

       {selectedPost ? (
        <PostDetail
          post={selectedPost}
          onBack={() => setSelectedId(null)}
          onDelete={deletePost}
          onEdit={(post) => {
            setEditingPost(post)
            setSelectedId(null)
          }}
        />
       ) : editingPost ? (
        <PostForm onAdd={addPost} onUpdate={updatePost} editingPost={editingPost} />
       ) : (
        <>
          <PostForm onAdd={addPost} onUpdate={updatePost} editingPost={editingPost} />
          <PostList posts ={posts} onSelect={setSelectedId} />
        </>
       )}
      </div>
  )
}

export default App
