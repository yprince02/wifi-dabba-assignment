import ErrorState from "@/components/error-state";
import Loading from "@/components/loading";
import UserDetailsBottomSheet from "@/components/user-details-bottom-sheet";
import { User, userApi } from "@/services/api";
import BottomSheet from "@gorhom/bottom-sheet";
import React, { useEffect, useRef, useState } from "react";
import { Alert, FlatList, StyleSheet, View } from "react-native";
import { Avatar, Card, Text } from "react-native-paper";

export default function UsersScreen() {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedUser, setSelectedUser] = useState<User | null>(null);
  const bottomSheetRef = useRef<BottomSheet>(null);

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await userApi.getAllUsers();
      setUsers(data);
    } catch (err) {
      setError("Failed to load users");
      Alert.alert("Error", "Failed to fetch users. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleUserPress = async (userId: number) => {
    try {
      const userData = await userApi.getUserById(userId);
      setSelectedUser(userData);
      bottomSheetRef.current?.expand();
    } catch (err) {
      Alert.alert("Error", "Failed to fetch user details.");
    }
  };

  const renderUserItem = ({ item }: { item: User }) => (
    <Card style={styles.userCard} onPress={() => handleUserPress(item.id)}>
      <Card.Content style={styles.cardContent}>
        <Avatar.Text size={50} label={item.name.charAt(0)} />
        <View style={styles.userInfo}>
          <Text variant="titleMedium">{item.name}</Text>
          <Text variant="bodyMedium" style={styles.userEmail}>
            {item.email}
          </Text>
        </View>
        <Text variant="headlineLarge" style={styles.chevron}>
          ›
        </Text>
      </Card.Content>
    </Card>
  );

  if (loading) {
    return <Loading message="Loading users..." />;
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text variant="headlineMedium">All Users</Text>
        <Text variant="bodyMedium" style={styles.headerSubtitle}>
          Tap on a user to view details
        </Text>
      </View>

      {error ? (
        <ErrorState message={error} onRetry={fetchUsers} />
      ) : (
        <FlatList
          data={users}
          renderItem={renderUserItem}
          keyExtractor={(item) => item.id.toString()}
          style={styles.userList}
          contentContainerStyle={styles.listContent}
        />
      )}

      <UserDetailsBottomSheet
        bottomSheetRef={bottomSheetRef}
        user={selectedUser}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    padding: 20,
    paddingTop: 60,
  },
  headerSubtitle: {
    opacity: 0.7,
  },
  userList: {
    flex: 1,
  },
  listContent: {
    padding: 16,
    gap: 8,
  },
  userCard: {
    marginBottom: 8,
  },
  cardContent: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  userInfo: {
    flex: 1,
  },
  userEmail: {
    opacity: 0.7,
  },
  chevron: {
    opacity: 0.3,
  },
});
