import React, { useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  ScrollView,
  TextInput,
  TouchableOpacity,
  Image,
  Alert,
  Dimensions,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { doc, setDoc, getFirestore } from 'firebase/firestore';
import { auth } from '../firebase/config';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

const COLOR_BG1 = '#021024';
const COLOR_BG2 = '#052659';
const COLOR_BG3 = '#5483B3';
const COLOR_BUTTON = '#C1E8FF';
const COLOR_CARD = '#052659';
const WHITE = '#fff';

const images = [
  require('../../assets/receta-demo1.png'),
  require('../../assets/receta-demo2.png'),
  require('../../assets/receta-demo3.png'),
];

// Aquí defines tus categorías disponibles:
const CATEGORIES = ['Desayuno', 'Almuerzo', 'Cena', 'Postre', 'Bebida', 'Snack'];

export default function CreateRecipeScreen({ navigation }) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [selectedImg, setSelectedImg] = useState(images[0]);
  const [uploading, setUploading] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState(null);

  const insets = useSafeAreaInsets();

  const handleSaveRecipe = async () => {
    if (!title.trim() || !description.trim() || !selectedCategory) {
      return Alert.alert('Error', 'Completa todos los campos antes de publicar.');
    }
    setUploading(true);
    try {
      const db = getFirestore();
      const recipeId = `${auth.currentUser.uid}_${Date.now()}`;
      await setDoc(doc(db, 'recipes', recipeId), {
        title,
        description,
        imageIndex: images.indexOf(selectedImg),
        authorId: auth.currentUser.uid,
        createdAt: new Date(),
        category: selectedCategory,  // guarda la categoría
        authorEmail: auth.currentUser.email, // mejor guardar también el email para mostrar fácilmente
      });
      Alert.alert(
        '¡Éxito!',
        'Se ha publicado correctamente',
        [
          {
            text: 'Aceptar',
            onPress: () => {
              setTitle('');
              setDescription('');
              setSelectedImg(images[0]);
              setSelectedCategory(null);
              navigation.navigate('Community');
            },
          },
        ],
        { cancelable: false }
      );
    } catch (error) {
      Alert.alert('Error', 'No se pudo guardar la receta. Intenta de nuevo.');
    }
    setUploading(false);
  };

  return (
    <LinearGradient style={[styles.root, { paddingTop: insets.top + 20 }]} colors={[COLOR_BG1, COLOR_BG2, COLOR_BG3]}>
      <ScrollView contentContainerStyle={styles.container} keyboardShouldPersistTaps="handled">
        <Text style={styles.label}>Elige una imagen:</Text>
        <View style={styles.imgRow}>
          {images.map((img, idx) => (
            <TouchableOpacity
              key={idx}
              style={[styles.imgSelect, selectedImg === img && styles.imgSelectActive]}
              onPress={() => setSelectedImg(img)}
              activeOpacity={0.85}
            >
              <Image source={img} style={styles.imgThumb} />
            </TouchableOpacity>
          ))}
        </View>
        <View style={styles.imageBox}>
          <Image source={selectedImg} style={styles.image} />
        </View>

        <Text style={styles.label}>Categoría:</Text>
        <View style={styles.categoryRow}>
          {CATEGORIES.map((cat) => (
            <TouchableOpacity
              key={cat}
              style={[styles.chip, selectedCategory === cat && styles.chipActive]}
              onPress={() => setSelectedCategory(cat)}
            >
              <Text style={[styles.chipText, selectedCategory === cat && styles.chipTextActive]}>{cat}</Text>
            </TouchableOpacity>
          ))}
        </View>

        <Text style={styles.header}>Crear Nueva Receta</Text>
        <TextInput
          style={styles.input}
          placeholder="Título"
          placeholderTextColor="#bfcbe3"
          value={title}
          onChangeText={setTitle}
        />
        <TextInput
          style={[styles.input, { height: 100 }]}
          placeholder="Descripción"
          placeholderTextColor="#bfcbe3"
          value={description}
          onChangeText={setDescription}
          multiline
        />
        <TouchableOpacity style={styles.button} onPress={handleSaveRecipe} disabled={uploading}>
          <Text style={styles.buttonText}>{uploading ? 'Publicando...' : 'Publicar Receta'}</Text>
        </TouchableOpacity>
      </ScrollView>
    </LinearGradient>
  );
}

const SCREEN_WIDTH = Dimensions.get('window').width;
const CARD_WIDTH = SCREEN_WIDTH - 48;

const styles = StyleSheet.create({
  root: { flex: 1 },
  container: { paddingHorizontal: 24, alignItems: 'center' },
  header: { color: COLOR_BUTTON, fontSize: 28, fontWeight: 'bold', marginTop: 16, marginBottom: 18, textAlign: 'center' },
  label: {
    color: WHITE,
    fontSize: 15,
    marginBottom: 8,
    marginLeft: 6,
    alignSelf: 'flex-start',
  },
  imgRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginBottom: 13,
    gap: 18,
    width: '100%',
  },
  imgSelect: {
    borderRadius: 11,
    borderWidth: 2,
    borderColor: 'transparent',
    padding: 2,
    backgroundColor: COLOR_CARD,
    marginHorizontal: 4,
  },
  imgSelectActive: {
    borderColor: COLOR_BUTTON,
    backgroundColor: '#233c63',
  },
  imgThumb: { width: 60, height: 60, borderRadius: 11, resizeMode: 'cover' },
  imageBox: {
    backgroundColor: COLOR_CARD,
    alignItems: 'center',
    justifyContent: 'center',
    height: 220,
    width: CARD_WIDTH,
    borderRadius: 18,
    marginBottom: 18,
    shadowColor: COLOR_BG3,
    shadowOpacity: 0.18,
    shadowRadius: 8,
    elevation: 6,
    overflow: 'hidden',
  },
  image: {
    width: CARD_WIDTH,
    height: 220,
    borderRadius: 18,
    resizeMode: 'cover',
  },
  categoryRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    marginBottom: 18,
    gap: 12,
    width: '100%',
  },
  chip: {
    backgroundColor: COLOR_CARD,
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: COLOR_CARD,
  },
  chipActive: {
    backgroundColor: COLOR_BUTTON,
    borderColor: COLOR_BUTTON,
  },
  chipText: {
    color: '#fff',
    fontWeight: '700',
    fontSize: 14,
  },
  chipTextActive: {
    color: '#0b213b',
  },
  input: {
    width: '100%',
    backgroundColor: WHITE,
    borderRadius: 16,
    padding: 14,
    marginBottom: 15,
    fontSize: 15.5,
    color: COLOR_BG2,
    borderWidth: 1,
    borderColor: '#7DA0CA',
  },
  button: {
    backgroundColor: COLOR_BUTTON,
    borderRadius: 16,
    paddingVertical: 16,
    alignItems: 'center',
    marginTop: 6,
    width: '100%',
    shadowColor: COLOR_BG2,
    shadowOpacity: 0.23,
    elevation: 8,
  },
  buttonText: {
    color: COLOR_CARD,
    fontSize: 18,
    fontWeight: 'bold',
  },
});
