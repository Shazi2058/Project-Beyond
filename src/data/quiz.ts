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

export const QUIZ_TIME_ZONE = "Europe/Stockholm";

const stockholmParts = (date: Date) => {
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: QUIZ_TIME_ZONE,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hourCycle: "h23",
  }).formatToParts(date);
  const get = (type: string) =>
    Number(parts.find((p) => p.type === type)?.value ?? 0);
  return {
    year: get("year"),
    month: get("month"),
    day: get("day"),
    hour: get("hour"),
    minute: get("minute"),
    second: get("second"),
  };
};

// The calendar day in Stockholm, like "2026-12-21". It changes at 00:00 Stockholm time.
export function stockholmDay(date = new Date()): string {
  const p = stockholmParts(date);
  const two = (n: number) => String(n).padStart(2, "0");
  return `${p.year}-${two(p.month)}-${two(p.day)}`;
}

// Milliseconds until the next 00:00 in Stockholm.
export function msUntilStockholmMidnight(date = new Date()): number {
  const p = stockholmParts(date);
  const passed = ((p.hour * 60 + p.minute) * 60 + p.second) * 1000;
  return Math.max(1000, 86400000 - passed - date.getMilliseconds());
}

// Three questions per day, rotating through the pool. The day changes at midnight in Stockholm.
export function dailyQuiz(day = stockholmDay()): QuizQuestion[] {
  const dayNumber = Math.floor(Date.parse(`${day}T00:00:00Z`) / 86400000);
  const start = (dayNumber % 3) * 3;
  return POOL.slice(start, start + 3);
}
