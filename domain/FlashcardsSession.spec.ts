import {
  FlashcardSession,
  last,
  isRoundAnswered,
  isRoundComplete,
  of,
  newRoundOf,
  FlashcardRound,
  getUnansweredFlashcardId,
  getNextFlashcardId,
  answerFlashcard,
} from "./FlashcardsSession";

describe("FlashcardsSession", () => {
  describe("of", () => {
    it("creates a FlashcardsSession from a list of flashcards", () => {
      const flashcards = [{ id: "a" }, { id: "b" }, { id: "c" }];

      expect(of(flashcards)).toEqual([
        {
          a: { isAnswered: false },
          b: { isAnswered: false },
          c: { isAnswered: false },
        },
      ]);
    });
  });

  describe("last", () => {
    it("returns the current round of the session", () => {
      const session: FlashcardSession = [
        {
          a: { isAnswered: false },
          b: { isAnswered: false },
        },
        {
          a: { isAnswered: true, isCorrect: true },
          b: { isAnswered: false },
        },
      ];

      expect(last(session)).toEqual({
        a: { isAnswered: true, isCorrect: true },
        b: { isAnswered: false },
      });
    });
  });

  describe("isRoundAnswered", () => {
    it("returns true if all flashcards in the round are answered", () => {
      const round = {
        a: { isAnswered: true, isCorrect: false },
        b: { isAnswered: true, isCorrect: true },
      };

      expect(isRoundAnswered(round)).toBe(true);
    });
  });

  describe("isSessionComplete", () => {
    it("returns true if all flashcards in the current session are answered correctly", () => {
      const session: FlashcardRound = {
        a: { isAnswered: true, isCorrect: true },
        b: { isAnswered: true, isCorrect: true },
      };

      expect(isRoundComplete(session)).toBe(true);
    });
    it("returns false if any flashcard in the current session is not answered correctly or not answered", () => {
      const session1: FlashcardRound = {
        a: { isAnswered: true, isCorrect: false },
        b: { isAnswered: true, isCorrect: true },
      };

      expect(isRoundComplete(session1)).toBe(false);
    });
  });

  describe("getUnansweredFlashcardId", () => {
    it("returns the id of the first unanswered flashcard", () => {
      const round: FlashcardRound = {
        a: { isAnswered: true, isCorrect: true },
        b: { isAnswered: false },
        c: { isAnswered: true, isCorrect: true },
      };

      expect(getUnansweredFlashcardId(round)).toBe("b");
    });

    it("returns null if all flashcards are answered", () => {
      const round: FlashcardRound = {
        a: { isAnswered: true, isCorrect: true },
        b: { isAnswered: true, isCorrect: true },
      };

      expect(getUnansweredFlashcardId(round)).toBe(null);
    });
  });

  describe("newRoundOf", () => {
    it("throws an error if the current round is not fully answered", () => {
      const session: FlashcardRound = {
        a: { isAnswered: true, isCorrect: true },
        b: { isAnswered: false },
      };

      expect(() => newRoundOf(session)).toThrow(
        "Current round is not fully answered"
      );
    });

    it("creates a new round based on the last round's answers", () => {
      jest
        .spyOn(Math, "random")
        .mockReturnValueOnce(0.5)
        .mockReturnValueOnce(0.09)
        .mockReturnValueOnce(0.5);

      const session: FlashcardRound = {
        a: { isAnswered: true, isCorrect: true },
        b: { isAnswered: true, isCorrect: false },
        c: { isAnswered: true, isCorrect: true },
        d: { isAnswered: true, isCorrect: true },
      };

      expect(newRoundOf(session)).toEqual({
        a: { isAnswered: true, isCorrect: true },
        b: { isAnswered: false },
        c: { isAnswered: false },
        d: { isAnswered: true, isCorrect: true },
      });
    });
  });

  describe("getNextFlashcardId", () => {
    it("returns null if last round is complete", () => {
      const session: FlashcardSession = [
        {
          a: { isAnswered: true, isCorrect: true },
          b: { isAnswered: true, isCorrect: true },
        },
      ];

      expect(getNextFlashcardId(session)).toBeNull();
    });

    it("returns the first unanswered flashcard id from the last round", () => {
      const session: FlashcardSession = [
        {
          a: { isAnswered: true, isCorrect: true },
          b: { isAnswered: false },
        },
      ];

      expect(getNextFlashcardId(session)).toEqual(["b", session]);
    });

    it("creates a new round and returns the first unanswered flashcard id from the new round", () => {
      jest
        .spyOn(Math, "random")
        .mockReturnValueOnce(0)
        .mockReturnValueOnce(0.5);

      const session: FlashcardSession = [
        {
          a: { isAnswered: true, isCorrect: true },
          b: { isAnswered: true, isCorrect: true },
          c: { isAnswered: true, isCorrect: false },
        },
      ];

      expect(getNextFlashcardId(session)).toEqual([
        "a",
        [
          {
            a: { isAnswered: true, isCorrect: true },
            b: { isAnswered: true, isCorrect: true },
            c: { isAnswered: true, isCorrect: false },
          },
          {
            a: { isAnswered: false },
            b: { isAnswered: true, isCorrect: true },
            c: { isAnswered: false },
          },
        ],
      ]);
    });
  });

  describe("answerFlashcard", () => {
    it("throws an error if trying to answer a flashcard that does not exist", () => {
      const session: FlashcardSession = [
        {
          a: { isAnswered: false },
          b: { isAnswered: false },
        },
      ];

      expect(() => answerFlashcard(session, "c", false)).toThrow(
        "Flashcard c does not exist in the current round"
      );
    });

    it("throws an error if trying to answer a flashcard that is already answered", () => {
      const session: FlashcardSession = [
        {
          a: { isAnswered: true, isCorrect: true },
          b: { isAnswered: false },
        },
      ];

      expect(() => answerFlashcard(session, "a", false)).toThrow(
        "Flashcard a has already been answered"
      );
    });

    it("records the answer for a flashcard in the current round", () => {
      const session: FlashcardSession = [
        {
          a: { isAnswered: false },
          b: { isAnswered: false },
        },
      ];

      const updatedSession = answerFlashcard(session, "a", false);

      expect(updatedSession).toEqual([
        {
          a: { isAnswered: true, isCorrect: false },
          b: { isAnswered: false },
        },
      ]);
    });
  });
});
