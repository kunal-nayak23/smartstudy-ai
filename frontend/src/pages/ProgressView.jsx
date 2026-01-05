import React, { useEffect, useState } from 'react';
import { useAuth } from '../services/auth';
import { getProgress } from '../services/api';

export default function ProgressView(){
  const { token } = useAuth();
  const [items, setItems] = useState([]);

  useEffect(()=>{
    if(!token) return;
    (async ()=>{
      const res = await getProgress(token);
      setItems(res.progress || []);
    })();
  }, [token]);

  const total = items.length;
  const quizzes = items.filter(i => i.type === 'quiz');
  const avgScore = quizzes.length ? Math.round(quizzes.reduce((s, q) => s + (q.score || 0), 0) / quizzes.length) : null;

  return (
    <div>
      <div className="mb-3 text-sm text-gray-600">Total items: {total} {avgScore !== null && `• Avg quiz score: ${avgScore}%`}</div>
      <ul className="space-y-2">
        {items.map(it => (
          <li key={it.id} className="p-2 border rounded bg-white">{it.type} - <strong>{it.topic}</strong> {it.score ? `(${it.score}%)` : ''}</li>
        ))}
      </ul>
    </div>
  )
}
