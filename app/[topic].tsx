import AnswerButtons from "@/components/AnswerButtons/AnswerButtons";
import FlashCard from "@/components/FlashCard/FlashCard";
import ProgressBar from "@/components/ProgressBar/ProgressBar";
import { data } from "@/data";
import { useResult } from "@/hooks/useResult";
import { useLocalSearchParams } from "expo-router";
import { useState } from "react";
import { View } from "react-native";
import { StyleSheet } from "react-native-unistyles";

const styles = StyleSheet.create((theme) => ({
  container: {
    paddingLeft: theme.size.medium,
    paddingRight: theme.size.medium,
    gap: theme.size.large,
  },
  buttonsContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: theme.size.medium,
    gap: theme.size.medium,
  },
  button: (btn) => ({
    padding: theme.size.medium,
    borderRadius: theme.size.small,
    flex: 1,
    alignItems: "center",
    opacity: btn.disabled ? 0.5 : 1,
  }),
  buttonText: {
    color: theme.colors.typography.primary,
    fontWeight: "bold",
  },
  accentWrong: {
    backgroundColor: theme.colors.accents.apple,
  },
  accentRight: {
    backgroundColor: theme.colors.accents.grass,
  },
}));

export default () => {
  const { topic } = useLocalSearchParams<{ topic: string }>();
  const [currentFlashcardIndex, setCurrentFlashcardIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const items = data[topic].items;
  const {
    handleCorrectAnswer,
    handleWrongAnswer,
    wrongAnswersCount,
    correctAnswersCount,
  } = useResult(items);

  const item = items[currentFlashcardIndex];

  const handleFlip = () => {
    if (isFlipped) return;

    setIsFlipped(true);
  };

  const nextFlashcard = () => {
    if (currentFlashcardIndex === items.length - 1) return;
    setIsFlipped(false);
    setCurrentFlashcardIndex((prev) => prev + 1);
  };

  const handleCorrect = () => {
    handleCorrectAnswer(item.id);
    nextFlashcard();
  };

  const handleWrong = () => {
    handleWrongAnswer(item.id);
    nextFlashcard();
  };

  return (
    <View style={styles.container}>
      <FlashCard
        key={item.id}
        filePath={item.img}
        answer={item.definition}
        onClick={handleFlip}
      />
      <AnswerButtons
        onCorrect={handleCorrect}
        onWrong={handleWrong}
        disabled={!isFlipped}
      />
      <ProgressBar
        correct={correctAnswersCount}
        wrong={wrongAnswersCount}
        total={items.length}
      />
    </View>
  );
};
