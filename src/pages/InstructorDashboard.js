import React from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

const InstructorDashboard = () => {
  const { logout } = useAuth(); // ✅ Use logout from context
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem('token');     // ✅ Clear token
    localStorage.removeItem('user');      // ✅ Clear user info
    logout();                              // ✅ Reset context
    navigate('/login');                   // ✅ Redirect to login
  };
  return (
    <div style={{ textAlign: 'center', marginTop: '50px' }}>
      <h2>Welcome, Instructor!</h2>
      <p>You can manage quizzes and track learner progress here.</p>

      <div style={{ marginTop: '30px' }}>
        <button disabled style={{ marginRight: '10px' }}>
          Create Quiz (Coming Soon)
        </button>
        <button disabled>
          View Learner Progress (Coming Soon)
        </button>
      </div>

      <br /><br />
      <button onClick={handleLogout}>Logout</button>
      <button onClick={() => navigate('/instructor/preview')} style={{ marginRight: '10px' }}>
  Preview Custom Quiz
</button>

    </div>
  );
};
export default InstructorDashboard;


