import TodoItem from './TodoItem'

export default function TodoList ({todos, onToggle, onDelete}) {
    return (
        <ul style={{
            listStyle: 'none',
            padding: 0,
            margin: 0
        }}>
            {todos.map(todo => (
                <TodoItem
                    key = {todo.id}
                    todo = {todo}
                    onToggle = {onToggle}
                    onDelete = {onDelete}
                />
            ))}
        </ul>
    )
}