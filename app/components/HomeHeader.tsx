import React from "react";
import {
  Image,
  ImageBackground,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

type Props = {
  location?: string;
};

export default function HomeHeader({
  location = "Bilzen, Tanjungbalai",
}: Props) {
  return (
    <View className="bg-[#111111] px-4 pt-6 mb-6">
      <Text className="text-sm text-slate-400">Location</Text>
      <View className="flex-row items-center justify-between mt-1 mb-4">
        <Text className="text-lg text-white font-bold">{location}</Text>
      </View>

      <View className="flex-row -mb-8 mt-4 max-w-[min(400px_90vw)] mx-auto items-center gap-3">
        <View className="relative flex-1 flex bg-[#2A2A2A] overflow-hidden rounded-2xl px-4 py-2">
          <View className="absolute left-4 bottom-1/2 -mb-px">
            <Image
              source={require("../../assets/icons/search.png")}
              className="size-6 z-10 object-contain"
            />
          </View>
          <TextInput
            placeholder="Search coffee"
            placeholderTextColor="#9ca3af"
            className="text-slate-200 pl-8"
          />
        </View>
        <TouchableOpacity className="bg-primary rounded-2xl size-[52px] flex items-center justify-center">
          <View>
            <Image
              source={require("../../assets/icons/menu.png")}
              className="size-7"
            />
          </View>
        </TouchableOpacity>
      </View>
      {/* Promo card */}
      <View className="relative bottom-0 translate-y-1/2 bg-amber-200 rounded-2xl max-w-[min(400px_90vw)] mx-auto h-36 overflow-hidden flex-row items-center">
        <View className="absolute left-4 top-4 z-50 bg-[#BBBBBB] rounded-md px-3 py-1">
          <Text className="text-sm font-semibold text-white">Promo</Text>
        </View>
        <ImageBackground
          source={require("../../assets/images/promo-1.png")}
          className="w-full h-full"
          resizeMode="cover"
        />
      </View>
    </View>
  );
}
