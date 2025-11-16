import { User } from "@/services/api";
import BottomSheet, { BottomSheetScrollView } from "@gorhom/bottom-sheet";
import type { BottomSheetMethods } from "@gorhom/bottom-sheet/lib/typescript/types";
import React from "react";
import { StyleSheet, View } from "react-native";
import { Avatar, Card, Divider, Text } from "react-native-paper";

interface UserDetailsBottomSheetProps {
  bottomSheetRef: React.RefObject<BottomSheetMethods>;
  user: User | null;
}

interface InfoSection {
  title: string;
  fields: {
    label: string;
    value: string;
  }[];
}

export default function UserDetailsBottomSheet({
  bottomSheetRef,
  user,
}: UserDetailsBottomSheetProps) {
  if (!user) return null;

  const sections: InfoSection[] = [
    {
      title: "Contact Information",
      fields: [
        { label: "Email", value: user?.email },
        { label: "Phone", value: user?.phone },
        { label: "Website", value: user?.website },
      ],
    },
    {
      title: "Address",
      fields: [
        { label: "Street", value: user?.address?.street },
        { label: "Suite", value: user?.address?.suite },
        { label: "City", value: user?.address?.city },
        { label: "Zipcode", value: user?.address?.zipcode },
      ],
    },
    {
      title: "Company",
      fields: [
        { label: "Name", value: user?.company?.name },
        { label: "Catch Phrase", value: user?.company?.catchPhrase },
        { label: "BS", value: user?.company?.bs },
      ],
    },
  ];

  return (
    <BottomSheet
      ref={bottomSheetRef}
      index={-1}
      snapPoints={["75%"]}
      topInset={100}
      enablePanDownToClose
      backgroundStyle={styles.bottomSheetBackground}
    >
      <BottomSheetScrollView style={styles.bottomSheetContent}>
        <View style={styles.detailsContainer}>
          <View style={styles.detailsHeader}>
            <Avatar.Text
              size={80}
              label={user.name.charAt(0)}
              style={styles.detailsAvatar}
            />
            <Text variant="headlineMedium" style={styles.detailsName}>
              {user.name}
            </Text>
            <Text variant="bodyLarge" style={styles.detailsUsername}>
              @{user.username}
            </Text>
          </View>

          {sections.map((section, sectionIndex) => (
            <Card key={sectionIndex} style={styles.card}>
              <Card.Content>
                <Text variant="titleMedium" style={styles.cardTitle}>
                  {section.title}
                </Text>
                {section.fields.map((field, fieldIndex) => (
                  <React.Fragment key={fieldIndex}>
                    <View style={styles.infoRow}>
                      <Text variant="bodyMedium" style={styles.label}>
                        {field.label}
                      </Text>
                      <Text variant="bodyMedium" style={styles.value}>
                        {field.value}
                      </Text>
                    </View>
                    {fieldIndex < section.fields.length - 1 && <Divider />}
                  </React.Fragment>
                ))}
              </Card.Content>
            </Card>
          ))}
        </View>
      </BottomSheetScrollView>
    </BottomSheet>
  );
}

const styles = StyleSheet.create({
  bottomSheetBackground: {
    backgroundColor: "#fff",
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
  },
  bottomSheetContent: {
    flex: 1,
    padding: 20,
  },
  detailsContainer: {
    paddingBottom: 40,
  },
  detailsHeader: {
    alignItems: "center",
    marginBottom: 24,
  },
  detailsAvatar: {
    marginBottom: 12,
  },
  detailsName: {
    fontWeight: "bold",
    marginBottom: 4,
  },
  detailsUsername: {
    opacity: 0.7,
  },
  card: {
    marginBottom: 16,
  },
  cardTitle: {
    marginBottom: 12,
  },
  infoRow: {
    paddingVertical: 6,
  },
  label: {
    marginBottom: 4,
    opacity: 0.7,
  },
  value: {
    fontWeight: "500",
  },
});
