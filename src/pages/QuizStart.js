import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const questions = [
  // ✅ Multiple Choice (20)
  { id: 1, type: 'mcq', question: 'What is the capital of India?', options: ['Mumbai', 'Delhi', 'Kolkata', 'Chennai'], answer: 'Delhi' },
  { id: 2, type: 'mcq', question: 'Which gas do plants absorb?', options: ['Oxygen', 'Nitrogen', 'Carbon Dioxide', 'Hydrogen'], answer: 'Carbon Dioxide' },
  { id: 3, type: 'mcq', question: 'What is H2O?', options: ['Oxygen', 'Hydrogen', 'Water', 'Salt'], answer: 'Water' },
  { id: 4, type: 'mcq', question: 'Which organ pumps blood?', options: ['Lungs', 'Brain', 'Heart', 'Liver'], answer: 'Heart' },
  { id: 5, type: 'mcq', question: 'Which planet is known as the Red Planet?', options: ['Earth', 'Mars', 'Jupiter', 'Venus'], answer: 'Mars' },
  { id: 6, type: 'mcq', question: 'What is the boiling point of water?', options: ['50°C', '100°C', '150°C', '200°C'], answer: '100°C' },
  { id: 7, type: 'mcq', question: 'Which vitamin is produced by sunlight?', options: ['A', 'B', 'C', 'D'], answer: 'D' },
  { id: 8, type: 'mcq', question: 'Which part of the plant conducts photosynthesis?', options: ['Root', 'Stem', 'Leaf', 'Flower'], answer: 'Leaf' },
  { id: 9, type: 'mcq', question: 'What is the largest organ in the human body?', options: ['Heart', 'Skin', 'Liver', 'Brain'], answer: 'Skin' },
  { id: 10, type: 'mcq', question: 'Which element is used in pencils?', options: ['Lead', 'Carbon', 'Graphite', 'Zinc'], answer: 'Graphite' },
  { id: 11, type: 'mcq', question: 'Which gas is essential for respiration?', options: ['Carbon Dioxide', 'Oxygen', 'Nitrogen', 'Hydrogen'], answer: 'Oxygen' },
  { id: 12, type: 'mcq', question: 'What is the SI unit of force?', options: ['Newton', 'Joule', 'Pascal', 'Watt'], answer: 'Newton' },
  { id: 13, type: 'mcq', question: 'Which organ helps in digestion?', options: ['Heart', 'Liver', 'Kidney', 'Pancreas'], answer: 'Liver' },
  { id: 14, type: 'mcq', question: 'Which planet has rings?', options: ['Mars', 'Earth', 'Saturn', 'Venus'], answer: 'Saturn' },
  { id: 15, type: 'mcq', question: 'Which metal is liquid at room temperature?', options: ['Iron', 'Mercury', 'Copper', 'Zinc'], answer: 'Mercury' },
  { id: 16, type: 'mcq', question: 'What is the chemical formula of salt?', options: ['NaCl', 'KCl', 'CaCl2', 'MgCl2'], answer: 'NaCl' },
  { id: 17, type: 'mcq', question: 'Which organ filters blood?', options: ['Liver', 'Kidney', 'Heart', 'Lungs'], answer: 'Kidney' },
  { id: 18, type: 'mcq', question: 'Which part of the brain controls balance?', options: ['Cerebrum', 'Cerebellum', 'Medulla', 'Pons'], answer: 'Cerebellum' },
  { id: 19, type: 'mcq', question: 'Which vitamin is good for eyes?', options: ['A', 'B', 'C', 'D'], answer: 'A' },
  { id: 20, type: 'mcq', question: 'Which gas is used in balloons?', options: ['Oxygen', 'Hydrogen', 'Helium', 'Nitrogen'], answer: 'Helium' },
  // ✅ Fill in the Blanks (15)
  { id: 21, type: 'fill', question: 'The chemical symbol for water is _______.', answer: 'H2O' },
  { id: 22, type: 'fill', question: 'The process by which plants make food is called _______.', answer: 'Photosynthesis' },
  { id: 23, type: 'fill', question: 'The largest planet in our solar system is _______.', answer: 'Jupiter' },
  { id: 24, type: 'fill', question: 'The human body has _______ bones.', answer: '206' },
  { id: 25, type: 'fill', question: 'The gas used in photosynthesis is _______.', answer: 'Carbon Dioxide' },
  { id: 26, type: 'fill', question: 'The organ that pumps blood is the _______.', answer: 'Heart' },
  { id: 27, type: 'fill', question: 'The SI unit of temperature is _______.', answer: 'Kelvin' },
  { id: 28, type: 'fill', question: 'The hardest substance in the human body is _______.', answer: 'Tooth enamel' },
  { id: 29, type: 'fill', question: 'The smallest bone in the human body is _______.', answer: 'Stapes' },
  { id: 30, type: 'fill', question: 'The gas used in fire extinguishers is _______.', answer: 'Carbon Dioxide' },
  { id: 31, type: 'fill', question: 'The blood cells that fight infection are _______.', answer: 'White blood cells' },
  { id: 32, type: 'fill', question: 'The organ that detoxifies chemicals is the _______.', answer: 'Liver' },
  { id: 33, type: 'fill', question: 'The process of water cycle starts with _______.', answer: 'Evaporation' },
  { id: 34, type: 'fill', question: 'The human brain is protected by the _______.', answer: 'Skull' },
  { id: 35, type: 'fill', question: 'The gas that causes global warming is _______.', answer: 'Carbon Dioxide' },
  // ✅ Fill in the Blanks (15)
  { id: 21, type: 'fill', question: 'The chemical symbol for water is _______.', answer: 'H2O' },
  { id: 22, type: 'fill', question: 'The process by which plants make food is called _______.', answer: 'Photosynthesis' },
  { id: 23, type: 'fill', question: 'The largest planet in our solar system is _______.', answer: 'Jupiter' },
  { id: 24, type: 'fill', question: 'The human body has _______ bones.', answer: '206' },
  { id: 25, type: 'fill', question: 'The gas used in photosynthesis is _______.', answer: 'Carbon Dioxide' },
  { id: 26, type: 'fill', question: 'The organ that pumps blood is the _______.', answer: 'Heart' },
  { id: 27, type: 'fill', question: 'The SI unit of temperature is _______.', answer: 'Kelvin' },
  { id: 28, type: 'fill', question: 'The hardest substance in the human body is _______.', answer: 'Tooth enamel' },
  { id: 29, type: 'fill', question: 'The smallest bone in the human body is _______.', answer: 'Stapes' },
  { id: 30, type: 'fill', question: 'The gas used in fire extinguishers is _______.', answer: 'Carbon Dioxide' },
  { id: 31, type: 'fill', question: 'The blood cells that fight infection are _______.', answer: 'White blood cells' },
  { id: 32, type: 'fill', question: 'The organ that detoxifies chemicals is the _______.', answer: 'Liver' },
  { id: 33, type: 'fill', question: 'The process of water cycle starts with _______.', answer: 'Evaporation' },
  { id: 34, type: 'fill', question: 'The human brain is protected by the _______.', answer: 'Skull' },
  { id: 35, type: 'fill', question: 'The gas that causes global warming is _______.', answer: 'Carbon Dioxide' },
  {
    id: 50,
    type: 'match',
    question: 'Match the following:',
    pairs: {
      'H2O': 'Water',
      'CO2': 'Carbon Dioxide',
      'O2': 'Oxygen'
    }
    },
  {
    id: 51,
    type: 'match',
    question: 'Match the following elements:',
    pairs: {
      'Na': 'Sodium',
      'K': 'Potassium',
      'Fe': 'Iron'
    }
  },
  {
    id: 52,
    type: 'match',
    question: 'Match the following organs to their functions:',
    pairs: {
      'Heart': 'Pumps blood',
      'Lungs': 'Exchange gases',
      'Kidney': 'Filters blood'
    }
  },
  {
    id: 53,
    type: 'match',
    question: 'Match the following planets to their nicknames:',
    pairs: {
      'Mars': 'Red Planet',
      'Earth': 'Blue Planet',
      'Jupiter': 'Gas Giant'
    }
  },
  {
    id: 54,
    type: 'match',
    question: 'Match the following vitamins to their benefits:',
    pairs: {
      'Vitamin A': 'Good for eyes',
      'Vitamin D': 'Bone health',
      'Vitamin C': 'Immunity'
    }
  },
  {
    id: 55,
    type: 'match',
    question: 'Match the following gases to their uses:',
    pairs: {
      'Helium': 'Balloons',
      'Oxygen': 'Breathing',
      'Nitrogen': 'Food packaging'
    }
  },
  {
    id: 56,
    type: 'match',
    question: 'Match the following scientists to their discoveries:',
    pairs: {
      'Newton': 'Gravity',
      'Einstein': 'Relativity',
      'Darwin': 'Evolution'
    }
  },
  {
    id: 57,
    type: 'match',
    question: 'Match the following animals to their habitats:',
    pairs: {
      'Camel': 'Desert',
      'Penguin': 'Polar',
      'Tiger': 'Forest'
    }
  },
  {
    id: 58,
    type: 'match',
    question: 'Match the following body systems to their roles:',
    pairs: {
      'Digestive': 'Breaks down food',
      'Respiratory': 'Breathing',
      'Circulatory': 'Transports blood'
    }
  },
  {
    id: 59,
    type: 'match',
    question: 'Match the following tools to their uses:',
    pairs: {
      'Thermometer': 'Measures temperature',
      'Barometer': 'Measures pressure',
      'Compass': 'Shows direction'
    }
  }
];
const QuizStart = () => {
  const [current, setCurrent] = useState(0);
  const [score, setScore] = useState(0);
  const [userInput, setUserInput] = useState('');
  const [matchAnswers, setMatchAnswers] = useState({});
  const navigate = useNavigate();

  const currentQ = questions[current];

  const nextQuestion = (extraScore = 0) => {
    setScore(score + extraScore);
    if (current + 1 < questions.length) {
      setCurrent(current + 1);
      setUserInput('');
      setMatchAnswers({});
    } else {
      navigate('/quiz/result', {
        state: { score: score + extraScore, total: questions.length }
      });
    }
  };
  const handleMCQ = (option) => {
    nextQuestion(option === currentQ.answer ? 1 : 0);
  };

  const handleFill = () => {
    const isCorrect = userInput.trim().toLowerCase() === currentQ.answer.toLowerCase();
    nextQuestion(isCorrect ? 1 : 0);
  };

  const handleShort = () => {
    nextQuestion(0); // Short answers are not auto-scored
  };

  const handleMatchSubmit = () => {
    const correctPairs = currentQ.pairs;
    let matchScore = 0;
    Object.entries(correctPairs).forEach(([left, right]) => {
      if (matchAnswers[left] === right) matchScore += 1;
    });
    nextQuestion(matchScore);
  };
  return (
    <div style={{ textAlign: 'center', marginTop: '50px' }}>
      <h2>Quiz Time!</h2>
      <p><strong>Question {current + 1} of {questions.length}</strong></p>
      <p>{currentQ.question}</p>

      {/* ✅ Multiple Choice */}
      {currentQ.type === 'mcq' &&
        currentQ.options.map((opt, i) => (
          <button key={i} onClick={() => handleMCQ(opt)} style={{ margin: '5px' }}>
            {opt}
          </button>
        ))}
        {/* ✅ Fill in the Blank */}
      {currentQ.type === 'fill' && (
        <>
          <input
            type="text"
            value={userInput}
            onChange={(e) => setUserInput(e.target.value)}
            placeholder="Your answer"
          />
          <br /><br />
          <button onClick={handleFill}>Submit</button>
        </>
      )}
      {/* ✅ Short Answer */}
      {currentQ.type === 'short' && (
        <>
          <textarea
            rows="4"
            cols="50"
            value={userInput}
            onChange={(e) => setUserInput(e.target.value)}
            placeholder="Type your answer here"
          />
          <br /><br />
          <button onClick={handleShort}>Submit</button>
        </>
      )}
      {/* ✅ Matching Column */}
      {currentQ.type === 'match' && (
        <>
          {Object.keys(currentQ.pairs).map((left, i) => (
            <div key={i} style={{ marginBottom: '10px' }}>
              <label>{left}</label>
              <select
                value={matchAnswers[left] || ''}
                onChange={(e) =>
                  setMatchAnswers({ ...matchAnswers, [left]: e.target.value })
                }
              >
                <option value="">Select</option>
                {Object.values(currentQ.pairs).map((opt, j) => (
                  <option key={j} value={opt}>{opt}</option>
                ))}
              </select>
            </div>
          ))}
          <button onClick={handleMatchSubmit}>Submit Matches</button>
        </>
      )}
    </div>
  );
};
export default QuizStart;



















