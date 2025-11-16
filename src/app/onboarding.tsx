import { useAuthStore } from "@/store/auth-store";
import { router } from "expo-router";
import React, { useRef, useState } from "react";
import {
  Animated,
  Dimensions,
  FlatList,
  Image,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { Button } from "react-native-paper";

const { width } = Dimensions.get("window");

interface OnboardingPage {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  image: any;
}

export default function OnboardingScreen() {
  const completeOnboarding = useAuthStore((state) => state.completeOnboarding);
  const [currentIndex, setCurrentIndex] = useState(0);
  const scrollX = useRef(new Animated.Value(0)).current;
  const flatListRef = useRef<FlatList>(null);

  const onDone = async () => {
    await completeOnboarding();
    router.replace("/auth");
  };

  const pages: OnboardingPage[] = [
    {
      id: "1",
      title: "Welcome",
      subtitle: "Introduction to the app",
      description:
        "Discover a seamless experience with our powerful features designed to make your life easier.",
      image: require("../../assets/images/react-logo.png"),
    },
    {
      id: "2",
      title: "App Features",
      subtitle: "Explore what we offer",
      description:
        "Browse through an intuitive interface, manage your profile, and connect with users from around the world.",
      image: require("../../assets/images/partial-react-logo.png"),
    },
    {
      id: "3",
      title: "Get Started",
      subtitle: "Join us today",
      description:
        "Sign up now to unlock all features and start your journey with us.",
      image: require("../../assets/images/icon.png"),
    },
  ];

  const viewableItemsChanged = useRef(({ viewableItems }: any) => {
    if (viewableItems[0]) {
      setCurrentIndex(viewableItems[0].index);
    }
  }).current;

  const viewConfig = useRef({ viewAreaCoveragePercentThreshold: 50 }).current;

  const scrollTo = () => {
    if (currentIndex < pages.length - 1) {
      flatListRef.current?.scrollToIndex({ index: currentIndex + 1 });
    }
  };

  const renderItem = ({ item }: { item: OnboardingPage }) => (
    <View style={[styles.slide, { width }]}>
      <Image source={item.image} style={styles.image} resizeMode="contain" />
      <View style={styles.textContainer}>
        <Text style={styles.title}>{item.title}</Text>
        <Text style={styles.subtitle}>{item.subtitle}</Text>
        <Text style={styles.description}>{item.description}</Text>
      </View>
    </View>
  );

  const Pagination = () => (
    <View style={styles.pagination}>
      {pages.map((_, index) => {
        const inputRange = [
          (index - 1) * width,
          index * width,
          (index + 1) * width,
        ];

        const dotWidth = scrollX.interpolate({
          inputRange,
          outputRange: [10, 20, 10],
          extrapolate: "clamp",
        });

        const opacity = scrollX.interpolate({
          inputRange,
          outputRange: [0.3, 1, 0.3],
          extrapolate: "clamp",
        });

        return (
          <Animated.View
            key={index.toString()}
            style={[styles.dot, { width: dotWidth, opacity }]}
          />
        );
      })}
    </View>
  );

  return (
    <View style={styles.container}>
      <FlatList
        ref={flatListRef}
        data={pages}
        renderItem={renderItem}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        bounces={false}
        keyExtractor={(item) => item.id}
        onScroll={Animated.event(
          [{ nativeEvent: { contentOffset: { x: scrollX } } }],
          { useNativeDriver: false }
        )}
        onViewableItemsChanged={viewableItemsChanged}
        viewabilityConfig={viewConfig}
        scrollEventThrottle={32}
      />

      <Pagination />

      <View style={styles.bottomButtonContainer}>
        {currentIndex < pages.length - 1 ? (
          <Button mode="contained" onPress={scrollTo} style={styles.button}>
            Next
          </Button>
        ) : (
          <Button mode="contained" onPress={onDone} style={styles.button}>
            Get Started
          </Button>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
  },
  slide: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 20,
  },
  image: {
    width: width * 0.7,
    height: width * 0.7,
    marginBottom: 40,
  },
  textContainer: {
    alignItems: "center",
    paddingHorizontal: 20,
  },
  title: {
    fontSize: 32,
    fontWeight: "bold",
    color: "#000",
    marginBottom: 8,
    textAlign: "center",
  },
  subtitle: {
    fontSize: 18,
    color: "#666",
    marginBottom: 16,
    textAlign: "center",
  },
  description: {
    fontSize: 16,
    color: "#666",
    textAlign: "center",
    lineHeight: 24,
  },
  pagination: {
    flexDirection: "row",
    height: 40,
    justifyContent: "center",
    alignItems: "center",
  },
  dot: {
    height: 10,
    borderRadius: 5,
    backgroundColor: "purple",
    marginHorizontal: 8,
  },
  bottomButtonContainer: {
    paddingHorizontal: 20,
    paddingBottom: 40,
  },
  button: {
    borderRadius: 12,
    paddingVertical: 8,
  },
});
