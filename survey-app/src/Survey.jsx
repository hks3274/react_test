import { useState } from 'react'

const questions = [
  {
    id: 1,
    title: '리액트 난이도는 어떤가요?',
    options: ['쉬움', '보통', '어려움'],
  },
  {
    id: 2,
    title: '하루 평균 공부 시간은?',
    options: ['1시간 미만', '1~3시간', '3시간 이상'],
  },
]

function Survey() {
  const [answers, setAnswers] = useState({})

  const handleChange = (qid, option) => {
    setAnswers({
      ...answers,
      [qid]: option,
    })
  }

  return (
    <div>
      <h1>설문조사</h1>

      {questions.map((q) => (
        <div key={q.id}>
          <h3>{q.title}</h3>

          {q.options.map((opt) => (
            <label key={opt}>
              <input
                type="radio"
                name={`q-${q.id}`}
                value={opt}
                checked={answers[q.id] === opt}
                onChange={() => handleChange(q.id, opt)}
              />
              {opt}
            </label>
          ))}
        </div>
      ))}
    </div>
  )
}


export default Survey
