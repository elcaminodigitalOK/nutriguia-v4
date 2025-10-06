import React, { useEffect, useRef } from 'react';
import { View, Text, StyleSheet, Image, Dimensions, Animated, ImageBackground } from 'react-native';
import { useFonts, Alkatra_700Bold } from '@expo-google-fonts/alkatra';
import { router } from 'expo-router';
import Logo from '../assets/logo1.png';

const { width } = Dimensions.get('window');

export default function SplashScreen() {
  const [fontsLoaded] = useFonts({
    Alkatra_700Bold,
  });

  const animation = useRef(new Animated.Value(0)).current;
  const fadeAnim = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    if (fontsLoaded) {
      Animated.timing(animation, {
        toValue: 1,
        duration: 2000, // 2 seconds for loading bar
        useNativeDriver: false,
      }).start(() => {
        // After loading bar finishes, fade out
        Animated.timing(fadeAnim, {
          toValue: 0,
          duration: 500, // 0.5 seconds fade out
          useNativeDriver: true,
        }).start(() => {
          router.replace('/onboarding/select-guides');
        });
      });
    }
  }, [fontsLoaded]);

  const progressBarWidth = animation.interpolate({
    inputRange: [0, 1],
    outputRange: ['0%', '100%'],
  });

  if (!fontsLoaded) {
    return null; // Or a basic loading view without animations
  }

  return (
    <Animated.View style={{ flex: 1, opacity: fadeAnim }}>
      <ImageBackground
        source={require('../assets/images/fondostart.png')}
        style={styles.container}
        resizeMode="cover"
      >
        <Image source={Logo} style={styles.logo} />
        <Text style={styles.appName}>NutriGuia</Text>
        
        <View style={styles.progressBarContainer}>
          <Animated.View style={[styles.progressBar, { width: progressBarWidth }]} />
        </View>
      </ImageBackground>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  logo: {
    width: width * 0.5,
    height: width * 0.5,
    resizeMode: 'contain',
    marginBottom: 20,
  },
  appName: {
    fontFamily: 'Alkatra_700Bold',
    fontSize: 48,
    color: '#FFFFFF',
    textShadowColor: 'rgba(0, 0, 0, 0.5)',
    textShadowOffset: { width: 2, height: 2 },
    textShadowRadius: 4,
    marginBottom: 30,
  },
  progressBarContainer: {
    width: '70%',
    height: 20,
    backgroundColor: 'transparent',
    borderColor: '#FFC700', // Yellow outline
    borderWidth: 2,
    borderRadius: 10,
    overflow: 'hidden',
  },
  progressBar: {
    height: '100%',
    backgroundColor: '#4ddd00', // Vivid green fill
  },
});
