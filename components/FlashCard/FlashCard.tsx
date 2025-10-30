import { imagesMap } from "@/imagesMap";
import { Image } from "expo-image";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { Pressable, Text, View } from "react-native";
import { StyleSheet } from "react-native-unistyles";

const styles = StyleSheet.create((theme) => ({
  card: {
    backgroundColor: theme.colors.card.background,
    borderColor: theme.colors.card.border,
    borderWidth: theme.size.one,
    borderRadius: theme.size.small,
    padding: theme.size.medium,
    alignItems: "center",
    justifyContent: "center",
    height: 500,
  },

  hint: {
    color: theme.colors.typography.secondary,
  },
  image: {
    width: 200,
    height: 400,
    contentFit: "contain",
    marginBottom: theme.size.medium,
  },
  answer: {
    color: theme.colors.typography.primary,
    fontSize: theme.size.dynamic(1.5),
    fontWeight: "bold",
  },
}));

type Props = {
  filePath: string;
  answer: string;
  onClick: () => void;
};

export default (props: Props) => {
  const { t } = useTranslation();
  const [showAnswer, setShowAnswer] = useState(false);

  const handlePress = () => {
    setShowAnswer(!showAnswer);
    props.onClick();
  };

  const imageSource = imagesMap[props.filePath];

  if (!imageSource) {
    return (
      <View style={styles.card}>
        <Text>Image not found</Text>
      </View>
    );
  }

  return (
    <Pressable onPress={handlePress}>
      {showAnswer ? (
        <View style={styles.card}>
          <Text style={styles.answer}>{props.answer}</Text>
        </View>
      ) : (
        <View style={styles.card}>
          <Image source={imageSource} style={styles.image} />
          <Text style={styles.hint}>{t("flashcard_hint")}</Text>
        </View>
      )}
    </Pressable>
  );
};
