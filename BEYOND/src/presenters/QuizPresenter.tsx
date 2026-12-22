import { useMemo, useState } from "react";
import { QuizView } from "../views/QuizView";
import { dailyQuiz } from "../data/quiz";
import { useAppDispatch, useAppSelector } from "../model/hooks";
import {
  selectProgressLoaded,
  selectQuizProgress,
  selectUser,
} from "../model/selectors";
import { quizAnswered } from "../model/progressSlice";
import { useStockholmDay } from "./useStockholmDay";
import type { QuizProgress } from "../types/modeltypes";

export function QuizPresenter() {
  const dispatch = useAppDispatch();
  const user = useAppSelector(selectUser);
  const saved = useAppSelector(selectQuizProgress);
  const ready = useAppSelector(selectProgressLoaded);
  const day = useStockholmDay();
  const questions = useMemo(() => dailyQuiz(day), [day]);
  // Visitors who are not signed in keep their answers only until the page reloads.
  const [guest, setGuest] = useState<QuizProgress>({ day, answers: {} });

  const signedIn = Boolean(user);
  const source = signedIn ? saved : guest;
  const picked = source && source.day === day ? source.answers : {};

  const pick = (questionId: string, index: number) => {
    if (signedIn) dispatch(quizAnswered({ day, questionId, choice: index }));
    else
      setGuest((prev) => ({
        day,
        answers: {
          ...(prev.day === day ? prev.answers : {}),
          [questionId]: index,
        },
      }));
  };

  return (
    <QuizView
      questions={questions}
      picked={picked}
      signedIn={signedIn}
      loading={signedIn && !ready}
      onPick={pick}
    />
  );
}

export default QuizPresenter;
