'use client';
import SaveResults from './SaveResults'

import { useState, useEffect } from 'react';

export default function EscapeRoom() {
  const puzzles = [
    {
      question: "Door 1: What has keys but can’t open locks?",
      answers: ["keyboard", "key board", "keybord"],
      hints: [
        "💡 Hint 1: You might be using it right now.",
        "💡 Hint 2: It helps you type words.",
        "💡 Hint 3: It’s part of your computer!",
      ],
    },
    {
      question: "Door 2: What runs but never walks, has a bed but never sleeps?",
      answers: ["river", "a river", "rivr"],
      hints: [
        "💡 Hint 1: You can swim in it.",
        "💡 Hint 2: It flows endlessly.",
        "💡 Hint 3: Starts with 'R', ends with 'er'.",
      ],
    },
    {
      question: "Door 3: What gets wetter the more it dries?",
      answers: ["towel", "towl", "a towel"],
      hints: [
        "💡 Hint 1: You use it after a shower.",
        "💡 Hint 2: It’s soft and absorbent.",
        "💡 Hint 3: Starts with 'T' and rhymes with 'owl'.",
      ],
    },
  ];

  const [currentDoor, setCurrentDoor] = useState(0);
  const [answer, setAnswer] = useState('');
  const [message, setMessage] = useState('');
  const [hintIndex, setHintIndex] = useState(0);
  const [timer, setTimer] = useState(180); // 3 minutes
  const [running, setRunning] = useState(false);

  // Timer logic
  useEffect(() => {
    let interval: NodeJS.Timeout | null = null;
    if (running && timer > 0) {
      interval = setInterval(() => setTimer((t) => t - 1), 1000);
    } else if (timer === 0) {
      setRunning(false);
      setMessage('⏰ Time’s up! You are trapped!');
    }
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [running, timer]);

  // Check answer (with typo tolerance)
  const checkAnswer = () => {
    const correctAnswers = puzzles[currentDoor].answers;
    const userInput = answer.trim().toLowerCase();

    const isCorrect = correctAnswers.some(a => levenshteinDistance(userInput, a) <= 2);

    if (isCorrect) {
      if (currentDoor < puzzles.length - 1) {
        setMessage(`🔓 Door ${currentDoor + 1} unlocked! Proceed to Door ${currentDoor + 2}.`);
        setCurrentDoor(currentDoor + 1);
        setAnswer('');
        setHintIndex(0);
      } else {
        setMessage('🎉 Congratulations! You’ve escaped all the rooms!');
        setRunning(false);
      }
    } else {
      setMessage('❌ Wrong answer. Try again!');
    }
  };

  // Typo tolerance function (Levenshtein distance)
  function levenshteinDistance(a: string, b: string): number {
    const dp: number[][] = Array.from({ length: a.length + 1 }, () => []);
    for (let i = 0; i <= a.length; i++) dp[i][0] = i;
    for (let j = 0; j <= b.length; j++) dp[0][j] = j;

    for (let i = 1; i <= a.length; i++) {
      for (let j = 1; j <= b.length; j++) {
        const cost = a[i - 1] === b[j - 1] ? 0 : 1;
        dp[i][j] = Math.min(
          dp[i - 1][j] + 1,
          dp[i][j - 1] + 1,
          dp[i - 1][j - 1] + cost
        );
      }
    }
    return dp[a.length][b.length];
  }

  const showHint = () => {
    const hints = puzzles[currentDoor].hints;
    if (hintIndex < hints.length - 1) {
      setHintIndex(hintIndex + 1);
    } else {
      setMessage('😅 No more hints available!');
    }
  };

  const resetGame = () => {
    setCurrentDoor(0);
    setAnswer('');
    setMessage('');
    setHintIndex(0);
    setTimer(180);
    setRunning(false);
  };

  const startGame = () => {
    setRunning(true);
    setMessage('');
  };

  const currentPuzzle = puzzles[currentDoor];

  return (
    <main className="container" style={{ maxWidth: 600, textAlign: 'center' }}>
      <h1>🧩 Escape Room Challenge</h1>
      <h2>{currentPuzzle.question}</h2>

      <input
        className="input"
        type="text"
        value={answer}
        onChange={(e) => setAnswer(e.target.value)}
        placeholder="Enter your answer"
        disabled={!running}
        style={{ marginTop: 10 }}
      />

      <div style={{ marginTop: 16 }}>
        <button className="btn primary" onClick={startGame} disabled={running}>
          Start
        </button>
        <button className="btn" onClick={checkAnswer} disabled={!running} style={{ marginLeft: 8 }}>
          Submit
        </button>
        <button className="btn" onClick={showHint} disabled={!running} style={{ marginLeft: 8 }}>
          Hint
        </button>
        <button className="btn" onClick={resetGame} style={{ marginLeft: 8 }}>
          Reset
        </button>
      </div>

      <h3 style={{ marginTop: 20 }}>Time Left: {Math.floor(timer / 60)}:{(timer % 60).toString().padStart(2, '0')}</h3>

      <div style={{ marginTop: 12 }}>
        {currentPuzzle.hints.slice(0, hintIndex + 1).map((h, i) => (
          <p key={i} style={{ color: 'var(--accent)', margin: 4 }}>{h}</p>
        ))}
      </div>

      {message && (
        <p
          style={{
            color: message.includes('unlocked') || message.includes('Congratulations') ? 'green' : 'red',
            marginTop: 12,
            fontWeight: 'bold',
          }}
        >
          {message}
        </p>
      )}
    </main>
  );
}
