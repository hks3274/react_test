import { useEffect, useState } from "react";

function PostForm({onAdd, onUpdate, editingPost}) {
    const [title, setTitle] = useState('')
    const [content, setContent] = useState('')

    useEffect(() => {
        if (editingPost) {
            setTitle(editingPost.title)
            setContent(editingPost.content)
        }
    }, [editingPost])

    const handleSubmit = () => {
        if ( !title || !content ) return

        if(editingPost) {
            onUpdate(editingPost.id, title, content)
        } else {
            onAdd(title, content)
        }

        setTitle('')
        setContent('')
    }

    return (
       <div className="post-form">
            <h2>{editingPost ? '글 수정' : '글 작성'}</h2>

            <input
                className="input"
                placeholder="제목"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
            />

            <textarea
                className="textarea"
                placeholder="내용"
                value={content}
                onChange={(e) => setContent(e.target.value)}
            />

            <button className="primary-btn" onClick={handleSubmit}>
                {editingPost ? '수정' : '작성'}
            </button>
        </div>
    )
}

export default PostForm