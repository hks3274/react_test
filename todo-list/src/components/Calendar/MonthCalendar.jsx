export default function MonthCalendar({year, month, selectedDate, todosByDate, focusSessions, onSelectDate}) {
    const firstDay = new Date(year, month, 1)
    const lastDay = new Date(year, month + 1, 0)

    const startWeekDay = firstDay.getDay()
    const daysInMonth = lastDay.getDate()

    // Calculate focus time by date
    const focusByDate = {}
    focusSessions?.forEach(session => {
        const date = new Date(session.startAt)
        const dateStr = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`
        focusByDate[dateStr] = (focusByDate[dateStr] || 0) + session.duration
    })

    const cells = []

    for(let i = 0; i < startWeekDay; i++) {
        cells.push(null)
    }

    for(let day = 1; day <= daysInMonth; day++) {
        const dateStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`
        const hasTodo = todosByDate[dateStr]?.length > 0
        const focusTime = focusByDate[dateStr] || 0

        cells.push({day, dateStr, hasTodo, focusTime})
    }

    return (
        <div style={{width : '280px' }}>
            <div style={{display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)'}}>
                {['일','월','화','수','목','금','토'].map (d => (
                    <div key={d} style={{textAlign: 'center', fontWeight: 'bold'}}>{d}</div>
                ))}

                {cells.map((cell, idx) => (
                    <div key = {idx} onClick={() => cell && onSelectDate(cell.dateStr)}
                        style={{ 
                            height : '60px', 
                            border : '1px solid #e2e8f0',
                            textAlign : 'center', 
                            cursor : cell? 'pointer' : 'default',
                            background: cell?.dateStr === selectedDate ? '#dbeafe' : 'transparent',
                            display: 'flex',
                            flexDirection: 'column',
                            justifyContent: 'center',
                            alignItems: 'center',
                            padding: '4px',
                            transition: 'all 0.2s'
                        }}
                    >
                        {cell && (
                            <>
                                <div style={{fontSize: '14px', fontWeight: '600'}}>{cell.day}</div>
                                {cell.hasTodo && (
                                    <div style={{fontSize : '10px', color : '#f56565'}}>●</div>
                                )}
                                {cell.focusTime > 0 && (
                                    <div style={{
                                        fontSize: '9px', 
                                        color: '#667eea',
                                        fontWeight: '600',
                                        marginTop: '2px'
                                    }}>
                                        {Math.floor(cell.focusTime / 60)}m
                                    </div>
                                )}
                            </>
                        )}
                    </div>
                ))}
            </div>
        </div>
    )
}