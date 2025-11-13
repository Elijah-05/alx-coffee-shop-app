import { useRouter } from "expo-router";
import React from "react";
import { Image, Text, TouchableOpacity, View } from "react-native";

type Props = {
  title: string;
  subtitle?: string;
  price: string | number;
  image: any;
};

export default function CoffeeCard({ title, subtitle, price, image }: Props) {
  const router = useRouter();

  return (
    <TouchableOpacity
      className="w-1/2 p-2"
      onPress={() => router.push("/detail")}
    >
      <View className="bg-white rounded-2xl overflow-hidden shadow-md p-4">
        <View className="relative h-[128px] w-full rounded-xl overflow-hidden">
          <Image
            source={image}
            className="h-full w-full object-cover"
            resizeMode="cover"
          />
          <View className="absolute top-2 right-4 flex-row gap-2 items-center">
            <Image
              source={require("@/assets/icons/Star.png")}
              className="size-3.5"
            />
            <Text className="text-white text-sm">4.8</Text>
          </View>
        </View>

        <View className="pl-1 pt-4">
          <Text className="leading-none text-xl font-extrabold text-[#242424]">
            {title}
          </Text>
          {subtitle ? (
            <Text className="text-sm text-[#A2A2A2] mt-1">{subtitle}</Text>
          ) : null}

          <View className="flex-row items-center justify-between mt-2 mb-1">
            <Text className="text-2xl font-bold">${price}</Text>
            <TouchableOpacity className="bg-primary rounded-xl size-10 p-3 flex items-center justify-center">
              <View>
                <Image
                  source={require("@/assets/icons/plus.png")}
                  className=" object-contain"
                />
              </View>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );
}
