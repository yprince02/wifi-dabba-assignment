import React from "react";
import { View, StyleSheet } from "react-native";
import { Card, Divider, Text } from "react-native-paper";

interface UserProfileCardProps {
  name?: string;
  email?: string;
}

export default function UserProfileCard({ name, email }: UserProfileCardProps) {
  return (
    <Card style={styles.card}>
      <Card.Content>
        <Text variant="titleLarge" style={styles.cardTitle}>
          Your Profile
        </Text>
        <View style={styles.infoContainer}>
          <View style={styles.infoRow}>
            <Text variant="bodyMedium" style={styles.label}>
              Name:
            </Text>
            <Text variant="bodyMedium" style={styles.value}>
              {name || "N/A"}
            </Text>
          </View>
          <Divider />
          <View style={styles.infoRow}>
            <Text variant="bodyMedium" style={styles.label}>
              Email:
            </Text>
            <Text variant="bodyMedium" style={styles.value}>
              {email || "N/A"}
            </Text>
          </View>
        </View>
      </Card.Content>
    </Card>
  );
}

const styles = StyleSheet.create({
  card: {
    marginBottom: 16,
  },
  cardTitle: {
    marginBottom: 16,
  },
  infoContainer: {
    gap: 12,
  },
  infoRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  label: {
    opacity: 0.7,
  },
  value: {
    fontWeight: "600",
  },
});

