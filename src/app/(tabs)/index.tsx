import UserProfileCard from "@/components/user-profile-card";
import { useAuthStore } from "@/store/auth-store";
import React from "react";
import { ScrollView, StyleSheet, View } from "react-native";
import { Card, Text } from "react-native-paper";

export default function HomeScreen() {
  const user = useAuthStore((state) => state.user);

  return (
    <ScrollView style={styles.container}>
      <View style={styles.content}>
        <View style={styles.header}>
          <Text variant="displaySmall" style={styles.greeting}>
            Hello, {user?.name || "Guest"}! 👋
          </Text>
          <Text variant="bodyLarge" style={styles.subtitle}>
            Welcome back to your dashboard
          </Text>
        </View>

        <UserProfileCard name={user?.name} email={user?.email} />

        <Card style={styles.card}>
          <Card.Content>
            <Text variant="titleLarge" style={styles.cardTitle}>
              About This App
            </Text>
            <Text variant="bodyMedium" style={styles.description}>
              The objective of this task is to assess your understanding of
              React Native fundamentals. You will implement a basic login flow,
              a simple onboarding process, custom navigation, and interact with
              external APIs. We are more interested in your approach to solving
              problems, app layout, and data handling than the UI design itself.
            </Text>
          </Card.Content>
        </Card>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    padding: 20,
  },
  header: {
    marginBottom: 30,
    marginTop: 10,
    paddingTop: 60,
  },
  greeting: {
    fontWeight: "bold",
    marginBottom: 8,
  },
  subtitle: {
    opacity: 0.7,
  },
  card: {
    marginBottom: 16,
  },
  cardTitle: {
    marginBottom: 16,
  },
  description: {
    lineHeight: 22,
    opacity: 0.8,
  },
});
