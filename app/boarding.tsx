import { router } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import LottieView from 'lottie-react-native';
import React, { useEffect, useRef } from 'react';
import { Dimensions, StyleSheet, View } from 'react-native';

const { width, height } = Dimensions.get('window');

export default function BoardingScreen() {
  const animationRef = useRef<LottieView>(null);

  useEffect(() => {
    // Start the animation
    animationRef.current?.play();

    // Navigate to main app after animation completes (adjust timing as needed)
    const timer = setTimeout(() => {
      router.replace('/(tabs)');
    }, 3000); // 3 seconds - adjust based on your animation length

    return () => clearTimeout(timer);
  }, []);

  return (
    <View style={styles.container}>
      <StatusBar style="light" />
      <LottieView
        ref={animationRef}
        source={require('@/assets/animations/4K_LOCK.json')}
        style={styles.animation}
        autoPlay
        loop={false}
        resizeMode="contain"
        colorFilters={[]}
        renderMode="HARDWARE"
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000000', // Back to black to match lock theme
    justifyContent: 'center',
    alignItems: 'center',
  },
  animation: {
    width: width * 0.8, // 80% of screen width
    height: height * 0.6, // 60% of screen height
  },
});
