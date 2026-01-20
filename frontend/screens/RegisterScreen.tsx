import React, { useState, useContext } from "react";
import {
  View,
  Text,
  TextInput,
  Button,
  StyleSheet,
  ScrollView,
  Alert,
} from "react-native";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { RootStackParamList } from "../navigation/AppNavigator";
import { AuthContext } from "../context/AuthContext";

type Props = NativeStackScreenProps<RootStackParamList, "Register">;

export default function RegisterScreen({ navigation }: Props) {
  const { register } = useContext(AuthContext);

  const [form, setForm] = useState({
    fullname: "",
    phone: "",
    email: "",
    password: "",
    confpassword: "",
  });

  const [errors, setErrors] = useState({
    fullname: "",
    phone: "",
    email: "",
    password: "",
    confpassword: "",
  });

  const handleChange = (key: string, value: string) => {
    setForm({ ...form, [key]: value });
    setErrors({ ...errors, [key]: "" }); // clear error when typing
  };

  const validateEmail = (email: string) => {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email);
  };

  const validatePassword = (password: string) => {
    return password.length >= 6; // minimum 6 characters
  };

  const handleRegister = async () => {
    let valid = true;
    let newErrors = { ...errors };

    // Check required fields
    Object.entries(form).forEach(([key, value]) => {
      if (!value.trim()) {
        newErrors[key as keyof typeof errors] = "This field is required";
        valid = false;
      }
    });

    // Specific validations
    if (form.email && !validateEmail(form.email)) {
      newErrors.email = "Please enter a valid email address";
      valid = false;
    }

    if (form.password && !validatePassword(form.password)) {
      newErrors.password = "Password must be at least 6 characters";
      valid = false;
    }

    if (form.confpassword && form.password !== form.confpassword) {
      newErrors.confpassword = "Passwords do not match";
      valid = false;
    }

    setErrors(newErrors);

    if (!valid) return;

    const result = await register({
      fullname: form.fullname,
      phone: form.phone,
      email: form.email,
      password: form.password,
    });

    if (result.success) {
      Alert.alert("Success", result.message || "Account created successfully!");
      navigation.navigate("Login");
    } else {
      Alert.alert("Error", result.message || "Registration failed");
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Register a new account</Text>

      <TextInput
        placeholder="Full Name"
        style={styles.input}
        value={form.fullname}
        onChangeText={(val) => handleChange("fullname", val)}
      />
      {errors.fullname ? (
        <Text style={styles.error}>{errors.fullname}</Text>
      ) : null}

      <TextInput
        placeholder="Phone"
        style={styles.input}
        keyboardType="phone-pad"
        value={form.phone}
        onChangeText={(val) => handleChange("phone", val)}
      />
      {errors.phone ? <Text style={styles.error}>{errors.phone}</Text> : null}

      <TextInput
        placeholder="Email"
        style={styles.input}
        keyboardType="email-address"
        value={form.email}
        onChangeText={(val) => handleChange("email", val)}
      />
      {errors.email ? <Text style={styles.error}>{errors.email}</Text> : null}

      <TextInput
        placeholder="Password"
        secureTextEntry
        style={styles.input}
        value={form.password}
        onChangeText={(val) => handleChange("password", val)}
      />
      {errors.password ? (
        <Text style={styles.error}>{errors.password}</Text>
      ) : null}

      <TextInput
        placeholder="Confirm Password"
        secureTextEntry
        style={styles.input}
        value={form.confpassword}
        onChangeText={(val) => handleChange("confpassword", val)}
      />
      {errors.confpassword ? (
        <Text style={styles.error}>{errors.confpassword}</Text>
      ) : null}

      <Button title="Register" onPress={handleRegister} color="#E91E63" />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    backgroundColor: "#FFF8F0",
    justifyContent: "center",
    padding: 20,
  },
  title: { fontSize: 24, textAlign: "center", marginBottom: 20 },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    padding: 10,
    marginBottom: 12,
    borderRadius: 6,
  },
  error: {
    color: "red",
    fontSize: 13,
    marginBottom: 8,
    marginLeft: 4,
  },
  link: {
    marginTop: 10,
    color: "blue",
    textAlign: "center",
  },
});
