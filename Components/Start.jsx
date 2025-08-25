import React from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet, Dimensions } from 'react-native';
import { useRouter } from 'expo-router';  // import router

const { height } = Dimensions.get('window');

export default function Start() {
  const router = useRouter(); // hook for navigation

  return (
    <View style={styles.container}>
      {/* Image */}
      <Image
        source={require('./../assets/images/Startimg.png')}
        style={styles.image}
        resizeMode="contain"
      />

      {/* Texts */}
      <View style={styles.textContainer}>
        <Text style={styles.title}>Spend Smarter</Text>
        <Text style={styles.title}>Save More</Text>
      </View>

      {/* Get Started Button → Signup */}
      <TouchableOpacity
        style={styles.button}
        onPress={() => router.push('/Signup')}   // navigate to Signup screen
      >
        <Text style={styles.buttonText}>Get Started</Text>
      </TouchableOpacity>

      {/* Log In Link → Login */}
      <View style={styles.loginContainer}>
        <Text style={styles.loginText}>Already have an account? </Text>
        <TouchableOpacity onPress={() => router.push('/Login')}>  {/* navigate to Login screen */}
          <Text style={styles.loginLink}>Log In</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    padding: 20,
  },
  image: {
    height: height * 0.66,
    width: '100%',
  },
  textContainer: {
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.8)',
    marginTop: -40,
  },
  title: {
    fontSize: 32,
    fontFamily: 'DynaPuff-SCB',
    color: '#450d08',
  },
  button: {
    backgroundColor: '#104444',
    paddingVertical: 15,
    paddingHorizontal: 80,
    borderRadius: 30,
    marginTop: 20,
  },
  buttonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '600',
  },
  loginContainer: {
    flexDirection: 'row',
    marginTop: 15,
  },
  loginText: {
    fontSize: 14,
    color: '#333',
  },
  loginLink: {
    fontSize: 14,
    color: '#104444',
    fontWeight: '600',
  },
});
