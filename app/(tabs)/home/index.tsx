import React from "react";
import {
  ScrollView,
  View,
  Text,
  Image,
  TouchableOpacity,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";

const Index = () => {
  return (
    <SafeAreaView className="flex-1 bg-[#181010]">
      {/* Top Bar */}
      <View className="flex-row justify-between items-center px-4 mt-2">
        <Ionicons name="person-circle-outline" size={28} color="white" />
        <Ionicons name="settings-outline" size={24} color="white" />
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Featured Banner */}
        <View className="px-4 mt-4">
          <Image
            source={{ uri: "https://via.placeholder.com/300x180" }}
            className="w-full h-60 rounded-lg"
          />
          <Text className="text-white font-bold text-2xl mt-3">
            The Last Frontier
          </Text>
          <Text className="text-gray-300 text-sm mt-1">
            A gripping tale of survival and courage in the face of adversity.
            Watch now.
          </Text>
          {/* Red underline */}
          <View className="h-1 w-16 bg-red-600 rounded mt-2" />
        </View>

        {/* Section Component */}
        <Section title="Movies" />
        <Section title="Series" />
        <Section title="Sports" />
        <Section title="Kids" />
        <Section title="Originals" />
      </ScrollView>

      {/* Bottom Navigation */}
      <View className="flex-row justify-between items-center px-8 py-3 border-t border-gray-700 bg-[#181010]">
        <NavItem icon="home" label="Home" active />
        <NavItem icon="search" label="Search" />
        <NavItem icon="download-outline" label="Downloads" />
        <NavItem icon="person-outline" label="Profile" />
      </View>
    </SafeAreaView>
  );
};

/* Section Component */
const Section = ({ title }) => (
  <View className="mt-6">
    <Text className="text-white text-lg font-semibold px-4 mb-3">{title}</Text>
    <ScrollView horizontal showsHorizontalScrollIndicator={false} className="px-2">
      {[1, 2, 3, 4].map((item, i) => (
        <View key={i} className="mr-3">
          <Image
            source={{ uri: "https://via.placeholder.com/120x160" }}
            className="w-32 h-44 rounded-lg"
          />
          <Text className="text-white text-sm mt-1 w-32">
            {title} {i + 1}
          </Text>
        </View>
      ))}
    </ScrollView>
  </View>
);

/* Bottom Nav Item */
const NavItem = ({ icon, label, active }) => (
  <TouchableOpacity className="items-center">
    <Ionicons
      name={icon}
      size={22}
      color={active ? "white" : "gray"}
    />
    <Text className={`text-xs mt-1 ${active ? "text-white" : "text-gray-400"}`}>
      {label}
    </Text>
  </TouchableOpacity>
);

export default Index;