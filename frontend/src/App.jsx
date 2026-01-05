import { Routes, Route, Link } from "react-router-dom";

import Dashboard from "./pages/Dashboard";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import QuizGenerator from "./pages/QuizGenerator";

export default function App() {
  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-white shadow p-4">
        <div className="max-w-4xl mx-auto flex justify-between">
          <Link to="/" className="font-bold">
            SmartStudy AI
          </Link>
          <div className="space-x-4">
            <Link to="/login" className="text-sm text-gray-600">Login</Link>
            <Link to="/signup" className="text-sm text-gray-600">Sign up</Link>
          </div>
        </div>
      </nav>

      <main className="max-w-4xl mx-auto p-6">
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/quiz" element={<QuizGenerator />} />
        </Routes>
      </main>
    </div>
  );
}
