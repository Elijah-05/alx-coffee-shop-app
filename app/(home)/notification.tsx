import React from "react";
import { Text, View } from "react-native";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";

export default function Detail() {
  return (
    <SafeAreaProvider>
      <SafeAreaView className="flex-1 bg-[#F9F9F9]">
        <View className="flex-1">
          <Text>Notifications Screen</Text>
        </View>
      </SafeAreaView>
    </SafeAreaProvider>
  );
}
