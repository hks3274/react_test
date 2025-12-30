import {formatTimer} from '../../Utils/time'

export default function FocusLogList({logs}) {
    if(logs.length === 0) return <P>아직 기록이 없습니다</P>

    return (
        <ul>
            {logs.map(log => (
                <li key={log.id}>
                    [{log.date}] {log.startTime} ~ {log.endTime} 
                    (formatTime(log.duration))
                </li>
            ))}
        </ul>
    )
}