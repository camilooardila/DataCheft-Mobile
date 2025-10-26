import React, { useRef, useState } from 'react';
import {
  StyleSheet, Text, View, TextInput, TouchableOpacity, Animated, KeyboardAvoidingView, Platform, ScrollView, Alert
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { registerUser } from '../firebase/auth'; // Ajusta si tu path es distinto

const COLOR_BG1 = '#021024';
const COLOR_BG2 = '#052659';
const COLOR_BG3 = '#5483B3';
const COLOR_BUTTON = '#C1E8FF';
const COLOR_CARD = '#052659';
const WHITE = '#fff';

export default function RegisterScreen({ navigation }) {
  const scaleBtn = useRef(new Animated.Value(1)).current;
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [loading, setLoading] = useState(false);

  function onPressIn() {
    Animated.spring(scaleBtn, { toValue: 0.93, useNativeDriver: true }).start();
  }

  function onPressOut() {
    Animated.spring(scaleBtn, { toValue: 1, friction: 3, tension: 40, useNativeDriver: true }).start();
  }

  async function handleRegister() {
    if (!email || !password || !confirmPassword) {
      Alert.alert('Campos incompletos', 'Por favor llena todos los campos.');
      return;
    }
    if (password !== confirmPassword) {
      Alert.alert('Error', 'Las contraseñas no coinciden.');
      return;
    }

    setLoading(true);
    try {
      const user = await registerUser(email, password);
      Alert.alert('¡Registro exitoso!', `Usuario ${user.email} creado correctamente.`);
      navigation.navigate('Login');
    } catch (error) {
      Alert.alert('Error', error.message);
    }
    setLoading(false);
  }

  return (
    <LinearGradient colors={[COLOR_BG1, COLOR_BG2, COLOR_BG3]} style={styles.root}>
      <KeyboardAvoidingView behavior={Platform.OS === "ios" ? "padding" : undefined} style={{ flex: 1 }}>
        <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
          <Text style={styles.title}>Crear Cuenta</Text>
          <Text style={styles.subtitle}>Ingresa tus datos para registrarte</Text>

          <View style={styles.form}>
            <TextInput
              style={styles.input}
              placeholder="Correo electrónico"
              placeholderTextColor="#bfcbe3"
              keyboardType="email-address"
              autoCapitalize="none"
              value={email}
              onChangeText={setEmail}
            />
            <TextInput
              style={styles.input}
              placeholder="Contraseña"
              placeholderTextColor="#bfcbe3"
              secureTextEntry
              value={password}
              onChangeText={setPassword}
            />
            <TextInput
              style={styles.input}
              placeholder="Confirmar contraseña"
              placeholderTextColor="#bfcbe3"
              secureTextEntry
              value={confirmPassword}
              onChangeText={setConfirmPassword}
            />

            <TouchableOpacity onPress={() => navigation.navigate('Login')}>
              <Text style={styles.registerText}>¿Ya tienes cuenta? Inicia sesión</Text>
            </TouchableOpacity>

            <TouchableOpacity
              onPress={handleRegister}
              disabled={loading}
              onPressIn={onPressIn}
              onPressOut={onPressOut}
              activeOpacity={0.9}
            >
              <Animated.View style={[styles.button, { transform: [{ scale: scaleBtn }] }]}>
                <Text style={styles.buttonText}>{loading ? 'Cargando...' : 'Registrarse'}</Text>
              </Animated.View>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
  },
  content: {
    flexGrow: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingTop: 56,
    paddingHorizontal: 26,
  },
  title: {
    color: COLOR_BUTTON,
    fontSize: 34,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  subtitle: {
    color: WHITE,
    fontSize: 16,
    marginBottom: 30,
  },
  form: {
    width: '100%',
    backgroundColor: COLOR_CARD,
    borderRadius: 20,
    padding: 28,
    shadowColor: '#5483B3',
    shadowOpacity: 0.1,
    shadowRadius: 11,
    marginBottom: 20,
    elevation: 8,
  },
  input: {
    backgroundColor: WHITE,
    color: COLOR_BG2,
    borderRadius: 14,
    padding: 15,
    marginBottom: 18,
    fontSize: 15.5,
    borderWidth: 1.1,
    borderColor: '#7DA0CA',
  },
  registerText: {
    color: COLOR_BUTTON,
    textAlign: 'right',
    fontSize: 14.7,
    marginBottom: 17,
    marginTop: -7,
    fontWeight: '500',
  },
  button: {
    backgroundColor: COLOR_BUTTON,
    borderRadius: 20,
    paddingVertical: 16,
    alignItems: 'center',
    marginTop: 7,
    shadowColor: COLOR_BG2,
    shadowOpacity: 0.17,
    shadowRadius: 10,
    elevation: 10,
  },
  buttonText: {
    color: COLOR_CARD,
    fontSize: 18,
    fontWeight: 'bold',
    letterSpacing: 1,
  },
});
