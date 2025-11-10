import React, { useEffect, useState } from 'react';

const QuizHistory = () => {
  const [results, setResults] = useState([]);

  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem('quizResults')) || [];
    setResults(stored.filter(r => r.name));
  }, []);
  return (
    <div style={{ padding: '30px', textAlign: 'center' }}>
      <h2>Your Quiz History</h2>
      {results.length === 0 ? (
        <p>No quiz attempts found.</p>
      ) : (
        <table border="1" style={{ margin: 'auto', marginTop: '20px' }}>
          <thead>
            <tr>
              <th>Quiz Type</th>
              <th>Score</th>
              <th>Total</th>
              <th>Date</th>
            </tr>
          </thead>
          <tbody>
            {results.map((res, i) => (
              <tr key={i}>
                <td>{res.source === 'custom' ? 'Custom' : 'Default'}</td>
                <td>{res.score}</td>
                <td>{res.total}</td>
                <td>{res.date}</td>
              </tr>
            ))}
            </tbody>
        </table>
      )}
    </div>
  );
};

export default QuizHistory;

