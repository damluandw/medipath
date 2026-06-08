import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, SafeAreaView, Dimensions } from 'react-native';
import { useRouter } from 'expo-router';
import { FontAwesome5, MaterialCommunityIcons, FontAwesome } from '@expo/vector-icons';
import Svg, { Path } from 'react-native-svg';

const { width, height } = Dimensions.get('window');

// Google SVG icon
const GoogleIcon = () => (
  <Svg width="24" height="24" viewBox="0 0 48 48">
    <Path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"/>
    <Path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"/>
    <Path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"/>
    <Path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"/>
    <Path fill="none" d="M0 0h48v48H0z"/>
  </Svg>
);

export default function LoginScreen() {
  const router = useRouter();

  return (
    <SafeAreaView style={styles.container}>
      {/* Background Sparkles */}
      <View style={styles.sparkle1}><FontAwesome name="star" size={16} color="#fff" /></View>
      <View style={styles.sparkle2}><FontAwesome name="star" size={24} color="#fff" /></View>

      {/* Top Logo */}
      <View style={styles.logoContainer}>
        <Text style={styles.logoText}>NAVIS</Text>
        <View style={styles.logoBadge}>
          <FontAwesome name="star" size={20} color="#a184b9" />
        </View>
      </View>

      {/* Mascot Background */}
      <View style={styles.mascotContainer} pointerEvents="none">
        <View style={styles.mascot}>
          {/* Ears */}
          <View style={[styles.ear, styles.leftEar]} />
          <View style={[styles.ear, styles.rightEar]} />

          {/* Head/Body */}
          <View style={styles.body}>
            {/* Eyes */}
            <View style={styles.eyesContainer}>
              <View style={styles.eye}>
                <FontAwesome name="star" size={40} color="#e5f1ec" />
              </View>
              <View style={styles.eye}>
                <FontAwesome name="star" size={40} color="#e5f1ec" />
              </View>
            </View>

            {/* Nose */}
            <View style={styles.nose} />

            {/* Cheeks */}
            <View style={[styles.cheek, styles.leftCheek]} />
            <View style={[styles.cheek, styles.rightCheek]} />

            {/* Belly */}
            <View style={styles.belly} />

            {/* Arm lines */}
            <View style={[styles.armLine, styles.leftArmLine]} />
            <View style={[styles.armLine, styles.rightArmLine]} />
            <View style={styles.legLine} />
          </View>
        </View>
      </View>

      {/* Buttons Overlay */}
      <View style={styles.buttonsContainer}>
        <TouchableOpacity style={styles.button} activeOpacity={0.8}>
          <View style={styles.buttonIcon}>
            <FontAwesome5 name="apple" size={24} color="#000" />
          </View>
          <Text style={styles.buttonText}>Đăng ký qua Apple</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.button} activeOpacity={0.8}>
          <View style={styles.buttonIcon}>
            <GoogleIcon />
          </View>
          <Text style={styles.buttonText}>Đăng ký qua Google</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.button} activeOpacity={0.8}>
          <View style={styles.buttonIcon}>
            <FontAwesome5 name="facebook" size={24} color="#1877F2" />
          </View>
          <Text style={styles.buttonText}>Đăng ký qua Facebook</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.button} activeOpacity={0.8} onPress={() => router.push('/login')}>
          <View style={styles.buttonIcon}>
            <MaterialCommunityIcons name="email-outline" size={24} color="#000" />
          </View>
          <Text style={styles.buttonText}>Đăng ký qua Mail</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#e5f1ec', // Light mint background
    alignItems: 'center',
  },
  sparkle1: {
    position: 'absolute',
    top: 60,
    right: 80,
    opacity: 0.8,
  },
  sparkle2: {
    position: 'absolute',
    top: 140,
    right: 30,
    opacity: 0.9,
  },
  logoContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 60,
    zIndex: 10,
  },
  logoText: {
    fontSize: 54,
    fontWeight: '900',
    color: '#8ac4cf', // Light teal logo color
    letterSpacing: 2,
    fontFamily: 'System', // Can be customized later
  },
  logoBadge: {
    width: 44,
    height: 44,
    borderRadius: 22,
    borderWidth: 6,
    borderColor: '#8ac4cf',
    backgroundColor: '#e5f1ec',
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: 10,
  },
  mascotContainer: {
    position: 'absolute',
    bottom: -50,
    width: '100%',
    alignItems: 'center',
    zIndex: 1,
  },
  mascot: {
    width: width * 1.1,
    height: height * 0.85,
    alignItems: 'center',
  },
  ear: {
    position: 'absolute',
    top: 50,
    width: 160,
    height: 220,
    backgroundColor: '#8b7eb0', // Muted purple
    borderRadius: 80,
    borderBottomLeftRadius: 0,
    borderBottomRightRadius: 0,
  },
  leftEar: {
    left: width * 0.1,
    transform: [{ rotate: '-15deg' }],
  },
  rightEar: {
    right: width * 0.1,
    transform: [{ rotate: '15deg' }],
  },
  body: {
    position: 'absolute',
    top: 140,
    width: width * 1.05,
    height: height * 0.75,
    backgroundColor: '#95b0ab', // Muted teal/green
    borderTopLeftRadius: 200,
    borderTopRightRadius: 200,
    alignItems: 'center',
    overflow: 'hidden',
  },
  eyesContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: 200,
    marginTop: 80,
  },
  eye: {
    width: 90,
    height: 90,
    backgroundColor: '#382a3c', // Dark purple/black
    borderRadius: 45,
    justifyContent: 'center',
    alignItems: 'center',
  },
  nose: {
    width: 40,
    height: 20,
    backgroundColor: '#382a3c',
    borderRadius: 10,
    marginTop: 10,
  },
  cheek: {
    position: 'absolute',
    width: 60,
    height: 35,
    backgroundColor: '#a184b9',
    borderRadius: 20,
    top: 170,
  },
  leftCheek: {
    left: 40,
    transform: [{ rotate: '-10deg' }],
  },
  rightCheek: {
    right: 40,
    transform: [{ rotate: '10deg' }],
  },
  belly: {
    width: 240,
    height: 400,
    backgroundColor: '#d6e5ef',
    borderTopLeftRadius: 120,
    borderTopRightRadius: 120,
    position: 'absolute',
    bottom: -100,
  },
  armLine: {
    position: 'absolute',
    width: 4,
    height: 350,
    backgroundColor: '#85a09b',
    top: 250,
  },
  leftArmLine: {
    left: 40,
    transform: [{ rotate: '-5deg' }],
  },
  rightArmLine: {
    right: 40,
    transform: [{ rotate: '5deg' }],
  },
  legLine: {
    position: 'absolute',
    width: 4,
    height: 60,
    backgroundColor: '#85a09b',
    bottom: 0,
  },
  buttonsContainer: {
    flex: 1,
    justifyContent: 'flex-end',
    width: '100%',
    paddingHorizontal: 30,
    gap: 16,
    zIndex: 10,
    paddingBottom: 60,
  },
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#ffffff',
    height: 60,
    borderRadius: 30,
    paddingHorizontal: 24,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 5,
  },
  buttonIcon: {
    width: 32,
    alignItems: 'center',
  },
  buttonText: {
    flex: 1,
    textAlign: 'center',
    fontSize: 16,
    fontWeight: '600',
    color: '#000',
    marginRight: 32, // Balance for icon
  },
});
