import React, { useState } from 'react';
import { useAuth } from '../services/auth';
import { postAINotes, postProgress } from '../services/api';

export default function NotesGenerator(){
  const { token } = useAuth();
  const [topic, setTopic] = useState('Thermodynamics');
  const [notes, setNotes] = useState(null);

  const handleGenerate = async () => {
    const res = await postAINotes(token, { topic });
    setNotes(res.notes || res);
    await postProgress(token, { type: 'topic', topic });
  }

  return (
    <div>
      <div className="space-y-2">
        <input value={topic} onChange={e=>setTopic(e.target.value)} className="w-full p-2 border rounded" placeholder="Topic" />
        <button onClick={handleGenerate} className="bg-yellow-600 text-white py-2 px-4 rounded">Generate Notes</button>
      </div>

      {notes && <pre className="mt-4 p-3 bg-gray-100 rounded whitespace-pre-wrap">{notes}</pre>}
    </div>
  )
}
