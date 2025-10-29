import TopicCard from "@/components/TopicCard/TopicCard";
import { useRouter } from "expo-router";
import { useTranslation } from "react-i18next";
import { Text, View } from "react-native";
import { StyleSheet } from "react-native-unistyles";

const styles = StyleSheet.create((theme) => ({
  title: {
    color: theme.colors.typography,
    fontSize: theme.size.dynamic(2),
    fontWeight: "bold",
    marginBottom: theme.size.large,
  },
  container: {
    paddingLeft: theme.size.medium,
    paddingRight: theme.size.medium,
  },
}));

export default function Home() {
  const { t } = useTranslation();
  const router = useRouter();

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{t("home_title")}</Text>
      <TopicCard
        title={t("konczyna_gorna")}
        amountOfCards={10}
        onClick={(topic) =>
          router.push({
            pathname: "/[topic]",
            params: { topic },
          })
        }
      />
    </View>
  );
}
