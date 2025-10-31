import { data } from "@/data";
import { useState } from "react";

const b = Math.random() > 0.5 ? "konczyna_dolna" : ("konczyna_gorna" as const);
const a = data[b].items;

type SingleResult =
  | {
      isAnswered: false;
    }
  | {
      isAnswered: true;
      wasCorrect: boolean;
    };

type RoundResult = Record<string, SingleResult>;

export const useResult = <A extends { id: string }>(items: A[]) => {
  const [results, setResults] = useState<RoundResult>(
    items.reduce<RoundResult>(
      (acc, item) => ({
        ...acc,
        [item.id]: {
          isAnswered: false,
        },
      }),
      {}
    )
  );

  const correctAnswersCount = Object.values(results).filter(
    (r) => r.isAnswered && r.wasCorrect
  ).length;
  const wrongAnswersCount = Object.values(results).filter(
    (r) => r.isAnswered && !r.wasCorrect
  ).length;

  const handleCorrectAnswer = (id: string) => {
    setResults((prev) => {
      return { ...prev, [id]: { isAnswered: true, wasCorrect: true } };
    });
  };

  const handleWrongAnswer = (id: string) => {
    setResults((prev) => {
      return { ...prev, [id]: { isAnswered: true, wasCorrect: false } };
    });
  };

  return {
    correctAnswersCount,
    wrongAnswersCount,
    handleCorrectAnswer,
    handleWrongAnswer,
    results,
  };
};
