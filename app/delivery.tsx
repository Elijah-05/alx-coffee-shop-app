import { useRouter } from "expo-router";
import React from "react";
import {
  Image,
  ImageBackground,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";

export default function Delivery() {
  const router = useRouter();

  return (
    <SafeAreaProvider>
      <SafeAreaView className="flex-1 bg-white">
        {/* Map area (using an image as a placeholder) */}
        <View className="relative flex-1">
          <ImageBackground
            source={require("../assets/images/map.png")}
            className="w-full h-full"
            resizeMode="cover"
          />

          <View className="absolute top-6 left-6 right-6 flex-row justify-between items-center">
            {/* Back button */}
            <TouchableOpacity
              className="p-3 bg-[#EDEDED] rounded-xl"
              onPress={() => router.back()}
            >
              <Image
                source={require("@/assets/icons/back-chevron.png")}
                className="size-8 object-contain"
              />
            </TouchableOpacity>
            <TouchableOpacity
              className="p-3 bg-[#EDEDED] rounded-xl"
            >
              <Image
                source={require("@/assets/icons/gps.png")}
                className="size-8 object-contain"
              />
            </TouchableOpacity>
          </View>
        </View>

        {/* Bottom sheet */}
        <View className="absolute left-0 right-0 bottom-0 bg-white rounded-t-3xl p-6 pb-10">
          <View className="w-full items-center">
            <View className="w-16 h-[6px] rounded-full bg-[#E3E3E3] mb-4" />
          </View>

          <Text className="text-2xl font-extrabold text-center">
            10 minutes left
          </Text>
          <Text className="text-center text-gray-400 mt-1">
            Delivery to{" "}
            <Text className="font-semibold text-black">Jl. Kpg Sutoyo</Text>
          </Text>

          {/* progress bars */}
          <View className="flex-row justify-between items-center mt-6 px-4">
            <View className="h-1.5 rounded-full bg-emerald-400 flex-1 mx-1" />
            <View className="h-1.5 rounded-full bg-emerald-400 flex-1 mx-1" />
            <View className="h-1.5 rounded-full bg-emerald-400 flex-1 mx-1" />
            <View className="h-1.5 rounded-full bg-gray-200 flex-1 mx-1" />
          </View>

          {/* Delivered card */}
          <View className="">
            <View className="flex-row items-center bg-white rounded-xl px-4 py-3 border border-gray-100 shadow-sm my-6">
              <View className="bg-white rounded-lg p-3 border border-gray-100 mr-4">
                <Image
                  source={require("../assets/icons/delivery.png")}
                  className="size-8"
                />
              </View>
              <View className="flex-1">
                <Text className="font-semibold text-lg">
                  Delivered your order
                </Text>
                <Text className="text-gray-400 mt-1">
                  We will deliver your goods to you in the shortest possible
                  time.
                </Text>
              </View>
            </View>
          </View>

          {/* Courier */}
          <View className="flex-row items-center justify-between">
            <View className="flex-row items-center">
              <Image
                source={require("../assets/images/profile.png")}
                className="w-16 h-16 rounded-2xl mr-4"
                resizeMode="cover"
              />
              <View>
                <Text className="font-semibold text-lg leading-none">
                  Brooklyn Simmons
                </Text>
                <Text className="text-gray-400">Personal Courier</Text>
              </View>
            </View>

            <TouchableOpacity className="rounded-xl border border-[#E3E3E3] p-3 items-center justify-center">
              <Image
                source={require("../assets/icons/phone-call.png")}
                className="size-6 object-contain"
              />
            </TouchableOpacity>
          </View>
        </View>
      </SafeAreaView>
    </SafeAreaProvider>
  );
}
