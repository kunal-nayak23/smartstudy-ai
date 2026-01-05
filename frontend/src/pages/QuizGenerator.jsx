import React, { useState } from 'react';
import { useAuth } from '../services/auth';
import { postAIQuiz, postProgress } from '../services/api';

export default function QuizGenerator(){
  const { token } = useAuth();
  const [topic, setTopic] = useState('Cell Structure');
  const [num, setNum] = useState(5);
  const [quizData, setQuizData] = useState(null);
  const [score, setScore] = useState(null);

  const handleGenerate = async () => {
    const res = await postAIQuiz(token, { topic, numQuestions: num });
    // Backend tries to parse JSON; support both parsed arrays and raw text
    if (Array.isArray(res.quiz)) {
      setQuizData(res.quiz);
      return;
    }

    if (typeof res.quiz === 'string') {
      try {
        setQuizData(JSON.parse(res.quiz));
        return;
      } catch (e) {
        // Not JSON: make a single-question fallback
        setQuizData([{ question: res.quiz, options: [], answerIndex: null }]);
      }
    }

    setQuizData([{ question: JSON.stringify(res.quiz), options: [], answerIndex: null }]);
  }

  const handleSubmit = async (answers) => {
    // Example scoring: compare answers to answerIndex
    let correct = 0;
    quizData.forEach((q,i)=>{ if(q.answerIndex===answers[i]) correct++; });
    const sc = Math.round((correct/quizData.length)*100);
    setScore(sc);
    await postProgress(token, { type: 'quiz', topic, score: sc });
  }

  return (
    <div>
      <div className="space-y-2">
        <input value={topic} onChange={e=>setTopic(e.target.value)} className="w-full p-2 border rounded" placeholder="Topic" />
        <input type="number" value={num} onChange={e=>setNum(Number(e.target.value))} className="w-full p-2 border rounded" />
        <button onClick={handleGenerate} className="bg-indigo-600 text-white py-2 px-4 rounded">Generate Quiz</button>
      </div>

      {Array.isArray(quizData) && (
        <QuizView quiz={quizData} onSubmit={handleSubmit} />
      )}

      {score !== null && <div className="mt-3">Score: <strong>{score}%</strong></div>}
    </div>
  )
}

function QuizView({ quiz = [], onSubmit }){
  const [answers, setAnswers] = useState(Array(quiz.length).fill(null));
  return (
    <div className="mt-4 space-y-4">
      {quiz.map((q, idx) => (
        <div key={idx} className="p-3 border rounded">
          <div className="font-semibold">{q.question}</div>
          <div className="mt-2 space-y-1">
            {(q.options || []).map((opt,i)=> (
              <label key={i} className="flex items-center space-x-2">
                <input type="radio" name={`q-${idx}`} onChange={()=>{ const a = [...answers]; a[idx]=i; setAnswers(a); }} />
                <span>{opt}</span>
              </label>
            ))}
          </div>
        </div>
      ))}

      <button onClick={()=>onSubmit(answers)} className="bg-green-600 text-white py-2 px-4 rounded">Submit Answers</button>
    </div>
  )
}
