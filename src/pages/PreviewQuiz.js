import React, { useEffect, useState } from 'react';

const PreviewQuiz = () => {
  const [questions, setQuestions] = useState([]);

  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem('customQuiz')) || [];
    setQuestions(stored);
  }, []);
  return (
    <div style={{ padding: '30px', textAlign: 'center' }}>
      <h2>Preview Custom Quiz</h2>
      {questions.length === 0 ? (
        <p>No custom questions found.</p>
      ) : (
        <div style={{ textAlign: 'left', maxWidth: '800px', margin: 'auto' }}>
          {questions.map((q, i) => (
            <div key={q.id} style={{ marginBottom: '20px' }}>
              <strong>Q{i + 1} ({q.type}):</strong> {q.question}
              {q.type === 'mcq' && (
                <ul>
                  {q.options.map((opt, j) => (
                    <li key={j}>{opt}</li>
                  ))}
                </ul>
              )}
              {q.type === 'fill' && <p><em>Answer:</em> {q.answer}</p>}
              {q.type === 'short' && <p><em>Answer:</em> {q.answer}</p>}
              {q.type === 'match' && (
                <ul>
                  {Object.entries(q.pairs).map(([left, right], j) => (
                    <li key={j}>{left} → {right}</li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default PreviewQuiz;



