function PostList ({ posts, onSelect }) {
    return (
        <div className="post-list">
            {posts.map((post) => (
                <div
                key={post.id}
                className="post-card"
                onClick={() => onSelect(post.id)}
                >
                <h3>{post.title}</h3>
                <small>{post.createdAt}</small>
                </div>
            ))}
        </div>
    )
}

export default PostList