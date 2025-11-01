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
}));

type Props = {
  frontContent: React.ReactNode;
  backContent?: React.ReactNode;
  onClick?: () => void;
  noHint?: boolean;
};

export default (props: Props) => {
  const { t } = useTranslation();
  const [showAnswer, setShowAnswer] = useState(false);

  const handlePress = () => {
    props.backContent && setShowAnswer(!showAnswer);
    props.onClick?.();
  };

  return (
    <Pressable onPress={handlePress}>
      {showAnswer ? (
        <View style={styles.card}>{props.backContent}</View>
      ) : (
        <View style={styles.card}>
          {props.frontContent}
          {!props.noHint && (
            <Text style={styles.hint}>{t("flashcard_hint")}</Text>
          )}
        </View>
      )}
    </Pressable>
  );
};
