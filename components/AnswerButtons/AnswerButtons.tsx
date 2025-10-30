import { useTranslation } from "react-i18next";
import { Pressable, Text, View } from "react-native";
import { StyleSheet } from "react-native-unistyles";

const styles = StyleSheet.create((theme) => ({
  container: {
    gap: theme.size.medium,
    flexDirection: "row",
    justifyContent: "space-between",
  },
  button: (buttonProps: { disabled: boolean }) => ({
    flex: 1,
    padding: theme.size.medium,
    borderRadius: theme.size.small,
    alignItems: "center",
    opacity: buttonProps.disabled ? 0.5 : 1,
  }),
  wrongAnswerButton: {
    backgroundColor: theme.colors.background,
    borderWidth: theme.size.one,
    borderColor: theme.colors.accents.apple,
  },
  correctAnswerButton: {
    backgroundColor: theme.colors.accents.grass,
  },
  correctButtonText: {
    color: theme.colors.background,
  },
  wrongButtonText: {
    color: theme.colors.accents.apple,
  },
}));

type Props = {
  disabled: boolean;
  onCorrect: () => void;
  onWrong: () => void;
};

export default (props: Props) => {
  console.log({ props });

  const { t } = useTranslation();

  return (
    <View style={styles.container}>
      <Pressable
        style={[
          styles.button({ disabled: props.disabled }),
          styles.wrongAnswerButton,
        ]}
        onPress={props.onWrong}
        disabled={props.disabled}
      >
        <Text style={styles.wrongButtonText}>{t("button_wrong")}</Text>
      </Pressable>
      <Pressable
        style={[
          styles.button({ disabled: props.disabled }),
          styles.correctAnswerButton,
        ]}
        onPress={props.onCorrect}
        disabled={props.disabled}
      >
        <Text style={styles.correctButtonText}>{t("button_correct")}</Text>
      </Pressable>
    </View>
  );
};
