import React, {
  useCallback,
  useContext,
  useRef,
  useEffect,
  useState,
} from "react";
import {
  View,
  Text,
  StyleSheet,
  Animated,
  Easing,
  ActivityIndicator,
  FlatList,
  RefreshControl,
} from "react-native";
import { BookingContext } from "../context/BookingContext";
import { useFocusEffect } from "@react-navigation/native";

const MyBookingsScreen = () => {
  const { bookings, fetchBookings, loading } = useContext(BookingContext);
  const [refreshing, setRefreshing] = useState(false);

  const progressAnim = useRef(new Animated.Value(0)).current;
  const slideAnims = useRef<Animated.Value[]>([]).current;

  const onRefresh = async () => {
    setRefreshing(true);
    await fetchBookings();
    setRefreshing(false);
  };

  useFocusEffect(
    useCallback(() => {
      fetchBookings();
    }, [])
  );

  useEffect(() => {
    // Reset and sync slide animations
    if (bookings.length > 0) {
      bookings.forEach((_, i) => {
        if (!slideAnims[i]) {
          slideAnims[i] = new Animated.Value(-150);
        }
      });

      progressAnim.setValue(0);

      // Animate progress bar
      Animated.timing(progressAnim, {
        toValue: 1,
        duration: 1500,
        useNativeDriver: false,
        easing: Easing.out(Easing.exp),
      }).start();

      // Animate cards sliding in
      Animated.stagger(
        100,
        bookings.map((_, i) =>
          Animated.timing(slideAnims[i], {
            toValue: 0,
            duration: 400,
            useNativeDriver: true,
            easing: Easing.out(Easing.ease),
          })
        )
      ).start();
    }
  }, [bookings]);

  const getStatusColor = (status: string) => {
    switch (status.toLowerCase()) {
      case "completed":
        return "#4CAF50";
      case "pending":
        return "#FF9800";
      case "confirmed":
        return "#2196F3";
      case "cancelled":
        return "#F44336";
      default:
        return "#777";
    }
  };

  const renderItem = ({ item, index }: any) => {
    const progressWidth = progressAnim.interpolate({
      inputRange: [0, 1],
      outputRange: ["0%", "100%"],
    });

    const animStyle = slideAnims[index]
      ? { transform: [{ translateX: slideAnims[index] }] }
      : { transform: [{ translateX: 0 }] };

    return (
      <Animated.View style={[animStyle, { marginBottom: 12 }]}>
        <View style={styles.card}>
          <Text style={styles.service}>{item.service_name}</Text>
          <Text style={styles.info}>
            📅 Date: {new Date(item.booking_date).toLocaleDateString()}
          </Text>
          <Text style={styles.info}>⏰ Time: {item.booking_time}</Text>

          <View style={styles.statusRow}>
            <Text
              style={[
                styles.statusText,
                { color: getStatusColor(item.status) },
              ]}
            >
              {item.status.toUpperCase()}
            </Text>
          </View>

          <View style={styles.progressBar}>
            <Animated.View
              style={[
                styles.progress,
                {
                  width: progressWidth,
                  backgroundColor: getStatusColor(item.status),
                },
              ]}
            />
          </View>
        </View>
      </Animated.View>
    );
  };

  if (loading && !refreshing) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#E91E63" />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <FlatList
        data={bookings}
        renderItem={renderItem}
        keyExtractor={(item) => item.id.toString()}
        contentContainerStyle={styles.listContent}
        ListEmptyComponent={
          <Text style={styles.emptyText}>No bookings yet.</Text>
        }
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
      />
    </View>
  );
};

export default MyBookingsScreen;

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#FFF8F0" },
  center: { flex: 1, justifyContent: "center", alignItems: "center" },
  listContent: { padding: 16 },
  emptyText: {
    textAlign: "center",
    color: "#777",
    marginTop: 50,
    fontSize: 16,
  },
  card: {
    backgroundColor: "#fff",
    padding: 16,
    borderRadius: 12,
    elevation: 3,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 5,
  },
  service: {
    fontWeight: "bold",
    color: "#E91E63",
    fontSize: 17,
    marginBottom: 6,
  },
  info: { color: "#555", marginBottom: 3, fontSize: 14 },
  statusRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 8,
  },
  statusText: {
    fontWeight: "bold",
    fontSize: 12,
  },
  progressBar: {
    height: 6,
    backgroundColor: "#EEE",
    borderRadius: 10,
    overflow: "hidden",
    marginTop: 8,
  },
  progress: {
    height: "100%",
    borderRadius: 10,
  },
});
