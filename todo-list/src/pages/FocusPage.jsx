import { useState, useEffect } from "react";
import FocusTimer from "../components/Timer/FocusTimer";
import FocusLogList from "../components/Log/FocusLogList"

export default function FocusPage() {
    const [logs, setLogs] = useState([])

    useEffect(() => {
        const stored =localStorage.getItem('focusLogs')
        if( stored ) setLogs(JSON.parse(stored))
    }, [])

    useEffect(() => {
        localStorage.setItem('focusLogs', JSON.stringify(logs))
    }, [logs])


    const addLog = ({startAt, endAt, duration }) => {
        const date = startAt.toISOString().slice(0,10)

        setLogs(prev => [
            ...prev,
            {
                id : Date.now(),
                date,
                startTime : startAt.toLocaleTimeString(),
                endTime : endAt.toLocaleTimeString(),
                duration
            }
        ])
    }

    return (
        <div>
            <FocusTimer onFinish={addLog} />
            <FocusLogList log = {logs} />
        </div>
    )
}