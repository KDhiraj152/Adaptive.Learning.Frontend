import React, { useEffect, useState } from 'react';

const ManageQuiz = () => {
  const [questions, setQuestions] = useState([]);

  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem('customQuiz')) || [];
    setQuestions(stored);
  }, []);

  const handleDelete = (id) => {
    const updated = questions.filter(q => q.id !== id);
    setQuestions(updated);
    localStorage.setItem('customQuiz', JSON.stringify(updated));
  };
  return (
    <div style={{ padding: '30px', textAlign: 'center' }}>
      <h2>Manage Custom Questions</h2>
      {questions.length === 0 ? (
        <p>No questions found.</p>
      ) : (
        <ul style={{ textAlign: 'left', maxWidth: '800px', margin: 'auto' }}>
          {questions.map((q) => (
            <li key={q.id} style={{ marginBottom: '10px' }}>
              <strong>{q.type}:</strong> {q.question}
              <button onClick={() => handleDelete(q.id)} style={{ marginLeft: '10px' }}>
                Delete
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default ManageQuiz;

