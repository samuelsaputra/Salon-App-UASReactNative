import React, { useRef, useEffect, useState } from "react";
import {
  View,
  Text,
  Image,
  StyleSheet,
  TouchableOpacity,
  Animated,
  ScrollView,
} from "react-native";
import { RouteProp } from "@react-navigation/native";
import { RootStackParamList } from "../navigation/AppNavigator";
import ServiceDetailInfo from "../components/ServiceDetailInfo";
import BookingModal from "../components/BookingModal";

type Props = {
  route: RouteProp<RootStackParamList, "ServiceDetail">;
  navigation: any;
};

const ServiceDetailScreen: React.FC<Props> = ({ route }) => {
  const { service } = route.params;
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const [modalVisible, setModalVisible] = useState(false);

  useEffect(() => {
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 600,
      useNativeDriver: true,
    }).start();
  }, [fadeAnim]);

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Animated.View style={{ opacity: fadeAnim }}>
        <Image source={{ uri: service.image_url }} style={styles.image} />

        <View style={styles.header}>
          <Text style={styles.name}>{service.name}</Text>
          <Text style={styles.price}>
            Rp {Number(service.price || 0).toLocaleString()}
          </Text>
        </View>

        <ServiceDetailInfo
          description={service.description}
          duration={`${service.duration_minutes} mins`}
          price={`Rp ${Number(service.price || 0).toLocaleString()}`}
          rating={service.rating ?? 0}
          testimonials={[]} // Default to empty if not in backend yet
        />

        <TouchableOpacity
          style={styles.bookButton}
          onPress={() => setModalVisible(true)}
        >
          <Text style={styles.bookButtonText}>Book Now</Text>
        </TouchableOpacity>

        <BookingModal
          visible={modalVisible}
          onClose={() => setModalVisible(false)}
          serviceId={service.id}
          serviceName={service.name}
        />
      </Animated.View>
    </ScrollView>
  );
};

export default ServiceDetailScreen;

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    backgroundColor: "#FFF8F0",
    paddingBottom: 30,
  },
  image: {
    width: "100%",
    height: 250,
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
  },
  header: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  name: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#E91E63",
  },
  price: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#444",
  },
  bookButton: {
    backgroundColor: "#E91E63",
    paddingVertical: 12,
    margin: 20,
    borderRadius: 10,
    alignItems: "center",
    shadowColor: "#000",
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 3,
  },
  bookButtonText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 16,
  },
});
