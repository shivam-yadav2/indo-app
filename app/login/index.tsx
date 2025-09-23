import React from "react";
import {
  StyleSheet,
  Text,
  TextInput,
  View,
  TouchableOpacity,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const Index = () => {
  return (
    <SafeAreaView className="flex-1 bg-[#181010] justify-between">
      <View className="mt-4 p-2 flex justify-center w-full items-center">
        <Text className="font-bold text-white text-xl">Sign In</Text>
        <TextInput
          className=" text-white text-xl w-full mt-8 rounded-xl p-3 bg-[#3B2626] shadow "
          placeholder="Enter Your Email"
        />
        <TextInput
          className=" text-white text-xl w-full mt-4 rounded-xl p-3 bg-[#3B2626] shadow "
          placeholder="Enter Your Password"
          secureTextEntry={true}
        />
        <TouchableOpacity className="w-full p-4 bg-[#FF0000] rounded-2xl shadow mt-8 ">
          <Text className="text-center text-white font-semibold text-lg">
            Continue
          </Text>
        </TouchableOpacity>
      <View className="flex flex-row w-full  justify-center space-x-4 mt-3">
      </View>
        <Text className="text-gray-300 text-xl mt-3">Or</Text>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({});

export default Index;
