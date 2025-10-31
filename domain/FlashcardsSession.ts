type FlashcardResponse =
  | {
      isAnswered: false;
    }
  | {
      isAnswered: true;
      isCorrect: boolean;
    };

export type FlashcardRound = Record<string, FlashcardResponse>;

export type FlashcardSession = FlashcardRound[];

export const of = <A extends string, B extends { id: A }>(items: B[]) => {
  const initialRound = items.reduce<FlashcardRound>((acc, item) => {
    acc[item.id] = { isAnswered: false };
    return acc;
  }, {});

  return [initialRound];
};

export const last = (session: FlashcardSession) => {
  const currentRound = session.at(-1);
  if (!currentRound) {
    throw new Error("FlashcardsSession has no rounds");
  }
  return currentRound;
};

const answeredPredicate = (response: FlashcardResponse) => {
  return response.isAnswered === true;
};

export const isRoundAnswered = (round: FlashcardRound) =>
  Object.values(round).every(answeredPredicate);

export const isRoundComplete = (round: FlashcardRound) =>
  Object.values(round).every(
    (response) => answeredPredicate(response) && response.isCorrect === true
  );

/**
 * Returns a new round based on the previous one + 10% chance of repeating correct answers.
 */
export const newRoundOf = (round: FlashcardRound) => {
  if (!isRoundAnswered(round)) {
    throw new Error("Current round is not fully answered");
  }

  return Object.entries(round).reduce<FlashcardRound>((acc, [id, response]) => {
    if (!response.isAnswered) {
      throw new Error("Unanswered flashcard in answered round");
    }

    if (response.isCorrect) {
      const shouldRepeat = Math.random() < 0.1;

      return {
        ...acc,
        [id]: shouldRepeat ? { isAnswered: false } : response,
      };
    }

    return { ...acc, [id]: { isAnswered: false } };
  }, {});
};

export const getUnansweredFlashcardId = (round: FlashcardRound) => {
  const entry = Object.entries(round)
    .find(([, response]) => !response.isAnswered)
    ?.at(0);

  if (!entry) {
    return null;
  }

  return entry as string;
};

/**
 * If last round is complete, returns null.
 * If all flashcards are answered, creates a new round and returns the [firstUnansweredFlashcardId, newSession].
 * Otherwise, returns the first unanswered flashcard id from the last round.
 */
export const getNextFlashcardId = (session: FlashcardSession) => {
  const currentRound = last(session);
  if (isRoundComplete(currentRound)) {
    return null;
  }
  if (isRoundAnswered(currentRound)) {
    const newRound = newRoundOf(currentRound);
    const firstUnansweredId = getUnansweredFlashcardId(newRound);

    if (!firstUnansweredId) {
      throw new Error("No unanswered flashcard found in new round");
    }

    return [
      firstUnansweredId,
      [...session, newRound] as FlashcardSession,
    ] as const;
  }

  const firstUnansweredId = getUnansweredFlashcardId(currentRound);

  if (!firstUnansweredId) {
    throw new Error("No unanswered flashcard found in current round");
  }

  return [firstUnansweredId, session] as const;
};

/**
 * Returns a new session with the answered flashcard updated.
 */
export const answerFlashcard = (
  session: FlashcardSession,
  flashcardId: string,
  isCorrect: boolean
) => {
  const currentRound = last(session);
  const flashcard = currentRound[flashcardId];
  if (!flashcard) {
    throw new Error(
      `Flashcard ${flashcardId} does not exist in the current round`
    );
  }

  if (flashcard.isAnswered) {
    throw new Error(`Flashcard ${flashcardId} has already been answered`);
  }

  const updatedRound: FlashcardRound = {
    ...currentRound,
    [flashcardId]: { isAnswered: true, isCorrect },
  };

  return [...session.slice(0, -1), updatedRound] as FlashcardSession;
};
