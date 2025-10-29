import { useTranslation } from "react-i18next";
import { Text } from "react-native";
import { StyleSheet } from "react-native-unistyles";

const styles = StyleSheet.create({
  text: {
    color: "blue",
    fontSize: 20,
  },
});

export default function Example() {
  const { t } = useTranslation();
  return <Text style={styles.text}>{t("home_title")}</Text>;
}
