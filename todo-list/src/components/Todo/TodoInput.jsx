import { useState } from "react";

export default function TodoInput({onAdd}) {
    const [text, setText] = useState('')
    
    const submit = () => {
        if (!text.trim()) return
        onAdd(text)
        setText('')
    }

    return (
        <div style={{
            display: 'flex',
            gap: '10px',
            marginBottom: '20px'
        }}>
            <input 
                value = {text}
                onChange={e => setText(e.target.value)}
                onKeyPress={e => e.key === 'Enter' && submit()}
                placeholder="할 일을 입력해 주세요"
                style={{
                    flex: 1,
                    padding: '12px 16px',
                    fontSize: '1rem',
                    border: '2px solid #e2e8f0',
                    borderRadius: '8px',
                    outline: 'none',
                    transition: 'border-color 0.2s'
                }}
            />
            <button onClick={submit} style={{
                padding: '12px 24px',
                fontSize: '1rem',
                fontWeight: '600',
                border: 'none',
                borderRadius: '8px',
                background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                color: 'white',
                cursor: 'pointer',
                transition: 'transform 0.2s',
                whiteSpace: 'nowrap'
            }}> 추가 </button>
        </div>
    )
}