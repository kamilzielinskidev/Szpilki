import AnswerButtons from "@/components/AnswerButtons/AnswerButtons";
import FlashCard from "@/components/FlashCard/FlashCard";
import FlashCardCore from "@/components/FlashCard/FlashCardCore";
import ProgressBar from "@/components/ProgressBar/ProgressBar";
import { data } from "@/data";
import { useFlashcardSession } from "@/hooks/useFlashcardSession";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { Pressable, Text, View } from "react-native";
import { StyleSheet } from "react-native-unistyles";

const styles = StyleSheet.create((theme) => ({
  container: {
    paddingLeft: theme.size.medium,
    paddingRight: theme.size.medium,
    gap: theme.size.large,
  },
  link: {
    color: theme.colors.link,
    marginTop: theme.size.medium,
    fontWeight: "bold",
  },
  textCenter: {
    textAlign: "center",
  },
}));

export default () => {
  const { t } = useTranslation();
  const { topic } = useLocalSearchParams<{ topic: string }>();
  const router = useRouter();
  const [isFlipped, setIsFlipped] = useState(false);
  const items = data[topic].items;
  const {
    answer,
    currentQuestionId,
    correctCount,
    wrongCount,
    status,
    questionCount,
    round,
  } = useFlashcardSession(items);

  const item = items.find((it) => it.id === currentQuestionId);

  if (!item) {
    return (
      <View style={styles.container}>
        <FlashCardCore
          noHint
          frontContent={<Text>{t("no_flashcards")}</Text>}
        />
      </View>
    );
  }

  if (status === "completed") {
    return (
      <View style={styles.container}>
        <FlashCardCore
          noHint
          frontContent={<Text>{t("session_completed")}</Text>}
        />
        <Pressable onPress={() => router.push({ pathname: "/" })}>
          <Text style={[styles.link, styles.textCenter]}>
            {t("back_to_home")}
          </Text>
        </Pressable>
      </View>
    );
  }

  const handleFlip = () => {
    if (isFlipped) return;
    setIsFlipped(true);
  };

  const handleCorrect = () => {
    answer(true);
    setIsFlipped(false);
  };

  const handleWrong = () => {
    answer(false);
    setIsFlipped(false);
  };

  return (
    <View style={styles.container}>
      <Pressable onPress={() => router.push({ pathname: "/" })}>
        <Text style={styles.link}>{t("back_to_home_short")}</Text>
      </Pressable>
      <FlashCard
        key={`${item.id}-round-${round}`}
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
        correct={correctCount}
        wrong={wrongCount}
        total={questionCount}
      />
    </View>
  );
};
