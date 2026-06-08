import React, { useState } from 'react';
import { View, Text, StyleSheet, TextInput, TouchableOpacity, ScrollView, Dimensions, KeyboardAvoidingView, Platform } from 'react-native';
import { FontAwesome5, Ionicons } from '@expo/vector-icons';
import { Stack, useRouter } from 'expo-router';
import Svg, { Path, Circle } from 'react-native-svg';

const { width } = Dimensions.get('window');

// Google SVG icon
const GoogleIcon = () => (
  <Svg width="20" height="20" viewBox="0 0 48 48">
    <Path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"/>
    <Path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"/>
    <Path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"/>
    <Path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"/>
    <Path fill="none" d="M0 0h48v48H0z"/>
  </Svg>
);

export default function LoginEmailScreen() {
  const router = useRouter();
  const [email, setEmail] = useState('ffffffffffffffket@gmail.com');
  const [password, setPassword] = useState('********');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);

  return (
    <KeyboardAvoidingView 
      style={styles.container} 
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <Stack.Screen options={{ headerShown: false }} />
      <ScrollView contentContainerStyle={styles.scrollContent} keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false}>
        
        {/* Header Curve and Background */}
        <View style={styles.headerWrapper}>
          <View style={styles.headerBackground}>
            
            {/* Background Circles */}
            <View style={styles.bgCircle1} />
            <View style={styles.bgCircle2} />
            <View style={styles.bgCircle3} />

            {/* Back Button */}
            <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
              <Ionicons name="chevron-back" size={28} color="#333" />
            </TouchableOpacity>

            {/* Mascot */}
            <View style={styles.mascot}>
              {/* Hands */}
              <View style={[styles.hand, styles.leftHand]} />
              <View style={[styles.hand, styles.rightHand]} />
              
              {/* Body */}
              <View style={styles.body}>
                <View style={styles.belly} />
              </View>

              {/* Head */}
              <View style={styles.head}>
                 {/* Hat */}
                 <View style={styles.hat} />
                 <View style={styles.hatBrim} />
                 
                 {/* Glasses */}
                 <View style={styles.glasses}>
                    <View style={styles.lens}>
                      <FontAwesome5 name="star" solid size={16} color="#e5f1ec" />
                    </View>
                    <View style={styles.bridge} />
                    <View style={styles.lens}>
                      <FontAwesome5 name="star" solid size={16} color="#e5f1ec" />
                    </View>
                 </View>

                 {/* Nose & Mouth */}
                 <View style={styles.nose} />
                 <View style={styles.mouth} />

                 {/* Bowtie */}
                 <View style={styles.bowtie}>
                   <View style={styles.bowtieLeft} />
                   <View style={styles.bowtieCenter} />
                   <View style={styles.bowtieRight} />
                 </View>
              </View>
            </View>

          </View>
        </View>

        {/* Content Section */}
        <View style={styles.content}>
          <Text style={styles.title}>XIN CHÀO</Text>
          <Text style={styles.subtitle}>
            Bạn hãy đăng nhập vào NAVISO để khám phá ứng dụng hỗ trợ người khiếm thị của chúng tôi
          </Text>

          {/* Form */}
          <View style={styles.form}>
            <View style={styles.inputGroup}>
              <Text style={styles.label}>Email</Text>
              <TextInput 
                style={styles.input}
                value={email}
                onChangeText={setEmail}
                placeholder="Nhập email"
                keyboardType="email-address"
                autoCapitalize="none"
                placeholderTextColor="#999"
              />
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.label}>Password</Text>
              <View style={styles.passwordContainer}>
                <TextInput 
                  style={styles.passwordInput}
                  value={password}
                  onChangeText={setPassword}
                  secureTextEntry={!showPassword}
                  placeholder="Nhập mật khẩu"
                  placeholderTextColor="#999"
                />
                <TouchableOpacity onPress={() => setShowPassword(!showPassword)} style={styles.eyeIcon} hitSlop={{top:10,bottom:10,left:10,right:10}}>
                  <Ionicons name={showPassword ? "eye-outline" : "eye-off-outline"} size={20} color="#999" />
                </TouchableOpacity>
              </View>
            </View>

            <View style={styles.optionsRow}>
              <TouchableOpacity style={styles.checkboxContainer} onPress={() => setRememberMe(!rememberMe)} activeOpacity={0.7}>
                <View style={[styles.checkbox, rememberMe && styles.checkboxChecked]}>
                  {rememberMe && <Ionicons name="checkmark" size={14} color="#fff" />}
                </View>
                <Text style={styles.rememberText}>Lưu tài khoản</Text>
              </TouchableOpacity>

              <TouchableOpacity activeOpacity={0.7}>
                <Text style={styles.forgotText}>Quên mật khẩu ?</Text>
              </TouchableOpacity>
            </View>

            <TouchableOpacity style={styles.loginButton} activeOpacity={0.8} onPress={() => router.push('/start')}>
              <Text style={styles.loginButtonText}>Đăng nhập</Text>
            </TouchableOpacity>

            <View style={styles.dividerContainer}>
              <View style={styles.divider} />
              <Text style={styles.dividerText}>Hoặc đăng nhập với</Text>
              <View style={styles.divider} />
            </View>

            <View style={styles.socialRow}>
              <TouchableOpacity style={styles.socialButton} activeOpacity={0.8}>
                <GoogleIcon />
                <Text style={styles.socialButtonText}>Google</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.socialButton} activeOpacity={0.8}>
                <FontAwesome5 name="facebook" size={20} color="#1877F2" />
                <Text style={styles.socialButtonText}>Facebook</Text>
              </TouchableOpacity>
            </View>
          </View>
          
          {/* Footer spacer */}
          <View style={styles.spacer} />

          <Text style={styles.termsText}>
            By signing up, you agree to the <Text style={styles.termsBold}>Terms of Service</Text> and{'\n'}
            <Text style={styles.termsBold}>Data Processing Agreement</Text>
          </Text>
        </View>

      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  scrollContent: {
    flexGrow: 1,
    paddingBottom: 40,
  },
  headerWrapper: {
    height: 300,
    width: '100%',
    overflow: 'hidden',
    alignItems: 'center',
    backgroundColor: '#fff',
  },
  headerBackground: {
    position: 'absolute',
    top: 0,
    width: width * 1.5, // Make circle much wider than screen
    height: 300,
    backgroundColor: '#e5f1ec',
    borderBottomLeftRadius: width,
    borderBottomRightRadius: width,
    alignItems: 'center',
    justifyContent: 'flex-end',
  },
  backButton: {
    position: 'absolute',
    top: 60,
    left: (width * 1.5 - width) / 2 + 20, // adjust for the oversized wrapper
    zIndex: 10,
  },
  bgCircle1: {
    position: 'absolute',
    width: 200,
    height: 200,
    borderRadius: 100,
    backgroundColor: '#cce2da',
    top: 40,
    left: width * 0.25 - 100,
  },
  bgCircle2: {
    position: 'absolute',
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: '#cce2da',
    top: 80,
    left: width * 0.25 + 60,
  },
  bgCircle3: {
    position: 'absolute',
    width: 150,
    height: 150,
    borderRadius: 75,
    backgroundColor: '#cce2da',
    top: 120,
    right: width * 0.25 - 80,
  },
  mascot: {
    width: 180,
    height: 200,
    alignItems: 'center',
    justifyContent: 'flex-end',
    marginBottom: -10, // hide bottom edge
  },
  body: {
    width: 120,
    height: 120,
    backgroundColor: '#95b0ab',
    borderTopLeftRadius: 60,
    borderTopRightRadius: 60,
    alignItems: 'center',
    justifyContent: 'flex-end',
  },
  belly: {
    width: 60,
    height: 80,
    backgroundColor: '#d6e5ef',
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
  },
  head: {
    position: 'absolute',
    top: 20,
    width: 110,
    height: 90,
    backgroundColor: '#95b0ab',
    borderRadius: 55,
    alignItems: 'center',
  },
  hat: {
    width: 80,
    height: 35,
    backgroundColor: '#8b7eb0',
    borderTopLeftRadius: 40,
    borderTopRightRadius: 40,
    marginTop: -5,
  },
  hatBrim: {
    width: 90,
    height: 10,
    backgroundColor: '#8b7eb0',
    borderRadius: 5,
    marginTop: -2,
  },
  glasses: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 5,
  },
  lens: {
    width: 34,
    height: 34,
    backgroundColor: '#382a3c',
    borderRadius: 17,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#e5f1ec',
  },
  bridge: {
    width: 10,
    height: 2,
    backgroundColor: '#382a3c',
  },
  nose: {
    width: 12,
    height: 6,
    backgroundColor: '#382a3c',
    borderRadius: 3,
    marginTop: 4,
  },
  mouth: {
    width: 16,
    height: 8,
    backgroundColor: '#ea5455',
    borderBottomLeftRadius: 8,
    borderBottomRightRadius: 8,
    marginTop: 2,
  },
  bowtie: {
    flexDirection: 'row',
    alignItems: 'center',
    position: 'absolute',
    bottom: -15,
  },
  bowtieCenter: {
    width: 10,
    height: 10,
    backgroundColor: '#7abfc2',
    borderRadius: 5,
    zIndex: 1,
  },
  bowtieLeft: {
    width: 0,
    height: 0,
    borderTopWidth: 8,
    borderBottomWidth: 8,
    borderRightWidth: 15,
    borderStyle: 'solid',
    backgroundColor: 'transparent',
    borderTopColor: 'transparent',
    borderBottomColor: 'transparent',
    borderRightColor: '#7abfc2',
    marginRight: -3,
  },
  bowtieRight: {
    width: 0,
    height: 0,
    borderTopWidth: 8,
    borderBottomWidth: 8,
    borderLeftWidth: 15,
    borderStyle: 'solid',
    backgroundColor: 'transparent',
    borderTopColor: 'transparent',
    borderBottomColor: 'transparent',
    borderLeftColor: '#7abfc2',
    marginLeft: -3,
  },
  hand: {
    position: 'absolute',
    top: 50,
    width: 35,
    height: 80,
    backgroundColor: '#95b0ab',
    borderRadius: 17,
  },
  leftHand: {
    left: -10,
    transform: [{ rotate: '-45deg' }],
  },
  rightHand: {
    right: -10,
    transform: [{ rotate: '45deg' }],
  },
  content: {
    flex: 1,
    paddingHorizontal: 24,
    alignItems: 'center',
    paddingTop: 10,
  },
  title: {
    fontSize: 28,
    fontWeight: '900',
    color: '#000',
    marginBottom: 12,
    letterSpacing: 1,
  },
  subtitle: {
    fontSize: 14,
    color: '#333',
    textAlign: 'center',
    marginBottom: 30,
    lineHeight: 22,
    paddingHorizontal: 10,
  },
  form: {
    width: '100%',
  },
  inputGroup: {
    marginBottom: 16,
  },
  label: {
    fontSize: 13,
    color: '#666',
    marginBottom: 8,
  },
  input: {
    height: 50,
    borderWidth: 1,
    borderColor: '#e8e8e8',
    borderRadius: 8,
    paddingHorizontal: 16,
    fontSize: 14,
    color: '#333',
  },
  passwordContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#e8e8e8',
    borderRadius: 8,
    height: 50,
  },
  passwordInput: {
    flex: 1,
    height: '100%',
    paddingHorizontal: 16,
    fontSize: 14,
    color: '#333',
  },
  eyeIcon: {
    paddingHorizontal: 16,
  },
  optionsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 24,
    marginTop: 4,
  },
  checkboxContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  checkbox: {
    width: 18,
    height: 18,
    borderWidth: 1,
    borderColor: '#999',
    borderRadius: 4,
    marginRight: 8,
    justifyContent: 'center',
    alignItems: 'center',
  },
  checkboxChecked: {
    backgroundColor: '#7abfc2',
    borderColor: '#7abfc2',
  },
  rememberText: {
    fontSize: 13,
    color: '#666',
  },
  forgotText: {
    fontSize: 13,
    color: '#333',
  },
  loginButton: {
    backgroundColor: '#7abfc2', // Teal button
    height: 50,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 24,
  },
  loginButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  dividerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 24,
  },
  divider: {
    flex: 1,
    height: 1,
    backgroundColor: '#f0f0f0',
  },
  dividerText: {
    paddingHorizontal: 12,
    fontSize: 13,
    color: '#888',
  },
  socialRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 16,
  },
  socialButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    height: 50,
    borderWidth: 1,
    borderColor: '#f0f0f0',
    borderRadius: 8,
    backgroundColor: '#fafafa',
  },
  socialButtonText: {
    marginLeft: 10,
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
  },
  spacer: {
    flex: 1,
    minHeight: 40,
  },
  termsText: {
    fontSize: 12,
    color: '#777',
    textAlign: 'center',
    lineHeight: 18,
  },
  termsBold: {
    fontWeight: '700',
    color: '#333',
  },
});
