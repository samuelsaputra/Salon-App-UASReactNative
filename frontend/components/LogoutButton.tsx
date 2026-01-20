import React, { useContext } from "react";
import { Button } from "react-native";
import { AuthContext } from "../context/AuthContext";
import { Ionicons } from "@expo/vector-icons";

const LogoutButton = () => {
  const { logout } = useContext(AuthContext);

  // return <Button title="Logout" color="#E91E63" onPress={logout} />;
  return <Ionicons name="log-out-outline" size={24} onPress={logout} />;
};

export default LogoutButton;
