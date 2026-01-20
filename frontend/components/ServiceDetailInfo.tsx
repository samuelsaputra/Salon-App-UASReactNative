import React, { useEffect, useRef } from "react";
import { View, Text, StyleSheet, Animated } from "react-native";

type Testimonial = {
  user: string;
  comment: string;
};

type Props = {
  description: string;
  duration: string;
  price: string;
  rating: number;
  testimonials: Testimonial[];
};

const ServiceDetailInfo: React.FC<Props> = ({
  description,
  duration,
  price,
  rating,
  testimonials,
}) => {
  const fadeAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 800,
      useNativeDriver: true,
    }).start();
  }, [fadeAnim]);

  return (
    <Animated.View style={[styles.container, { opacity: fadeAnim }]}>
      <Text style={styles.sectionTitle}>Description</Text>
      <Text style={styles.text}>{description}</Text>

      <Text style={styles.sectionTitle}>Duration</Text>
      <Text style={styles.text}>{duration}</Text>

      <Text style={styles.sectionTitle}>Price</Text>
      <Text style={styles.text}>{price}</Text>

      <Text style={styles.sectionTitle}>Rating</Text>
      <Text style={styles.text}>⭐ {Number(rating || 0).toFixed(1)} / 5</Text>

      <Text style={styles.sectionTitle}>Testimonials</Text>
      {testimonials.length > 0 ? (
        testimonials.map((t, index) => (
          <View key={index} style={styles.testimonialBox}>
            <Text style={styles.user}>{t.user}</Text>
            <Text style={styles.comment}>{t.comment}</Text>
          </View>
        ))
      ) : (
        <Text style={styles.text}>No testimonials yet.</Text>
      )}
    </Animated.View>
  );
};

export default ServiceDetailInfo;

const styles = StyleSheet.create({
  container: {
    padding: 16,
    backgroundColor: "#fff",
    borderRadius: 12,
    marginHorizontal: 16,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 3,
  },
  sectionTitle: {
    fontWeight: "bold",
    fontSize: 16,
    marginTop: 10,
    color: "#E91E63",
  },
  text: {
    fontSize: 14,
    color: "#444",
    marginTop: 4,
  },
  testimonialBox: {
    marginTop: 8,
    backgroundColor: "#FFF0F6",
    padding: 8,
    borderRadius: 8,
  },
  user: {
    fontWeight: "bold",
    color: "#E91E63",
  },
  comment: {
    color: "#555",
    fontSize: 13,
    marginTop: 2,
  },
});
