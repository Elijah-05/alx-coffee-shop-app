import { Tabs } from "expo-router";
import React from "react";
import { Image, View } from "react-native";

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: "#C67C4E",
        headerShown: false,

        tabBarStyle: {
          height: 75,
          paddingBottom: 30,
          paddingTop: 10,
          borderStartStartRadius: 20,
          borderTopEndRadius: 20,
        },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: "Home",
          tabBarShowLabel: false,
          tabBarIcon: ({ color, focused }) => (
            <View>
              <Image
                source={require("../../assets/icons/Home.png")}
                style={{ width: 28, height: 28, tintColor: color }}
              />
              {focused && (
                <View className="mt-2 h-2 w-5 rounded-full mx-auto bg-primary" />
              )}
            </View>
          ),
        }}
      />
      <Tabs.Screen
        name="notification"
        options={{
          title: "Notification",
          tabBarShowLabel: false,
          tabBarIcon: ({ color, focused }) => (
            <View>
              <Image
                source={require("../../assets/icons/Favourite.png")}
                style={{ width: 28, height: 28, tintColor: color }}
              />
              {focused && (
                <View className="mt-2 h-2 w-5 rounded-full mx-auto bg-primary" />
              )}
            </View>
          ),
        }}
      />
      <Tabs.Screen
        name="favourite"
        options={{
          title: "Favourite",
          tabBarShowLabel: false,
          tabBarIcon: ({ color, focused }) => (
            <View>
              <Image
                source={require("../../assets/icons/Cart.png")}
                style={{ width: 28, height: 28, tintColor: color }}
              />
              {focused && (
                <View className="mt-2 h-2 w-5 rounded-full mx-auto bg-primary" />
              )}
            </View>
          ),
        }}
      />
      <Tabs.Screen
        name="cart"
        options={{
          title: "Cart",
          tabBarShowLabel: false,
          tabBarIcon: ({ color, focused }) => (
            <View>
              <Image
                source={require("../../assets/icons/Notification.png")}
                style={{ width: 28, height: 28, tintColor: color }}
              />
              {focused && (
                <View className="mt-2 h-2 w-5 rounded-full mx-auto bg-primary" />
              )}
            </View>
          ),
        }}
      />
    </Tabs>
  );
}
