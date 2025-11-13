import { useRouter } from "expo-router";
import React, { useState } from "react";
import { Image, ScrollView, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";

const options = [
  {
    title: "delivery",
    icon: require("../assets/icons/delivery.png"),
  },
  {
    title: "coffee",
    icon: require("../assets/icons/coffee.png"),
  },
  {
    title: "packing",
    icon: require("../assets/icons/packing.png"),
  },
];

export default function Detail() {
  const router = useRouter();
  const [readMore, setReadMore] = useState(false);
  const [size, setSize] = useState<"S" | "M" | "L">("M");

  return (
    <SafeAreaProvider>
      <SafeAreaView className="flex-1 bg-[#F9F9F9]">
        <View className="px-4 pt-4 flex-1">
          {/* Header */}
          <View className="flex-row items-center justify-between mb-4">
            <TouchableOpacity className="p-2" onPress={() => router.back()}>
              <Image
                source={require("../assets/icons/back-chevron.png")}
                className="size-8 object-contain"
              />
            </TouchableOpacity>

            <Text className="text-2xl text-center font-bold">Detail</Text>

            <TouchableOpacity className="p-2">
              <Image
                source={require("../assets/icons/Favourite.png")}
                className="size-8 object-contain"
              />
            </TouchableOpacity>
          </View>

          <ScrollView
            showsVerticalScrollIndicator={false}
            contentContainerStyle={{ paddingBottom: 140, paddingHorizontal: 6 }}
          >
            {/* Image */}
            <View className="mt-4 w-full h-56 rounded-3xl overflow-hidden mb-6">
              <Image
                source={require("../assets/images/mocha.png")}
                className="w-full h-full"
                resizeMode="cover"
              />
            </View>

            {/* Title + icons */}
            <View className="mb-4">
              <Text className="text-2xl font-extrabold text-[#242424]">
                Caffe Mocha
              </Text>

              <View className="flex-row justify-between gap-3">
                <Text className="text-lg text-[#A2A2A2] mt-2">Ice/Hot</Text>
                <View className="flex-row gap-2">
                  {options.map((option) => (
                    <View
                      key={option.title}
                      className="bg-[#efefef] size-[44px] rounded-xl flex items-center justify-center shadow-sm"
                    >
                      <Image
                        source={option.icon}
                        className="size-7 object-contain"
                        resizeMode="contain"
                      />
                    </View>
                  ))}
                </View>
              </View>

              {/* Rating */}
              <View className="flex-row items-center mt-5">
                <Image
                  source={require("../assets/icons/Star.png")}
                  className="w-5 h-5"
                  resizeMode="contain"
                />
                <Text className="ml-2 text-xl font-bold text-black">4.8</Text>
                <Text className="ml-2 text-sm text-[#A3A3A3]">(230)</Text>
              </View>
            </View>

            <View className="border-b border-gray-200 mb-6" />

            {/* Description */}
            <View className="mb-6">
              <Text className="text-xl font-bold mb-3">Description</Text>
              <Text className="text-[#A2A2A2] text-lg leading-7">
                {readMore
                  ? `A cappuccino is an approximately 150 ml (5 oz) beverage, with 25 ml of espresso coffee and 85ml of fresh milk the foamy texture and steamed milk create a delicate balance between strength and creaminess. This blend highlights the chocolate and caramel notes of the espresso while keeping a silky mouthfeel.`
                  : `A cappuccino is an approximately 150 ml (5 oz) beverage, with 25 ml of espresso coffee and 85ml of fresh milk the fo...`}
                <Text
                  className="text-amber-600 font-semibold"
                  onPress={() => setReadMore((v) => !v)}
                >
                  {readMore ? "  Read Less" : "  Read More"}
                </Text>
              </Text>
            </View>

            {/* Size selector */}
            <View className="mb-24">
              <Text className="text-xl font-bold mb-4">Size</Text>
              <View className="flex-row gap-5 justify-between">
                {(["S", "M", "L"] as const).map((s) => {
                  const active = size === s;
                  return (
                    <TouchableOpacity
                      key={s}
                      onPress={() => setSize(s)}
                      className={`flex-1 py-2 border-2 rounded-xl items-center justify-center ${
                        active
                          ? "border-primary bg-[#F9F2ED]"
                          : "bg-white border-[#E3E3E3]"
                      }`}
                    >
                      <Text
                        className={`text-lg font-semibold ${active ? "text-amber-600" : "text-black"}`}
                      >
                        {s}
                      </Text>
                    </TouchableOpacity>
                  );
                })}
              </View>
            </View>
          </ScrollView>
        </View>

        {/* Bottom bar */}
        <View className="absolute left-0 right-0 bottom-0 bg-white px-6 pt-5 pb-14 rounded-t-[20px] gap-8 shadow-lg flex-row items-stretch justify-between">
          <View className="h-full flex justify-evenly">
            <Text className="text-base text-[#9CA3AF]">Price</Text>
            <Text className="text-2xl font-extrabold text-amber-600">
              $ 4.53
            </Text>
          </View>

          <TouchableOpacity
            className="flex-1 items-center bg-primary px-8 py-4 rounded-2xl shadow-sm"
            onPress={() => router.push("/order")}
          >
            <Text className="text-white text-lg font-bold">Buy Now</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    </SafeAreaProvider>
  );
}
