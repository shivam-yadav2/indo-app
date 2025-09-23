import { View, Text, TouchableOpacity, ImageBackground } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import OnboardingSlider from "@/src/components/OnboardingSlider";
import { Link } from "expo-router";

export default function index() {
  return (
    <SafeAreaView className="flex-1 bg-[#181010] justify-between">
      {/* Top Content */}
      <View>
        {/* Background Image */}
        <ImageBackground
          source={{
            uri: "https://lh3.googleusercontent.com/aida-public/AB6AXuDIa7RK2RSv0E0Su8XmI9D2Vb1tQtfuUZupOuYMr8gIaefZ_WcPhEv1aiMx_8tUHnH6Vw8M4nuXEw3jRywboH6dkUnRB4IUrAoxc-F4AUZfAV0zvskBLNVP7X4jnO9c02G3cwB4arjQKQbcBg8vHHkNIdL-0H3G6m7KRBAGZhZJYf_F-LnClgEh2_08nlPUdPiTfI1cm3KUGSasdtGF3kwV5TaMNTksI3XVw7R2MRu8KQoxE5ubwE_a3eWWBPTOJhDMObA1ywz1fg",
          }}
          className="w-full min-h-80 rounded-xl justify-end"
          resizeMode="cover"
        />
        {/* <OnboardingSlider /> */}

        {/* Title */}
        <Text className="text-white text-[28px] font-bold leading-tight text-center px-4 pt-5 pb-3">
          Stream the best entertainment
        </Text>

        {/* Subtitle */}
        <Text className="text-white text-base font-normal leading-normal text-center px-4 pt-1 pb-3">
          Watch award-winning shows, movies, live sports, and more.
        </Text>
      </View>

      {/* Bottom Content */}
      <View>
        {/* Dots */}
        {/* <View className="flex flex-row items-center justify-center gap-3 py-5">
          <View className="h-2 w-2 rounded-full bg-white" />
          <View className="h-2 w-2 rounded-full bg-[#563939]" />
          <View className="h-2 w-2 rounded-full bg-[#563939]" />
          <View className="h-2 w-2 rounded-full bg-[#563939]" />
        </View> */}

        {/* Button */}
        <Link href="/login" className="w-full ">
          <View className="px-4 py-3 w-full flex-1 justify-start">
            <TouchableOpacity className="flex-1 h-12 rounded-xl bg-[#ff0000] items-center py-3 justify-center">
              <Text className="text-white text-base font-bold tracking-[0.015em]">
                Continue
              </Text>
            </TouchableOpacity>
          </View>
        </Link>

        <View className="h-5 bg-[#181010]" />
      </View>
    </SafeAreaView>
  );
}
