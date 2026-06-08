import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Dimensions, SafeAreaView } from 'react-native';
import { FontAwesome5, Ionicons } from '@expo/vector-icons';
import { Stack } from 'expo-router';

const { width, height } = Dimensions.get('window');

export default function StartScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <Stack.Screen options={{ headerShown: false }} />
      
      {/* Background Decorative Elements */}
      <View style={[styles.bgCircle, { top: -20, left: -40, width: 140, height: 140 }]} />
      <View style={[styles.bgCircle, { top: 60, right: -40, width: 120, height: 120 }]} />
      
      <View style={[styles.bgIconBox, { top: 60, left: 40, transform: [{ rotate: '-15deg' }] }]}>
        <FontAwesome5 name="code" size={24} color="#fff" />
      </View>
      <View style={[styles.bgIconBox, { top: 20, right: 20, backgroundColor: '#8b7eb0', transform: [{ rotate: '15deg' }] }]}>
        <FontAwesome5 name="mobile-alt" size={24} color="#fff" />
      </View>
      
      <Ionicons name="cloud" size={70} color="#a2beba" style={{ position: 'absolute', top: 100, left: width / 2 - 35 }} />
      <FontAwesome5 name="cog" size={50} color="#8b7eb0" style={{ position: 'absolute', top: 200, right: -20 }} />

      <View style={styles.sparkle1}><FontAwesome5 name="star" solid size={16} color="#c5d8d3" /></View>
      <View style={styles.sparkle2}><FontAwesome5 name="star" solid size={24} color="#e5f1ec" /></View>

      {/* Mascot */}
      <View style={styles.mascotContainer} pointerEvents="none">
        
        {/* Ears */}
        <View style={[styles.ear, styles.leftEar]} />
        <View style={[styles.ear, styles.rightEar]} />

        {/* Head/Body */}
        <View style={styles.body}>
          
          {/* Hands */}
          <View style={[styles.hand, styles.leftHand]} />
          <View style={[styles.hand, styles.rightHand]} />

          {/* Glasses Strings */}
          <View style={[styles.glassesString, { left: 10, transform: [{ rotate: '15deg' }] }]} />
          <View style={[styles.glassesString, { right: 10, transform: [{ rotate: '-15deg' }] }]} />

          {/* Glasses and Eyes */}
          <View style={styles.glassesContainer}>
            <View style={styles.lens}>
               <View style={styles.eyeInner}>
                 <FontAwesome5 name="star" solid size={24} color="#e5f1ec" />
               </View>
            </View>
            <View style={styles.bridge} />
            <View style={styles.lens}>
               <View style={styles.eyeInner}>
                 <FontAwesome5 name="star" solid size={24} color="#e5f1ec" />
               </View>
            </View>
          </View>

          {/* Nose */}
          <View style={styles.nose} />

          {/* Mouth */}
          <View style={styles.mouth}>
            <View style={styles.tongue} />
          </View>

          {/* Cheeks */}
          <View style={[styles.cheek, styles.leftCheek]} />
          <View style={[styles.cheek, styles.rightCheek]} />

          {/* Bowtie Strings */}
          <View style={[styles.bowtieString, { left: 40, transform: [{ rotate: '5deg' }] }]} />
          <View style={[styles.bowtieString, { right: 40, transform: [{ rotate: '-5deg' }] }]} />

          {/* Bowtie */}
          <View style={styles.bowtieContainer}>
            <View style={styles.bowtieLeft} />
            <View style={styles.bowtieCenter}>
              <View style={styles.bowtieDot} />
              <View style={[styles.bowtieDot, {marginTop: 4}]} />
            </View>
            <View style={styles.bowtieRight} />
          </View>

          {/* Belly */}
          <View style={styles.belly} />

          {/* Legs */}
          <View style={styles.legsContainer}>
            <View style={styles.leg} />
            <View style={styles.leg} />
          </View>

        </View>
      </View>

      {/* Button */}
      <View style={styles.buttonWrapper}>
        <TouchableOpacity style={styles.startButton} activeOpacity={0.9}>
          <Text style={styles.startButtonText}>BẮT ĐẦU</Text>
        </TouchableOpacity>
      </View>

    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#e5f1ec',
    alignItems: 'center',
  },
  bgCircle: {
    position: 'absolute',
    borderRadius: 200,
    backgroundColor: '#c4dbd6',
  },
  bgIconBox: {
    position: 'absolute',
    width: 60,
    height: 60,
    backgroundColor: '#a2beba',
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
  },
  sparkle1: {
    position: 'absolute',
    top: 250,
    left: 30,
  },
  sparkle2: {
    position: 'absolute',
    top: 350,
    right: 40,
  },
  mascotContainer: {
    position: 'absolute',
    bottom: -50,
    width: '100%',
    alignItems: 'center',
    zIndex: 1,
  },
  ear: {
    position: 'absolute',
    top: 0,
    width: 140,
    height: 200,
    backgroundColor: '#8b7eb0', // Muted purple
    borderRadius: 70,
  },
  leftEar: {
    left: width * 0.15,
    transform: [{ rotate: '-20deg' }],
  },
  rightEar: {
    right: width * 0.15,
    transform: [{ rotate: '20deg' }],
  },
  body: {
    marginTop: 80,
    width: width * 1.05,
    height: height * 0.65,
    backgroundColor: '#a2c1bc', // Mascot teal
    borderTopLeftRadius: 200,
    borderTopRightRadius: 200,
    alignItems: 'center',
  },
  hand: {
    position: 'absolute',
    top: 150,
    width: 80,
    height: 100,
    backgroundColor: '#a2c1bc',
    borderRadius: 40,
    zIndex: 2,
  },
  leftHand: {
    left: -20,
    transform: [{ rotate: '30deg' }],
  },
  rightHand: {
    right: -20,
    transform: [{ rotate: '-30deg' }],
  },
  glassesString: {
    position: 'absolute',
    top: 130,
    width: 60,
    height: 4,
    backgroundColor: '#382a3c',
  },
  glassesContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 60,
    zIndex: 3,
  },
  lens: {
    width: 90,
    height: 90,
    borderRadius: 45,
    backgroundColor: '#fff',
    borderWidth: 6,
    borderColor: '#382a3c',
    justifyContent: 'center',
    alignItems: 'center',
  },
  bridge: {
    width: 15,
    height: 6,
    backgroundColor: '#382a3c',
  },
  eyeInner: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: '#382a3c',
    justifyContent: 'center',
    alignItems: 'center',
  },
  nose: {
    width: 30,
    height: 15,
    backgroundColor: '#382a3c',
    borderRadius: 8,
    marginTop: 10,
    zIndex: 3,
  },
  mouth: {
    width: 50,
    height: 30,
    backgroundColor: '#382a3c',
    borderBottomLeftRadius: 25,
    borderBottomRightRadius: 25,
    marginTop: 5,
    overflow: 'hidden',
    alignItems: 'center',
    justifyContent: 'flex-end',
    zIndex: 3,
  },
  tongue: {
    width: 30,
    height: 15,
    backgroundColor: '#df869a',
    borderTopLeftRadius: 15,
    borderTopRightRadius: 15,
  },
  cheek: {
    position: 'absolute',
    width: 50,
    height: 30,
    backgroundColor: '#8b7eb0',
    borderRadius: 15,
    top: 170,
  },
  leftCheek: {
    left: 60,
    transform: [{ rotate: '-10deg' }],
  },
  rightCheek: {
    right: 60,
    transform: [{ rotate: '10deg' }],
  },
  bowtieString: {
    position: 'absolute',
    top: 245,
    width: 120,
    height: 8,
    backgroundColor: '#6eb6dc',
    borderRadius: 4,
  },
  bowtieContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 20,
    zIndex: 4,
  },
  bowtieCenter: {
    width: 30,
    height: 24,
    backgroundColor: '#579ec7',
    borderRadius: 10,
    zIndex: 5,
    justifyContent: 'center',
    alignItems: 'center',
  },
  bowtieDot: {
    width: 4,
    height: 4,
    borderRadius: 2,
    backgroundColor: '#4080a6',
  },
  bowtieLeft: {
    width: 0,
    height: 0,
    borderTopWidth: 20,
    borderBottomWidth: 20,
    borderRightWidth: 40,
    borderStyle: 'solid',
    backgroundColor: 'transparent',
    borderTopColor: 'transparent',
    borderBottomColor: 'transparent',
    borderRightColor: '#6eb6dc',
    marginRight: -10,
    borderRadius: 4,
  },
  bowtieRight: {
    width: 0,
    height: 0,
    borderTopWidth: 20,
    borderBottomWidth: 20,
    borderLeftWidth: 40,
    borderStyle: 'solid',
    backgroundColor: 'transparent',
    borderTopColor: 'transparent',
    borderBottomColor: 'transparent',
    borderLeftColor: '#6eb6dc',
    marginLeft: -10,
    borderRadius: 4,
  },
  belly: {
    width: 200,
    height: 300,
    backgroundColor: '#e5f1ec',
    borderTopLeftRadius: 100,
    borderTopRightRadius: 100,
    marginTop: 20,
  },
  legsContainer: {
    flexDirection: 'row',
    position: 'absolute',
    bottom: 50,
    width: 220,
    justifyContent: 'space-between',
    zIndex: -1, // behind the button
  },
  leg: {
    width: 100,
    height: 80,
    backgroundColor: '#a2c1bc',
    borderBottomLeftRadius: 40,
    borderBottomRightRadius: 40,
  },
  buttonWrapper: {
    position: 'absolute',
    bottom: 80,
    width: '100%',
    paddingHorizontal: 20,
    zIndex: 10,
  },
  startButton: {
    backgroundColor: '#72bec0',
    height: 120,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 5,
  },
  startButtonText: {
    color: '#fff',
    fontSize: 40,
    fontWeight: '900',
    letterSpacing: 2,
  },
});
