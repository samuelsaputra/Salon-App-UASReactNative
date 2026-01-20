import React from "react";
import { View } from "react-native";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import ServiceListScreen from "../screens/ServiceListScreen";
import MyBookingsScreen from "../screens/MyBookingsScreen";
import { Ionicons } from "@expo/vector-icons";
import LogoutButton from "../components/LogoutButton";

const Tab = createBottomTabNavigator();

const MainTabs = () => {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarIcon: ({ color, size }) => {
          let iconName: keyof typeof Ionicons.glyphMap = "home";

          if (route.name === "ServiceList") iconName = "cut-outline";
          else if (route.name === "MyBookings") iconName = "calendar-outline";

          return <Ionicons name={iconName} size={size} color={color} />;
        },
        tabBarActiveTintColor: "#E91E63",
        tabBarInactiveTintColor: "gray",
        headerShown: true,
      })}
    >
      <Tab.Screen
        name="ServiceList"
        component={ServiceListScreen}
        options={{
          title: "Our Salon Services",
          headerRight: () => (
            <View style={{ paddingRight: 16 }}>
              <LogoutButton />
            </View>
          ),
        }}
      />

      <Tab.Screen
        name="MyBookings"
        component={MyBookingsScreen}
        options={{
          title: "My Bookings",
        }}
      />
    </Tab.Navigator>
  );
};

export default MainTabs;
