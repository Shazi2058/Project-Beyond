import { Link } from "react-router-dom";
import type { QuizQuestion } from "../data/quiz";

export interface QuizViewProps {
  questions: QuizQuestion[];
  picked: Record<string, number>; // Question id → index of the chosen answer.
  signedIn: boolean;
  loading: boolean; // True while the saved answers have not arrived yet.
  onPick: (questionId: string, index: number) => void;
}

export function QuizView({
  questions,
  picked,
  signedIn,
  loading,
  onPick,
}: QuizViewProps) {
  const finished = questions.every((q) => picked[q.id] !== undefined);
  return (
    <section className="quiz-panel" aria-label="Daily cosmic quiz">
      <div className="quiz-head">
        <div>
          <p className="eyebrow">DAILY COSMIC QUIZ</p>
          <h2>Test your space knowledge</h2>
        </div>
        <span className="quiz-badge">
          {Object.keys(picked).length}/{questions.length} answered
        </span>
      </div>
      {!signedIn && (
        <p className="quiz-note">
          <Link to="/signin">Sign in</Link> to save your quiz progress so it is
          still here when you come back.
        </p>
      )}
      {questions.map((q) => {
        const choice = picked[q.id];
        const answered = choice !== undefined;
        return (
          <div key={q.id} className="quiz-question">
            <p>{q.question}</p>
            <div className="quiz-answers">
              {q.answers.map((answer, index) => (
                <button
                  key={answer}
                  type="button"
                  disabled={answered || loading}
                  className={`quiz-answer ${answered && index === q.correct ? "is-correct" : ""} ${answered && index === choice && index !== q.correct ? "is-wrong" : ""}`}
                  onClick={() => onPick(q.id, index)}
                >
                  {answer}
                </button>
              ))}
            </div>
            {answered && (
              <p className="quiz-fact">
                {choice === q.correct ? "Correct! " : "Not quite. "}
                {q.fact}
              </p>
            )}
          </div>
        );
      })}
      {finished && (
        <p className="quiz-note">
          Quiz complete! New questions arrive at midnight (00:00, Stockholm
          time).
        </p>
      )}
    </section>
  );
}

export default QuizView;
