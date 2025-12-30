export default function TodoItem ({todo, onToggle, onDelete}) {
    return (
        <li style={{
            display: 'flex',
            alignItems: 'center',
            padding: '16px',
            marginBottom: '8px',
            background: todo.completed ? '#f7fafc' : '#ffffff',
            border: '1px solid #e2e8f0',
            borderRadius: '8px',
            transition: 'all 0.2s'
        }}>
            <input 
                type="checkbox" 
                checked = {todo.completed} 
                onChange={() => onToggle(todo.id)}
                style={{
                    width: '18px',
                    height: '18px',
                    cursor: 'pointer',
                    accentColor: '#667eea'
                }}
            />
            <span style={{
                textDecoration : todo.completed ? 'line-through' : 'none', 
                marginLeft : '12px',
                flex: 1,
                fontSize: '1rem',
                color: todo.completed ? '#a0aec0' : '#2d3748'
            }}>
                {todo.text}
            </span>
            <button 
                onClick={() => onDelete(todo.id)}
                style={{
                    padding: '6px 16px',
                    fontSize: '0.875rem',
                    fontWeight: '500',
                    border: 'none',
                    borderRadius: '6px',
                    background: '#fed7d7',
                    color: '#c53030',
                    cursor: 'pointer',
                    transition: 'all 0.2s'
                }}
            >삭제</button>
        </li>
    )
}