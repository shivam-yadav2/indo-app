import { View, Text, FlatList, Dimensions } from "react-native";
import { useState } from "react";

const { width } = Dimensions.get("window");

const slides = [
  { id: "1", title: "Stream the best entertainment" },
  { id: "2", title: "Made Just For You" },
  { id: "3", title: "Watch Anywhere, Anytime" },
];

export default function Onboarding() {
  const [index, setIndex] = useState(0);

  return (
    <View className="flex-1 bg-[#181010]">
      <FlatList
        data={slides}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        onScroll={(e) => {
          const page = Math.round(e.nativeEvent.contentOffset.x / width);
          setIndex(page);
        }}
        renderItem={({ item }) => (
          <View style={{ width }} className="justify-center items-center">
            <Text className="text-white text-2xl font-bold">{item.title}</Text>
          </View>
        )}
      />

      {/* Dots */}
      <View className="flex-row justify-center gap-2 mb-6">
        {slides.map((_, i) => (
          <View
            key={i}
            className={`h-2 w-2 rounded-full ${
              i === index ? "bg-white" : "bg-gray-600"
            }`}
          />
        ))}
      </View>
    </View>
  );
}