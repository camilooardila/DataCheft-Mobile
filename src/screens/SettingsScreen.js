import React, { useState } from 'react';
import { StyleSheet, Text, View, TouchableOpacity, Alert, TextInput, Modal } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { auth } from '../firebase/config';
import { updatePassword } from 'firebase/auth';

const COLOR_BG1 = '#021024';
const COLOR_BG2 = '#052659';
const COLOR_BG3 = '#5483B3';
const COLOR_BUTTON = '#C1E8FF';
const WHITE = '#fff';

export default function SettingsScreen() {
  const [darkTheme, setDarkTheme] = useState(false);
  const [modalVisible, setModalVisible] = useState(false);
  const [newPassword, setNewPassword] = useState('');

  // Cambiar contraseña usando Firebase Auth
  const handleChangePassword = async () => {
    const user = auth.currentUser;
    if (!user) return Alert.alert('Error', 'No hay usuario autenticado.');

    if (!newPassword || newPassword.length < 6) {
      return Alert.alert('Error', 'La nueva contraseña debe tener al menos 6 caracteres.');
    }

    try {
      await updatePassword(user, newPassword);
      setModalVisible(false);
      Alert.alert('Éxito', 'Contraseña actualizada correctamente.');
      setNewPassword('');
    } catch (error) {
      Alert.alert('Error', 'No se pudo cambiar la contraseña. Intenta nuevamente.');
    }
  };

  // Alternar tema
  const handleToggleTheme = () => {
    setDarkTheme(!darkTheme);
    const mode = !darkTheme ? 'oscuro' : 'claro';
    Alert.alert('Tema cambiado', `Modo ${mode} activado.`);
  };

  return (
    <LinearGradient
      colors={darkTheme ? ['#000000', '#202020', '#404040'] : [COLOR_BG1, COLOR_BG2, COLOR_BG3]}
      style={styles.root}
    >
      <View style={styles.headerContainer}>
        <Text style={styles.header}>Configuración</Text>
      </View>

      <View style={styles.optionsContainer}>
        <TouchableOpacity style={styles.option} onPress={() => setModalVisible(true)}>
          <Text style={styles.optionText}>Cambiar contraseña</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.option} onPress={() => Alert.alert('Próximamente', 'Configuraciones de notificaciones próximamente.')}>
          <Text style={styles.optionText}>Notificaciones</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.option} onPress={handleToggleTheme}>
          <Text style={styles.optionText}>
            {darkTheme ? 'Tema Claro' : 'Tema Oscuro'}
          </Text>
        </TouchableOpacity>
      </View>

      {/* Modal para cambiar contraseña */}
      <Modal visible={modalVisible} transparent animationType="slide">
        <View style={styles.modalContainer}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Nueva Contraseña</Text>
            <TextInput
              style={styles.input}
              placeholder="Ingresa nueva contraseña"
              placeholderTextColor="#999"
              secureTextEntry
              value={newPassword}
              onChangeText={setNewPassword}
            />

            <View style={styles.modalButtons}>
              <TouchableOpacity
                style={[styles.modalButton, { backgroundColor: '#5483B3' }]}
                onPress={handleChangePassword}
              >
                <Text style={styles.modalButtonText}>Guardar</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={[styles.modalButton, { backgroundColor: '#999' }]}
                onPress={() => setModalVisible(false)}
              >
                <Text style={styles.modalButtonText}>Cancelar</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    paddingHorizontal: 24,
    paddingTop: 70,
  },
  headerContainer: {
    alignItems: 'center',
    marginBottom: 30,
  },
  header: {
    color: COLOR_BUTTON,
    fontSize: 32,
    fontWeight: '900',
    textAlign: 'center',
  },
  optionsContainer: {
    marginTop: 20,
  },
  option: {
    backgroundColor: COLOR_BG2,
    paddingVertical: 18,
    borderRadius: 18,
    marginBottom: 16,
    alignItems: 'center',
  },
  optionText: {
    color: COLOR_BUTTON,
    fontSize: 18,
    fontWeight: '600',
  },
  modalContainer: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.6)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContent: {
    backgroundColor: '#FFF',
    width: '85%',
    borderRadius: 20,
    padding: 24,
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#052659',
    marginBottom: 10,
    textAlign: 'center',
  },
  input: {
    borderWidth: 1,
    borderColor: '#7DA0CA',
    borderRadius: 10,
    padding: 10,
    color: '#000',
    marginBottom: 20,
  },
  modalButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  modalButton: {
    flex: 1,
    marginHorizontal: 5,
    padding: 12,
    borderRadius: 10,
  },
  modalButtonText: {
    color: WHITE,
    textAlign: 'center',
    fontWeight: '700',
    fontSize: 16,
  },
});
