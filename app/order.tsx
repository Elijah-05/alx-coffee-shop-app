import { useRouter } from "expo-router";
import React, { useState } from "react";
import { Image, ScrollView, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";

export default function Order() {
  const router = useRouter();
  const [method, setMethod] = useState<"deliver" | "pickup">("deliver");
  const [qty, setQty] = useState<number>(1);

  const price = 4.53;
  const deliveryFeeOld = 2.0;
  const deliveryFee = 1.0;

  return (
    <SafeAreaProvider>
      <SafeAreaView className="flex-1 bg-[#F9F9F9]">
        <View className="px-4 pt-4 pb-2">
          {/* Header */}
          <View className="flex-row items-center justify-between mb-4">
            <TouchableOpacity className="p-2" onPress={() => router.back()}>
              <Image
                source={require("@/assets/icons/back-chevron.png")}
                className="size-8 object-contain"
              />
            </TouchableOpacity>

            <Text className="text-2xl text-center font-bold">Order</Text>

            <View style={{ width: 36 }} />
          </View>

          {/* Segmented control */}
          <View className="bg-[#EDEDED] rounded-2xl p-2 flex-row items-center mb-6 shadow-sm">
            <TouchableOpacity
              onPress={() => setMethod("deliver")}
              className={`flex-1 px-4 py-2.5 rounded-2xl items-center ${
                method === "deliver" ? "bg-primary" : ""
              }`}
            >
              <Text
                className={`font-semibold text-lg ${method === "deliver" ? "text-white" : "text-black"}`}
              >
                Deliver
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              onPress={() => setMethod("pickup")}
              className={`flex-1 px-4 py-2.5 rounded-2xl items-center ${
                method === "pickup" ? "bg-primary" : ""
              }`}
            >
              <Text
                className={`text-lg font-semibold ${method === "pickup" ? "text-white" : "text-black"}`}
              >
                Pick Up
              </Text>
            </TouchableOpacity>
          </View>

          <ScrollView
            showsVerticalScrollIndicator={false}
            contentContainerStyle={{ paddingBottom: 180 }}
          >
            {/* Delivery Address */}
            <View className="mb-6">
              <Text className="text-xl font-bold">Delivery Address</Text>
              <Text className="text-lg font-semibold mt-3.5">
                Jl. Kpg Sutoyo
              </Text>
              <Text className="text-sm text-[#A3A3A3] mt-1">
                Kpg. Sutoyo No. 620, Bilzen, Tanjungbalai.
              </Text>

              <View className="flex-row gap-3 mt-4">
                <TouchableOpacity className="px-4 py-2 bg-white rounded-full border border-[#A2A2A2] flex-row items-center">
                  <Image
                    source={require("@/assets/icons/Edit.png")}
                    className="w-4 h-4 mr-2"
                  />
                  <Text className="text-sm">Edit Address</Text>
                </TouchableOpacity>
                <TouchableOpacity className="px-4 py-2 bg-white rounded-full border border-[#A2A2A2] flex-row items-center">
                  <Image
                    source={require("@/assets/icons/Note.png")}
                    className="w-4 h-4 mr-2"
                  />
                  <Text className="text-sm">Add Note</Text>
                </TouchableOpacity>
              </View>
            </View>

            <View className="border-b border-gray-200 mb-4" />

            {/* Cart item */}
            <View className="flex-row items-center justify-between mb-6">
              <View className="flex-row items-center">
                <Image
                  source={require("@/assets/images/mocha.png")}
                  className="w-16 h-16 rounded-md mr-4"
                  resizeMode="cover"
                />
                <View>
                  <Text className="text-lg font-extrabold">Caffe Mocha</Text>
                  <Text className="text-sm text-[#A3A3A3]">Deep Foam</Text>
                </View>
              </View>

              <View className="flex-row items-center">
                <TouchableOpacity
                  onPress={() => setQty(Math.max(1, qty - 1))}
                  className="w-8 h-8 rounded-full bg-white border border-[#F9F2ED] items-center justify-center"
                >
                  <Text className="text-xl">−</Text>
                </TouchableOpacity>
                <Text className="mx-4 text-lg font-semibold">{qty}</Text>
                <TouchableOpacity
                  onPress={() => setQty(qty + 1)}
                  className="w-8 h-8 rounded-full bg-white border border-[#F9F2ED] items-center justify-center"
                >
                  <Text className="text-xl">+</Text>
                </TouchableOpacity>
              </View>
            </View>

            <View className="mb-6">
              <TouchableOpacity className="bg-white rounded-2xl p-4 py-6 border border-[#EDEDED] flex-row items-center justify-between shadow-sm">
                <View className="flex-row items-center">
                  <Image
                    source={require("@/assets/icons/discount.png")}
                    className="w-6 h-6 mr-3"
                  />
                  <Text className="font-semibold">1 Discount is Applies</Text>
                </View>
                <Image
                  source={require("@/assets/icons/chevron-right.png")}
                  className="w-6 h-6 mr-3"
                />
              </TouchableOpacity>
            </View>

            {/* Payment Summary */}
            <View className="mb-6">
              <Text className="text-xl font-bold mb-4">Payment Summary</Text>
              <View className="flex-row items-center justify-between mb-3">
                <Text className="text-base">Price</Text>
                <Text className="text-base font-semibold">
                  $ {(price * qty).toFixed(2)}
                </Text>
              </View>

              <View className="flex-row items-center justify-between mb-3">
                <Text className="text-base">Delivery Fee</Text>
                <View className="flex-row items-center">
                  <Text className="text-base text-gray-400 line-through mr-2">
                    $ {deliveryFeeOld.toFixed(1)}
                  </Text>
                  <Text className="text-base font-semibold">
                    $ {deliveryFee.toFixed(1)}
                  </Text>
                </View>
              </View>
            </View>
          </ScrollView>
        </View>

        {/* Bottom payment method + order button */}
        <View className="absolute left-0 right-0 bottom-0 bg-white px-6 pt-4 pb-8 rounded-t-3xl shadow-lg">
          <View className="flex-row items-center justify-between mb-4">
            <View className="flex-row items-center">
              <Image
                source={require("@/assets/icons/Wallet.png")}
                className="w-6 h-6 mr-3"
              />
              <View>
                <Text className="font-semibold">Cash/Wallet</Text>
                <Text className="text-amber-600 font-bold">
                  $ {(price * qty + deliveryFee).toFixed(2)}
                </Text>
              </View>
            </View>
            <Image
              source={require("@/assets/icons/chevron-down.png")}
              className="size-7 mr-2"
            />
          </View>

          <TouchableOpacity
            className="bg-primary py-4 rounded-2xl items-center"
            onPress={() => router.push("/delivery")}
          >
            <Text className="text-white text-lg font-bold">Order</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    </SafeAreaProvider>
  );
}
