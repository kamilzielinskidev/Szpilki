import { imagesMap } from "@/imagesMap";
import { Image } from "expo-image";
import { Text } from "react-native";
import { StyleSheet } from "react-native-unistyles";
import FlashCardCore from "./FlashCardCore";
import { useTranslation } from "react-i18next";

const styles = StyleSheet.create((theme) => ({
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
  const handlePress = () => {
    props.onClick();
  };

  const imageSource = imagesMap[props.filePath];

  if (!imageSource) {
    return (
      <FlashCardCore
        frontContent={<Text>{t("image_not_found")}</Text>}
        onClick={handlePress}
      />
    );
  }

  return (
    <FlashCardCore
      frontContent={<Image source={imageSource} style={styles.image} />}
      backContent={<Text style={styles.answer}>{props.answer}</Text>}
      onClick={handlePress}
    />
  );
};
