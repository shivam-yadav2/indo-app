import React from "react";
import {
  StyleSheet,
  Text,
  TextInput,
  View,
  TouchableOpacity,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { AntDesign } from "@expo/vector-icons"; // for Google icon
import { Ionicons } from "@expo/vector-icons"; // for Apple icon

const Index = () => {
  return (
    <SafeAreaView className="flex-1 bg-[#181010]">
      <View className="mt-4 p-6 flex justify-center w-full items-center">
        {/* Heading */}
        <Text className="font-bold text-white text-xl">Sign in</Text>

        {/* Email / Phone Input */}
        <TextInput
          className=" text-white text-base w-full mt-8 rounded-xl p-3 bg-[#3B2626] shadow "
          placeholder="Email or phone number"
          placeholderTextColor="#A09C9C"
        />

        {/* Continue Button */}
        <TouchableOpacity className="w-full p-4 bg-[#FF0000] rounded-xl shadow mt-6 ">
          <Text className="text-center text-white font-semibold text-lg">
            Continue
          </Text>
        </TouchableOpacity>

        {/* Or Text */}
        <Text className="text-gray-400 text-sm mt-4">Or</Text>

        {/* Google Button */}
        <TouchableOpacity className="w-full flex flex-row items-center justify-center p-4 bg-[#3B2626] rounded-xl shadow mt-4">
          <AntDesign name="google" size={20} color="white" />
          <Text className="text-white font-medium text-base ml-2">
            Continue with Google
          </Text>
        </TouchableOpacity>

        {/* Apple Button */}
        <TouchableOpacity className="w-full flex flex-row items-center justify-center p-4 bg-[#3B2626] rounded-xl shadow mt-4">
          <Ionicons name="logo-apple" size={22} color="white" />
          <Text className="text-white font-medium text-base ml-2">
            Continue with Apple
          </Text>
        </TouchableOpacity>
      </View>

      {/* Terms Text at Bottom */}
      <View className="absolute bottom-6 w-full px-6">
        <Text className="text-gray-400 text-xs text-center">
          By continuing, you agree to our Terms of Service and Privacy Policy
        </Text>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({});

export default Index;