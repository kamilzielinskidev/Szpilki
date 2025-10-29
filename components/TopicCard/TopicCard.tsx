import { useTranslation } from "react-i18next";
import { Pressable, Text } from "react-native";
import { StyleSheet } from "react-native-unistyles";

const styles = StyleSheet.create((theme) => ({
  container: {
    borderColor: theme.colors.dimmed,
    borderWidth: theme.size.one,
    borderRadius: theme.size.small,
    padding: theme.size.medium,
    marginBottom: theme.size.medium,
    shadowColor: theme.colors.dimmed,
    shadowRadius: theme.size.small,
  },
  title: {
    color: theme.colors.typography,
    fontSize: theme.size.dynamic(1.25),
    fontWeight: "bold",
  },
  amountOfCards: {
    color: theme.colors.dimmed,
    fontSize: theme.size.dynamic(1),
    marginTop: theme.size.small,
  },
}));

type Props = {
  title: string;
  amountOfCards: number;
  onClick: (topic: string) => void;
};

export default (props: Props) => {
  const { t } = useTranslation();

  return (
    <Pressable
      style={styles.container}
      onPress={() => props.onClick(props.title)}
    >
      <Text style={styles.title}>{props.title}</Text>
      <Text style={styles.amountOfCards}>
        {t("card", { count: props.amountOfCards })}
      </Text>
    </Pressable>
  );
};
