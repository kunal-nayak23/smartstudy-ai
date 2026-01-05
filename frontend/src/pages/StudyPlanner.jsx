import React, { useState } from 'react';
import { useAuth } from '../services/auth';
import { postAIPlan } from '../services/api';
import { samplePlan } from '../data/sampleData';

export default function StudyPlanner(){
  const { token } = useAuth();
  const [subject, setSubject] = useState('Mathematics');
  const [difficulty, setDifficulty] = useState('medium');
  const [hours, setHours] = useState(2);
  const [plan, setPlan] = useState(null);
  const [useSample, setUseSample] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleGenerate = async () => {
    setLoading(true);
    const res = await postAIPlan(token, { subject, difficulty, hoursPerDay: hours });
    setPlan(res.plan || JSON.stringify(res));
    setLoading(false);
  }

  return (
    <div>
      <div className="space-y-2">
        <div className="flex gap-2">
          <input value={subject} onChange={e=>setSubject(e.target.value)} className="flex-1 p-2 border rounded" placeholder="Subject" />
          <button onClick={() => { setPlan(samplePlan); }} className="bg-gray-200 px-3 rounded">Use sample</button>
        </div>
        <select value={difficulty} onChange={e=>setDifficulty(e.target.value)} className="w-full p-2 border rounded">
          <option value="easy">Easy</option>
          <option value="medium">Medium</option>
          <option value="hard">Hard</option>
        </select>
        <input type="number" value={hours} onChange={e=>setHours(Number(e.target.value))} className="w-full p-2 border rounded" />
        <button onClick={handleGenerate} className="bg-blue-600 text-white py-2 px-4 rounded">{loading? 'Generating...' : 'Generate Plan'}</button>
      </div>

      {plan && (
        <pre className="mt-4 p-3 bg-gray-100 rounded whitespace-pre-wrap">{plan}</pre>
      )}
    </div>
  )
}
