import { useLocalSearchParams, useRouter } from "expo-router";
import { useEffect } from "react";
import { ActivityIndicator, StyleSheet, View } from "react-native";

export default function Loading() {
  const router = useRouter();
  const { next } = useLocalSearchParams();

  useEffect(() => {
    setTimeout(() => {
      router.replace(`/(tabs)/${next}`);
    }, 2000);
  }, []);

  return (
    <View style={styles.container}>
      <ActivityIndicator size="large" color="#4a6cf7" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", alignItems: "center" },
});