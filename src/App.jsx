import { BrowserRouter as Router, Route, Routes, Link } from 'react-router-dom';
import Signup from './components/Signup';
import Login from './components/Login';
import TodoList from './components/TodoList';

export default function App() {
  return (
    <Router>
      {/* Navigation Bar */}
      <nav className="bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 p-4 shadow-md">
        <div className="container mx-auto flex justify-between items-center">
          <h1 className="text-white text-2xl font-bold tracking-wide">
            My Todo App
          </h1>
          <div className="space-x-6">
            <Link
              to="/signup"
              className="text-white font-semibold hover:text-yellow-300 transition-colors duration-300"
            >
              Signup
            </Link>
            <Link
              to="/login"
              className="text-white font-semibold hover:text-yellow-300 transition-colors duration-300"
            >
              Login
            </Link>
            <Link
              to="/"
              className="text-white font-semibold hover:text-yellow-300 transition-colors duration-300"
            >
              Todo List
            </Link>
          </div>
        </div>
      </nav>

      {/* Page Content */}
      <main className="bg-gray-50 min-h-screen p-6">
        <Routes>
          <Route path="/signup" element={<Signup />} />
          <Route path="/login" element={<Login />} />
          <Route path="/" element={<TodoList />} />
        </Routes>
      </main>
    </Router>
  );
}
// trigger redeploy
