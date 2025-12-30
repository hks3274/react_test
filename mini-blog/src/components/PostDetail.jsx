function PostDetail({post, onBack, onDelete, onEdit}) {
    return (
    <div className="post-detail">
        <div className="detail-actions">
            <button onClick={onBack}>뒤로</button>
            <button onClick={() => onEdit(post)}>수정</button>
            <button onClick={() => onDelete(post.id)}>삭제</button>
        </div>

        <h2>{post.title}</h2>
        <p className="content">{post.content}</p>
        <small>{post.createdAt}</small>
    </div>
    )
}

export default PostDetail