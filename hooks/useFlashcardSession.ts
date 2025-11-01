import FlashcardsSession from "@/domain/FlashcardsSession";
import { objectKeys } from "@/utils/common";
import { useEffect, useState } from "react";

export const useFlashcardSession = <A extends string, B extends { id: A }>(
  items: B[]
) => {
  if (items.length === 0) {
    throw new Error("Items array cannot be empty");
  }

  const [session, setSession] = useState(FlashcardsSession.of(items));
  const [currentItemIndex, setCurrentItemIndex] = useState(0);
  const [status, setStatus] = useState<
    "fresh" | "inprogress" | "completed" | "answered"
  >("inprogress");
  const [round, setRound] = useState(0);

  const sessionQuestionIds = objectKeys(session);
  const currentQuestionId = sessionQuestionIds.at(currentItemIndex);
  const questionCount = sessionQuestionIds.length;
  const isFinished = currentItemIndex >= items.length;
  const correctCount = FlashcardsSession.getCorrectCount(session);
  const wrongCount = FlashcardsSession.getWrongCount(session);

  const answer = (correct: boolean) => {
    if (!currentQuestionId) {
      throw new Error("No current question to answer");
    }

    const updatedSession = FlashcardsSession.answer(
      session,
      currentQuestionId,
      correct
    );

    setSession(updatedSession);
    setCurrentItemIndex((prev) => Math.min(prev + 1, questionCount - 1));
  };

  useEffect(() => {
    setStatus(FlashcardsSession.getSessionStatus(session));
  }, [session]);

  useEffect(() => {
    const isAnswered =
      FlashcardsSession.getSessionStatus(session) === "answered";
    if (isAnswered) {
      setStatus("answered");
      setSession(FlashcardsSession.shuffle(session));
      setCurrentItemIndex(0);
      setRound((prev) => prev + 1);
    }
  }, [session]);

  useEffect(() => {
    if (FlashcardsSession.getSessionStatus(session) === "completed") {
      setStatus("completed");
    }
  }, [session]);

  return {
    currentQuestionId,
    answer,
    isFinished,
    correctCount,
    wrongCount,
    questionCount,
    status,
    round,
  };
};
