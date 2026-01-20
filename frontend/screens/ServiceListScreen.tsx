import React, { useContext, useEffect, useState } from "react";
import {
  View,
  FlatList,
  StyleSheet,
  Image,
  Text,
  TouchableOpacity,
  ActivityIndicator,
} from "react-native";
import api from "../api/axios";

type Service = {
  id: number;
  name: string;
  image_url: string;
  duration_minutes: number;
  price: number;
  price_formatted?: string;
  description: string;
  rating: number;
};

const ServiceListScreen = ({ navigation }: any) => {
  const [services, setServices] = useState<Service[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchServices = async () => {
    try {
      setLoading(true);
      const res = await api.get("/services");
      if (res.data.success) {
        setServices(res.data.data);
      }
    } catch (err: any) {
      setError("Failed to load services. Please try again.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchServices();
  }, []);

  const renderItem = ({ item }: any) => (
    <View style={styles.card}>
      <Image source={{ uri: item.image_url }} style={styles.image} />
      <Text style={styles.name}>{item.name}</Text>
      <Text style={styles.detail}>⏱ {item.duration_minutes} mins</Text>
      <Text style={styles.detail}>💰 Rp {Number(item.price).toLocaleString()}</Text>
      <TouchableOpacity
        style={styles.button}
        onPress={() => navigation.navigate("ServiceDetail", { service: item })}
      >
        <Text style={styles.buttonText}>Book</Text>
      </TouchableOpacity>
    </View>
  );

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#E91E63" />
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.center}>
        <Text style={styles.errorText}>{error}</Text>
        <TouchableOpacity style={styles.retryButton} onPress={fetchServices}>
          <Text style={styles.retryText}>Retry</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <FlatList
        data={services}
        renderItem={renderItem}
        keyExtractor={(item) => item.id.toString()}
        numColumns={2}
        columnWrapperStyle={{ justifyContent: "space-between" }}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
};

export default ServiceListScreen;

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#FFF8F0", padding: 10 },
  center: { flex: 1, justifyContent: "center", alignItems: "center" },
  card: {
    backgroundColor: "#fff",
    borderRadius: 16,
    marginBottom: 12,
    padding: 10,
    flex: 0.48,
    elevation: 3,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 5,
  },
  image: { width: "100%", height: 120, borderRadius: 8 },
  name: { fontSize: 16, fontWeight: "bold", marginTop: 8 },
  detail: { fontSize: 12, color: "#777" },
  button: {
    backgroundColor: "#E91E63",
    paddingVertical: 6,
    borderRadius: 6,
    marginTop: 8,
  },
  buttonText: { color: "#fff", textAlign: "center", fontWeight: "bold" },
  errorText: { color: "red", marginBottom: 10 },
  retryButton: { backgroundColor: "#E91E63", padding: 10, borderRadius: 6 },
  retryText: { color: "#fff", fontWeight: "bold" },
});
