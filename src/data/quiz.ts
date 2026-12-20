export interface QuizQuestion {
  id: string;
  question: string;
  answers: string[];
  correct: number; // index of the right answer
  fact: string;
}

const POOL: QuizQuestion[] = [
  {
    id: "q1",
    question: "Which planet has the shortest day?",
    answers: ["Earth", "Jupiter", "Mars", "Mercury"],
    correct: 1,
    fact: "Jupiter spins once in about 10 hours.",
  },
  {
    id: "q2",
    question: "What is Saturn's largest moon?",
    answers: ["Titan", "Rhea", "Mimas", "Io"],
    correct: 0,
    fact: "Titan is bigger than Mercury and has a thick atmosphere.",
  },
  {
    id: "q3",
    question: "Which planet is the hottest?",
    answers: ["Mercury", "Venus", "Mars", "Jupiter"],
    correct: 1,
    fact: "Venus traps heat under thick clouds, about 465 °C at the surface.",
  },
  {
    id: "q4",
    question: "How long does sunlight take to reach Earth?",
    answers: [
      "About 8 seconds",
      "About 8 minutes",
      "About 8 hours",
      "About 8 days",
    ],
    correct: 1,
    fact: "Sunlight travels about 150 million km in roughly 8 minutes.",
  },
  {
    id: "q5",
    question: "Which planet spins on its side?",
    answers: ["Neptune", "Saturn", "Uranus", "Mars"],
    correct: 2,
    fact: "Uranus is tilted by about 98 degrees.",
  },
  {
    id: "q6",
    question: "What is the Great Red Spot?",
    answers: ["A volcano", "A storm", "A crater", "A moon"],
    correct: 1,
    fact: "It is a storm larger than Earth that has lasted for centuries.",
  },
  {
    id: "q7",
    question: "Which planet has the tallest volcano?",
    answers: ["Earth", "Venus", "Mars", "Mercury"],
    correct: 2,
    fact: "Olympus Mons on Mars is about 22 km high.",
  },
  {
    id: "q8",
    question: "How many planets are in our solar system?",
    answers: ["Seven", "Eight", "Nine", "Ten"],
    correct: 1,
    fact: "Pluto is classed as a dwarf planet.",
  },
  {
    id: "q9",
    question: "Which planet could float in water?",
    answers: ["Saturn", "Earth", "Mercury", "Neptune"],
    correct: 0,
    fact: "Saturn is less dense than water.",
  },
];

// Three questions per day, rotating through the pool.
export function dailyQuiz(date = new Date()): QuizQuestion[] {
  const day = Math.floor(date.getTime() / 86400000);
  const start = (day % 3) * 3;
  return POOL.slice(start, start + 3);
}
