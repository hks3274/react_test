import { useState, useEffect } from "react";
import { formatTime } from '../../Utils/time'

export default function FocusTimer({onFinish}) {
    const [seconds, setSeconds] = useState(0)
    const [running, setRunning] = useState(false)
    const [startAt, setStartAt] = useState(null)

    useEffect(() => {
        if (!running) return

        const timer = setInterval(() => {
            setSeconds(prev => prev + 1)
        }, 1000)

        return () => clearInterval(timer)
    }, [running])

    const start = () => {
        setSeconds(0)
        setStartAt(new Date())
        setRunning(true)
    }

    const stop = () =>  {
        const endAt = new Date()
        setRunning(false)

        onFinish({
            startAt,
            endAt,
            duration : seconds
        }) 
        
        setSeconds(0)
    }

    return (
        <div style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '20px'
        }}>
            <h1 style={{
                fontSize: '3rem',
                fontWeight: '700',
                color: '#667eea',
                fontFamily: 'monospace',
                letterSpacing: '4px'
            }}>{formatTime(seconds)}</h1>

            { !running ? (
                <button onClick={start} style={{
                    padding: '16px 48px',
                    fontSize: '1.25rem',
                    fontWeight: '600',
                    border: 'none',
                    borderRadius: '12px',
                    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                    color: 'white',
                    cursor: 'pointer',
                    transition: 'transform 0.2s',
                    boxShadow: '0 4px 12px rgba(102, 126, 234, 0.4)'
                }}>시작 🚀</button>
            ) : (
                <button onClick={stop} style={{
                    padding: '16px 48px',
                    fontSize: '1.25rem',
                    fontWeight: '600',
                    border: 'none',
                    borderRadius: '12px',
                    background: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
                    color: 'white',
                    cursor: 'pointer',
                    transition: 'transform 0.2s',
                    boxShadow: '0 4px 12px rgba(245, 87, 108, 0.4)'
                }}>종료 ⏹️</button>
            )}
        </div>
    )

}