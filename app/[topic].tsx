import { useLocalSearchParams, useRouter } from "expo-router";
import { Text, View } from "react-native";

export default () => {
  const { topic } = useLocalSearchParams<{ topic: string }>();

  return (
    <View>
      <Text>{topic}</Text>
    </View>
  );
};
