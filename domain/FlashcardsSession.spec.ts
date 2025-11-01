import FlashcardsSession from "./FlashcardsSession";

describe("FlashcardsSession", () => {
  describe("of", () => {
    it("creates an instance of FlashcardsSession", () => {
      const items = [{ id: "a1" }, { id: "b2" }, { id: "c3" }];
      const session = FlashcardsSession.of(items);

      expect(session).toEqual({
        a1: { answered: false },
        b2: { answered: false },
        c3: { answered: false },
      });
    });
  });

  describe("shuffle", () => {
    it("throws if any of the flashcards is unanswered", () => {
      const session = FlashcardsSession.of([
        { id: "a1" },
        { id: "b2" },
        { id: "c3" },
      ]);
      expect(() => FlashcardsSession.shuffle(session)).toThrow(
        "All flashcards must be answered"
      );
    });

    it("returns a new flashcards set that contains only wrongly answered flashcards and resets their status to unanswered", () => {
      const initialSession = {
        a1: { answered: true, correct: true },
        b2: { answered: true, correct: false },
        c3: { answered: true, correct: false },
      };

      const newSession = FlashcardsSession.shuffle(initialSession);

      expect(newSession).toEqual({
        b2: { answered: false },
        c3: { answered: false },
      });
    });
  });

  describe("answer", () => {
    it("throws if flashcard id does not exist in the session", () => {
      const session = FlashcardsSession.of([{ id: "a1" }, { id: "b2" }]);
      expect(() =>
        // NOTE: casting to any to simulate invalid id
        FlashcardsSession.answer(session, "c3" as any, true)
      ).toThrow("Flashcard with id c3 does not exist in the session");
    });
    it("throws if flashcard has already been answered", () => {
      const session = {
        a1: { answered: true, correct: true },
        b2: { answered: false },
      };
      expect(() => FlashcardsSession.answer(session, "a1", false)).toThrow(
        "Flashcard with id a1 has already been answered"
      );
    });
    it("marks the flashcard as answered and updates correcttness", () => {
      const session = FlashcardsSession.of([{ id: "a1" }, { id: "b2" }]);
      const updatedSession = FlashcardsSession.answer(session, "b2", true);
      expect(updatedSession).toEqual({
        a1: { answered: false },
        b2: { answered: true, correct: true },
      });
    });
  });

  describe("getCorrectCount", () => {
    it("returns the number of correctly answered flashcards", () => {
      const session = {
        a1: { answered: true, correct: true },
        b2: { answered: true, correct: false },
        c3: { answered: true, correct: true },
        d4: { answered: false },
      } as const;

      const correctCount = FlashcardsSession.getCorrectCount(session);
      expect(correctCount).toBe(2);
    });
  });

  describe("getWrongCount", () => {
    it("returns the number of wrongly answered flashcards", () => {
      const session = {
        a1: { answered: true, correct: true },
        b2: { answered: true, correct: false },
        c3: { answered: true, correct: false },
        d4: { answered: false },
      } as const;

      const wrongCount = FlashcardsSession.getWrongCount(session);
      expect(wrongCount).toBe(2);
    });
  });

  describe("getSessionStatus", () => {
    it('returns "completed" if all flashcards are answered correctly', () => {
      const session = {
        a1: { answered: true, correct: true },
        b2: { answered: true, correct: true },
        c3: { answered: true, correct: true },
      } as const;

      const status = FlashcardsSession.getSessionStatus(session);
      expect(status).toBe("completed");
    });
    it('returns "answered" if all flashcards are answered but not all correctly', () => {
      const session = {
        a1: { answered: true, correct: true },
        b2: { answered: true, correct: false },
        c3: { answered: true, correct: true },
      } as const;

      const status = FlashcardsSession.getSessionStatus(session);
      expect(status).toBe("answered");
    });
    it('returns "inprogress" if there are still unanswered flashcards', () => {
      const session = {
        a1: { answered: true, correct: true },
        b2: { answered: false },
        c3: { answered: true, correct: false },
      } as const;

      const status = FlashcardsSession.getSessionStatus(session);
      expect(status).toBe("inprogress");
    });
  });
});
