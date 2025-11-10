import React from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

const LearnerDashboard = () => {
  const { logout } = useAuth(); // ✅ use logout from context
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem('token');     // ✅ clear token
    localStorage.removeItem('user');      // ✅ clear user info
    logout();                              // ✅ reset context
    navigate('/login');                   // ✅ redirect to login
  };

  const startQuiz = () => {
    navigate('/quiz/start');
  };

  const viewResults = () => {
    navigate('/quiz/result');
  };
  return (
    <div style={{ textAlign: 'center', marginTop: '50px' }}>
      <h2>Welcome, Learner!</h2>
      <button onClick={startQuiz}>Start Quiz</button>
      <button onClick={viewResults} style={{ marginLeft: '10px' }}>
        View Results
      </button>
      <br /><br />
      <button onClick={handleLogout}>Logout</button>
      <button onClick={() => navigate('/quiz/custom')}>
  Take Custom Quiz</button>
      <button onClick={() => navigate('/learner/history')}>
  View Quiz History</button>



    </div>
  );
};

export default LearnerDashboard;

