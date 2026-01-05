import React, { useEffect, useState } from 'react';
import { useAuth } from '../services/auth';
import StudyPlanner from './StudyPlanner';
import QuizGenerator from './QuizGenerator';
import NotesGenerator from './NotesGenerator';
import ProgressView from './ProgressView';

export default function Dashboard(){
  const { user, logout } = useAuth();

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Welcome {user?.email}</h1>
        <button onClick={logout} className="text-sm text-red-500">Logout</button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white p-4 rounded shadow">
          <h2 className="font-semibold mb-2">Study Planner</h2>
          <StudyPlanner />
        </div>

        <div className="bg-white p-4 rounded shadow">
          <h2 className="font-semibold mb-2">AI Quiz Generator</h2>
          <QuizGenerator />
        </div>

        <div className="bg-white p-4 rounded shadow">
          <h2 className="font-semibold mb-2">Notes Generator</h2>
          <NotesGenerator />
        </div>

        <div className="bg-white p-4 rounded shadow">
          <h2 className="font-semibold mb-2">Progress</h2>
          <ProgressView />
        </div>
      </div>
    </div>
  )
}
