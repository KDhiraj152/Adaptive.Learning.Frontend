import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import LearnerDashboard from './pages/LearnerDashboard';
import InstructorDashboard from './pages/InstructorDashboard';
import QuizStart from './pages/QuizStart';
import QuizResult from './pages/QuizResult';
import LoginPage from './pages/LoginPage';
import ProtectedRoute from './ProtectedRoute';
import PreviewQuiz from './pages/PreviewQuiz';
import CustomQuizStart from './pages/CustomQuizStart';
import QuizHistory from './pages/QuizHistory';
import ManageQuiz from './pages/ManageQuiz';
import Register from './pages/Register';
import './App.css';
// ✅ Optional: Unauthorized page
const Unauthorized = () => (
  <div style={{ textAlign: 'center', marginTop: '50px' }}>
    <h2>🚫 Access Denied</h2>
    <p>You do not have permission to view this page.</p>
  </div>
);

// ✅ Optional: Homepage
const Home = () => (
  <div style={{ textAlign: 'center', marginTop: '50px' }}>
    <h2>Welcome to Adaptive Learning Platform</h2>
    <p>Please login or register to continue.</p>
  </div>
);
// ✅ Optional: 404 Page
const NotFound = () => (
  <div style={{ textAlign: 'center', marginTop: '50px' }}>
    <h2>404 - Page Not Found</h2>
    <p>The page you are looking for does not exist.</p>
  </div>
);

function App() {
  return (
    <Router>
      <Routes>
        {/* ✅ Public Routes */}
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<Register />} />
        <Route path="/unauthorized" element={<Unauthorized />} />
        {/* ✅ Learner Routes */}
        <Route
          path="/learner"
          element={
            <ProtectedRoute allowedRoles={['learner']}>
              <LearnerDashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/quiz/start"
          element={
            <ProtectedRoute allowedRoles={['learner']}>
              <QuizStart />
            </ProtectedRoute>
          }
          />
        <Route
          path="/quiz/result"
          element={
            <ProtectedRoute allowedRoles={['learner']}>
              <QuizResult />
            </ProtectedRoute>
          }
        />
        <Route
          path="/quiz/custom"
          element={
            <ProtectedRoute allowedRoles={['learner']}>
              <CustomQuizStart />
            </ProtectedRoute>
          }
        />
        <Route
          path="/learner/history"
          element={
            <ProtectedRoute allowedRoles={['learner']}>
              <QuizHistory />
            </ProtectedRoute>
          }
          />

        {/* ✅ Instructor Routes */}
        <Route
          path="/instructor"
          element={
            <ProtectedRoute allowedRoles={['instructor']}>
              <InstructorDashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/instructor/preview"
          element={
            <ProtectedRoute allowedRoles={['instructor']}>
              <PreviewQuiz />
            </ProtectedRoute>
          }
        />
        <Route
          path="/instructor/manage"
          element={
            <ProtectedRoute allowedRoles={['instructor']}>
              <ManageQuiz />
            </ProtectedRoute>
          }
        />
        {/* ✅ Fallback Route */}
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Router>
  );
}

export default App;




