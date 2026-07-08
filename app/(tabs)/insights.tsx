import { View, Text } from 'react-native'
import React from 'react'
import { styled } from "nativewind";
import { SafeAreaView as RNSafeAreaView, SafeAreaProvider } from "react-native-safe-area-context";
const SafeAreaView = styled(RNSafeAreaView)

const Insights = () => {
  return (
     <SafeAreaProvider>
      <SafeAreaView className="flex-1 p-5 bg-background">
        <View>
          <Text>Insights</Text>
        </View>
      </SafeAreaView>
    </SafeAreaProvider>
  )
}

export default Insights