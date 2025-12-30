import { useEffect, useState } from "react";
import MonthCalendar from '../components/Calendar/MonthCalendar'
import TodoInput from '../components/Todo/TodoInput'
import TodoList from '../components/Todo/TodoList'
import FocusTimer from '../components/Timer/FocusTimer'

export default function Dashboard() {
    const today = new Date()
    const [selectedDate, setSelectedDate] = useState(today.toISOString().slice(0, 10))
    const [todosByDate, setTodosByDate] = useState({})
    const [focusSessions, setFocusSessions] = useState([])
    const todos = todosByDate[selectedDate] || []
    const [currentMonth, setCurrentMonth] = useState(new Date())

    useEffect(() => {
        const stored = localStorage.getItem('todosByDate')
        if(stored) {
            setTodosByDate(JSON.parse(stored))
        }
        const storedSessions = localStorage.getItem('focusSessions')
        if(storedSessions) {
            setFocusSessions(JSON.parse(storedSessions))
        }
    }, [])

    useEffect(() => {
        localStorage.setItem('todosByDate', JSON.stringify(todosByDate))
    },[todosByDate])

    useEffect(() => {
        localStorage.setItem('focusSessions', JSON.stringify(focusSessions))
    },[focusSessions])

    const addTodo = (text) => {
        const newTodo = {
            id : Date.now(),
            text,
            completed : false
        }

        setTodosByDate(prev =>({
            ...prev,
            [selectedDate] : [...(prev[selectedDate] || []), newTodo]
        }))
    }

    const toggleTodo = (id) => {
        setTodosByDate(prev =>({
            ...prev,
            [selectedDate] : prev[selectedDate].map( todo =>
                todo.id === id ? {...todo, completed : !todo.completed } : todo
            )
        }))
    }

    const deleteTodo = (id) => {
        setTodosByDate(prev =>({
            ...prev,
            [selectedDate] : prev[selectedDate]. filter(todo => todo.id !== id )
        }))
    }

    const goPrevMonth = () => {
        setCurrentMonth(prev =>
            new Date(prev.getFullYear(), prev.getMonth() - 1)
        )
    }

    const goNextMonth = () => {
        setCurrentMonth(prev =>
            new Date(prev.getFullYear(), prev.getMonth() + 1)
        )
    }

    const handleFinishFocus = (session) => {
        setFocusSessions(prev => [...prev, session])
    }

    return(
         <div style={{
            maxWidth: '800px',
            margin: '0 auto',
            padding: '40px 20px',
            fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif'
         }}>
            <h1 style={{
                fontSize: '2.5rem',
                fontWeight: '700',
                background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                marginBottom: '30px',
                textAlign: 'center'
            }}>📝 TODO Calendar</h1>
            <div style={{ 
                display: 'flex', 
                alignItems: 'center', 
                justifyContent: 'center',
                gap: '20px',
                marginBottom: '20px'
            }}>
                <button onClick={goPrevMonth} style={{
                    padding: '8px 16px',
                    fontSize: '1rem',
                    border: 'none',
                    borderRadius: '8px',
                    background: '#667eea',
                    color: 'white',
                    cursor: 'pointer',
                    transition: 'all 0.2s',
                    fontWeight: '600'
                }}>◀</button>

                <h2 style={{
                    fontSize: '1.5rem',
                    fontWeight: '600',
                    color: '#2d3748',
                    minWidth: '200px',
                    textAlign: 'center'
                }}>
                    {currentMonth.getFullYear()}년 {currentMonth.getMonth() + 1}월
                </h2>

                <button onClick={goNextMonth} style={{
                    padding: '8px 16px',
                    fontSize: '1rem',
                    border: 'none',
                    borderRadius: '8px',
                    background: '#667eea',
                    color: 'white',
                    cursor: 'pointer',
                    transition: 'all 0.2s',
                    fontWeight: '600'
                }}>▶</button>
            </div>
            <div style={{
                display: 'flex',
                justifyContent: 'center',
                marginBottom: '30px'
            }}>
                <MonthCalendar
                    year={currentMonth.getFullYear()}
                    month={currentMonth.getMonth()}   // 0~11
                    selectedDate={selectedDate}
                    todosByDate={todosByDate}
                    focusSessions={focusSessions}
                    onSelectDate={setSelectedDate}
                />
            </div>
            <div style={{
                background: 'white',
                borderRadius: '16px',
                padding: '30px',
                boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
                marginBottom: '20px'
            }}>
                <h3 style={{
                    fontSize: '1.25rem',
                    fontWeight: '600',
                    color: '#2d3748',
                    marginBottom: '20px',
                    textAlign: 'center'
                }}>⏱️ 집중 타이머</h3>
                <FocusTimer onFinish={handleFinishFocus} />
            </div>
            <div style={{
                background: 'white',
                borderRadius: '16px',
                padding: '30px',
                boxShadow: '0 4px 6px rgba(0,0,0,0.1)'
            }}>
                <h3 style={{
                    fontSize: '1.25rem',
                    fontWeight: '600',
                    color: '#2d3748',
                    marginBottom: '20px'
                }}>{selectedDate} 할 일</h3>
                <TodoInput onAdd = {addTodo} />
                <TodoList todos = {todos} onToggle = {toggleTodo} onDelete={deleteTodo} />
            </div>
         </div>
    );
}