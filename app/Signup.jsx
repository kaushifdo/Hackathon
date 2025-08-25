// app/Signup.jsx
import { useRouter } from 'expo-router';
import { useState } from 'react';
import { StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import colors from '../constants/colors'; // ✅ adjust if constants folder is inside /app

export default function Signup() {
  const router = useRouter();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.appName}>Trackify</Text>
      </View>

      {/* Divider */}
      <View style={styles.divider} />

      {/* Tagline */}
      <Text style={styles.tagline}>
        “<Text style={styles.bigS}>S</Text>mart{'\n'}imple{'\n'}pend wise”
      </Text>

      {/* Form */}
      <View style={styles.form}>
        <Text style={styles.label}>Username</Text>
        <TextInput
          style={styles.input}
          placeholder="Enter username"
          value={username}
          onChangeText={setUsername}
        />

        <Text style={styles.label}>Password</Text>
        <TextInput
          style={styles.input}
          placeholder="Enter password"
          secureTextEntry
          value={password}
          onChangeText={setPassword}
        />

        {/* Register button */}
        <TouchableOpacity 
          style={styles.button}
          onPress={() => router.push('/home')}
          >
          <Text style={styles.buttonText}>Register</Text>
        </TouchableOpacity>

        {/* Already have account? Go to Login */}
        <TouchableOpacity
          style={styles.secondaryButton}
          onPress={() => router.push('/Login')}
        >
          <Text style={styles.secondaryButtonText}>
            Already have an account? Log in
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    padding: 20,
  },
  header: {
    alignItems: 'center',   // centers horizontally
    justifyContent: 'center',
    marginTop: 10,  
  },
  appName: {
    fontSize: 36,
    color: colors.primary,
    textFamily: 'DynaPuff-SCB',
    textAlign: 'center', // change if you load custom fonts
  },
  moon: {
    fontSize: 22,
  },
  divider: {
    height: 2,
    backgroundColor: '#000',
    marginVertical: 10,
  },
  tagline: {
    fontSize: 16,
    fontFamily: 'System', // change if you load custom fonts
    textAlign: 'center',
    marginVertical: 20,
  },
  bigS: {
    fontSize: 40,
    fontWeight: 'bold',
  },
  form: {
    backgroundColor: '#fff',
    padding: 20,
    borderRadius: 10,
    marginTop: 20,
  },
  label: {
    fontSize: 14,
    fontWeight: 'bold',
    marginTop: 10,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    paddingVertical: 8,
    paddingHorizontal: 10,
    borderRadius: 5,
    marginTop: 5,
  },
  button: {
    backgroundColor: colors.primary,
    paddingVertical: 12,
    borderRadius: 5,
    alignItems: 'center',
    marginTop: 20,
  },
  buttonText: {
    color: colors.textLight,
    fontSize: 16,
    fontWeight: 'bold',
  },
  secondaryButton: {
    borderWidth: 1,
    borderColor: colors.primary,
    backgroundColor: colors.background,
    paddingVertical: 10,
    borderRadius: 5,
    alignItems: 'center',
    marginTop: 15,
  },
  secondaryButtonText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: colors.primary,
  },
});
