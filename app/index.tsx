import { useRouter } from "expo-router";
import React from "react";
import { ImageBackground, Text, TouchableOpacity, View } from "react-native";

export default function EntryScreen() {
  const router = useRouter();

  return (
    <View className="flex-1 bg-black h-screen">
      {/* Make status bar translucent so background covers it */}
      {/* <StatusBar style="light" translucent backgroundColor="transparent" /> */}
      <ImageBackground
        source={require("@/assets/images/coffee-bg.png")}
        resizeMode="cover"
        className="w-full h-[60%] scale-110"
      ></ImageBackground>

      {/* Bottom black container occupying remaining ~25% */}
      <View className="flex-1 bg-black px-6 pb-14 flex border justify-between">
        <View className="justify-end -mt-8 px-6 pb-10 gap-3">
          <Text className="text-white text-[38px] text-center font-display">
            Fall in Love with{`\n`}Coffee in Blissful{`\n`}Delight!
          </Text>
          <Text className="text-[#A2A2A2] text-center text-[16px] leading-6 max-w-[327px] mx-auto">
            Welcome to our cozy coffee corner, where every cup is a delightful
            for you.
          </Text>
        </View>

        <TouchableOpacity
          activeOpacity={0.85}
          className="bg-primary py-5 rounded-2xl items-center"
          onPress={() => router.push("/(home)")}
        >
          <Text className="text-white text-xl font-semibold">Get Started</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}
