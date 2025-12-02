import React, { useEffect, useRef } from 'react';
import { View, Animated, StyleSheet } from 'react-native';
import * as SplashScreen from 'expo-splash-screen';
import { useRouter } from 'expo-router';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function Splash() {
  const router = useRouter();
  const opacity = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    async function start() {
      await SplashScreen.preventAutoHideAsync();

      // Fade in
      Animated.timing(opacity, {
        toValue: 1,
        duration: 1000,
        useNativeDriver: true,
      }).start();

      // Wait 4 seconds then fade out
      setTimeout(async () => {
        Animated.timing(opacity, {
          toValue: 0,
          duration: 1000,
          useNativeDriver: true,
        }).start(async () => {
          await SplashScreen.hideAsync();

          // Check if first time
          const isFirstTime = await AsyncStorage.getItem('alreadyLaunched');
          if (isFirstTime) {
            router.replace('/home'); // go to home
          } else {
            router.replace('/onboarding'); // first time → onboarding
          }
        });
      }, 4000);
    }

    start();
  }, []);

  return (
    <View style={styles.container}>
      <Animated.Image
        source={require('../assets/albashash logo.jpg')}
        style={[styles.logo, { opacity }]}
        resizeMode="contain"
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#fff',
  },
  logo: {
    width: '85%',
    height: undefined,
    aspectRatio: 1,
  },
});
