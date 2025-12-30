export default function Calendar ({ selecteDate, onChange}) {
    return (
        <input 
            type = "date"
            value={selecteDate}
            onChange={e => onChange(e.target.value)}
        />
    )
}