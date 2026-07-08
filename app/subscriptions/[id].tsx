import React from 'react';
import { Text, View } from 'react-native';
import { useLocalSearchParams, Link } from 'expo-router';

const SubscriptionDetails = () => {
    const {id} = useLocalSearchParams<{id: string}>();

    return (
        <View>
            <Text>Subscription Details: {id}</Text>
            <Link href="/">Go Back </Link>
        </View>
    )
}

export default SubscriptionDetails 