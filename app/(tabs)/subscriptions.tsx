import { styled } from "nativewind";
import React from 'react';
import { Text, View } from 'react-native';
import { SafeAreaView as RNSafeAreaView, SafeAreaProvider } from "react-native-safe-area-context";
const SafeAreaView = styled(RNSafeAreaView)

const Subscriptions = () => {
  return (
    <SafeAreaProvider>
      <SafeAreaView className="flex-1 p-5 bg-background">
        <View>
          <Text>Subscriptions</Text>
        </View>
      </SafeAreaView>
    </SafeAreaProvider>
  )
}

export default Subscriptions