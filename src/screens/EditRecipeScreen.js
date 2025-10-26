import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import { getFirestore, doc, updateDoc } from 'firebase/firestore';
import { useNavigation, useRoute } from '@react-navigation/native';

const COLOR_BG1 = '#021024';
const COLOR_BUTTON = '#C1E8FF';

export default function EditRecipeScreen() {
  const navigation = useNavigation();
  const route = useRoute();
  const { recipe } = route.params;

  const [title, setTitle] = useState(recipe.title);
  const [description, setDescription] = useState(recipe.description);

  const handleSave = async () => {
    const db = getFirestore();
    try {
      await updateDoc(doc(db, 'recipes', recipe.id), {
        title,
        description,
      });
      Alert.alert('¡Actualizada!', 'La receta fue editada correctamente.', [
        { text: 'OK', onPress: () => navigation.goBack() }
      ]);
    } catch (error) {
      Alert.alert('Error', 'No se guardaron los cambios.');
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Editar Receta</Text>
      <TextInput
        style={styles.input}
        value={title}
        onChangeText={setTitle}
        placeholder="Título"
        placeholderTextColor="#bfcbe3"
      />
      <TextInput
        style={[styles.input, { height: 100 }]}
        value={description}
        onChangeText={setDescription}
        placeholder="Descripción"
        placeholderTextColor="#bfcbe3"
        multiline
      />
      <TouchableOpacity style={styles.button} onPress={handleSave}>
        <Text style={styles.buttonText}>Guardar Cambios</Text>
      </TouchableOpacity>
      <TouchableOpacity style={styles.cancelButton} onPress={() => navigation.goBack()}>
        <Text style={styles.cancelText}>Cancelar</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', padding: 28, backgroundColor: COLOR_BG1 },
  title: { fontSize: 28, fontWeight: 'bold', color: COLOR_BUTTON, marginBottom: 24, textAlign: 'center' },
  input: {
    backgroundColor: '#fff',
    color: '#052659',
    marginBottom: 16,
    borderRadius: 10,
    padding: 14,
    fontSize: 17,
  },
  button: {
    backgroundColor: COLOR_BUTTON,
    borderRadius: 12,
    paddingVertical: 13,
    alignItems: 'center',
    marginTop: 18,
  },
  buttonText: { color: '#021024', fontWeight: 'bold', fontSize: 17 },
  cancelButton: {
    alignItems: 'center',
    marginTop: 16,
    padding: 10,
  },
  cancelText: {
    color: "#bfcbe3",
    fontSize: 15,
    fontWeight: 'bold',
    textDecorationLine: 'underline',
  }
});
