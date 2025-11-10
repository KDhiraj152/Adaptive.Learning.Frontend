import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const Register = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('learner');
  const navigate = useNavigate();

  const handleRegister = async () => {
  try {
    const cleanedEmail = email.trim().toLowerCase();
    const cleanedPassword = password.trim();

    const res = await fetch('http://localhost:5000/api/auth/register', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name,
        email: cleanedEmail,
        password: cleanedPassword,
        role
      }),
    });

      const data = await res.json();
    console.log('Register response:', data);

    if (res.ok) {
      alert('Registration successful!');
      navigate('/login');
    } else {
      alert(data.message || 'Registration failed');
    }
  } catch (err) {
    console.error('Registration error:', err);
    alert('Something went wrong. Please try again.');
  }
};

  return (
    <div style={{ textAlign: 'center', marginTop: '50px' }}>
      <h2>Register</h2>
      <input
        type="text"
        placeholder="Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        autoComplete="name"
      /><br /><br />
      <input
        type="email"
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        autoComplete="email"
      /><br /><br />
      <input
        type="password"
        placeholder="Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        autoComplete="new-password"
        /><br /><br />
      <select value={role} onChange={(e) => setRole(e.target.value)}>
        <option value="learner">Learner</option>
        <option value="instructor">Instructor</option>
      </select><br /><br />
      <button onClick={handleRegister}>Register</button>
    </div>
  );
};

export default Register;





