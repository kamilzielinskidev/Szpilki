import { View } from "react-native";
import { StyleSheet } from "react-native-unistyles";

const styles = StyleSheet.create((theme) => ({
  container: {
    height: 10,
    width: "100%",
    backgroundColor: theme.colors.foreground,
    borderRadius: theme.size.small,
    overflow: "hidden",
    flexDirection: "row",
  },
  correctBar: (percent: number) => ({
    backgroundColor: theme.colors.accents.grass,
    width: `${percent}%`,
  }),
  wrongBar: (percent: number) => ({
    backgroundColor: theme.colors.accents.apple,
    width: `${percent}%`,
  }),
}));

type Props = {
  correct: number;
  wrong: number;
  total: number;
};

export default (props: Props) => {
  const correctPercent = (props.correct / props.total) * 100;

  const wrongPercent = (props.wrong / props.total) * 100;

  return (
    <View style={styles.container}>
      <View style={styles.correctBar(correctPercent)} />
      <View style={styles.wrongBar(wrongPercent)} />
    </View>
  );
};
