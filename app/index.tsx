import TopicCard from "@/components/TopicCard/TopicCard";
import { data } from "@/data";
import { useRouter } from "expo-router";
import { useTranslation } from "react-i18next";
import { Text, View } from "react-native";
import { StyleSheet } from "react-native-unistyles";

const styles = StyleSheet.create((theme) => ({
  title: {
    color: theme.colors.typography.primary,
    fontSize: theme.size.dynamic(2),
    fontWeight: "bold",
    marginBottom: theme.size.small,
  },
  subtitle: {
    color: theme.colors.typography.secondary,
    fontSize: theme.size.dynamic(1),
    marginBottom: theme.size.medium,
  },
  container: {
    paddingLeft: theme.size.medium,
    paddingRight: theme.size.medium,
  },
}));

export default () => {
  console.log("Render Home");

  const { t } = useTranslation();
  const router = useRouter();

  const topics = Object.keys(data);

  const handleTopicClick = (topic: string) => {
    router.push({
      pathname: "/[topic]",
      params: { topic: topic },
    });
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{t("home_title")}</Text>
      <Text style={styles.subtitle}>{t("home_subtitle")}</Text>
      {topics.map((topic) => {
        const { title, items } = data[topic];
        return (
          <TopicCard
            key={topic}
            title={title}
            amountOfCards={items.length}
            onClick={() => handleTopicClick(topic)}
          />
        );
      })}
    </View>
  );
};
