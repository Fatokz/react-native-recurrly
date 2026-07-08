import { SafeAreaView } from '@/components/SafeAreaView';
import React from 'react';
import { Text, View } from 'react-native';
import { SafeAreaProvider } from "react-native-safe-area-context";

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