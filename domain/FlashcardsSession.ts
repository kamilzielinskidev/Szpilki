import { objectEntries, objectValues } from "@/utils/common";

type FlashcardStatus =
  | {
      answered: false;
    }
  | {
      answered: true;
      correct: boolean;
    };

type Flashcards<A extends string> = Record<A, FlashcardStatus>;

const of = <A extends string, B extends { id: A }>(items: B[]) => {
  return items.reduce((acc, item) => {
    return { ...acc, [item.id]: { answered: false } };
  }, {} as Flashcards<B["id"]>);
};

const shuffle = <A extends string>(session: Flashcards<A>) => {
  const allAnswered = objectValues(session).every(
    (status) => status.answered === true
  );

  if (!allAnswered) {
    throw new Error("All flashcards must be answered");
  }

  const newSession = objectEntries(session).reduce((acc, [id, status]) => {
    if (status.answered && status.correct === false) {
      return { ...acc, [id]: { answered: false } };
    }
    return acc;
  }, {} as Flashcards<A>);

  return newSession;
};

const answer = <A extends string, B extends Flashcards<A>>(
  session: B,
  id: A,
  correct: boolean
) => {
  const flashcardStatus = session[id];

  if (!flashcardStatus) {
    throw new Error(`Flashcard with id ${id} does not exist in the session`);
  }

  if (flashcardStatus.answered) {
    throw new Error(`Flashcard with id ${id} has already been answered`);
  }

  return {
    ...session,
    [id]: { answered: true, correct },
  } as B;
};

const getCorrectCount = <A extends string>(session: Flashcards<A>) => {
  return objectValues(session).filter(
    (status) => status.answered && status.correct === true
  ).length;
};

const getWrongCount = <A extends string>(session: Flashcards<A>) => {
  return objectValues(session).filter(
    (status) => status.answered && status.correct === false
  ).length;
};

const getSessionStatus = <A extends string>(session: Flashcards<A>) => {
  const allCorrect = objectValues(session).every(
    (status) => status.answered && status.correct === true
  );

  if (allCorrect) {
    return "completed";
  }

  const allAnswered = objectValues(session).every(
    (status) => status.answered === true
  );

  if (allAnswered) {
    return "answered";
  }

  const allUnanswered = objectValues(session).every(
    (status) => status.answered === false
  );

  if (allUnanswered) {
    return "fresh";
  }

  return "inprogress";
};

export default {
  of,
  shuffle,
  answer,
  getCorrectCount,
  getWrongCount,
  getSessionStatus,
};
