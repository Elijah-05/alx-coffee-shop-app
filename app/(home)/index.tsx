import React, { useState } from "react";
import { ScrollView, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";
import CoffeeCard from "../components/CoffeeCard";
import HomeHeader from "../components/HomeHeader";

const sampleData = [
  {
    id: 1,
    title: "Caffe Mocha",
    subtitle: "Deep Foam",
    price: 4.53,
    image: require("@/assets/images/mocha.png"),
  },
  {
    id: 2,
    title: "Flat White",
    subtitle: "Espresso",
    price: 3.53,
    image: require("@/assets/images/flat-white.png"),
  },
  {
    id: 3,
    title: "Cappuccino",
    subtitle: "Velvet",
    price: 4.0,
    image: require("@/assets/images/cappuccino.png"),
  },
  {
    id: 4,
    title: "Americano",
    subtitle: "Classic",
    price: 2.8,
    image: require("@/assets/images/americano.png"),
  },
];

const filters = [
  "All Coffee",
  "Machiato",
  "Latte",
  "Americano",
  "Sprice",
  "Abol",
  "Spresso",
];

export default function HomeScreen() {
  const [currentFilter, setCurrentFilter] = useState("ALL COFFEE");

  return (
    <SafeAreaProvider>
      <SafeAreaView className="flex-1 bg-[#F9F9F9]">
        <View className="flex-1">
          <HomeHeader />

          <ScrollView className="mt-16 flex-1">
            <View className="px-4 pt-4">
              {/* Categories */}
              <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
                className="mb-4"
              >
                <View className="flex-row gap-4">
                  {filters.map((item, index) => (
                    <TouchableOpacity
                      key={index}
                      className={`${currentFilter === item.toUpperCase() ? "bg-primary" : "bg-[#EDEDED59]"} px-4 py-2 rounded-lg`}
                      onPress={() => setCurrentFilter(item.toUpperCase())}
                    >
                      <Text
                        className={`${currentFilter === item.toUpperCase() ? "text-white font-bold" : " text-[#313131]"}`}
                      >
                        {item}
                      </Text>
                    </TouchableOpacity>
                  ))}
                </View>
              </ScrollView>

              {/* Grid of cards */}
              <View className="flex-row flex-wrap -mx-2 mb-20">
                {sampleData.map((item) => (
                  <CoffeeCard
                    key={item.id}
                    title={item.title}
                    subtitle={item.subtitle}
                    price={item.price}
                    image={item.image}
                  />
                ))}
              </View>
            </View>
          </ScrollView>
        </View>
      </SafeAreaView>
    </SafeAreaProvider>
  );
}
