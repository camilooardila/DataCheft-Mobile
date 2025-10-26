import React from 'react';
import {
  StyleSheet,
  Text,
  View,
  Image,
  ScrollView,
  Dimensions,
  TouchableOpacity,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';

// Mismo array de imágenes
const images = [
  require('../../assets/receta-demo1.png'),
  require('../../assets/receta-demo2.png'),
  require('../../assets/receta-demo3.png'),
];

const COLOR_BG1 = '#021024';
const COLOR_BG2 = '#052659';
const COLOR_BG3 = '#5483B3';
const COLOR_CARD = '#052659';
const COLOR_BUTTON = '#C1E8FF';
const WHITE = '#fff';

const SCREEN_WIDTH = Dimensions.get('window').width;
const IMAGE_HEIGHT = 250;

export default function RecipeDetailScreen({ route, navigation }) {
  const { recipe } = route.params;

  return (
    <LinearGradient colors={[COLOR_BG1, COLOR_BG2, COLOR_BG3]} style={styles.root}>
      <ScrollView contentContainerStyle={styles.container}>
        <Image
          source={images[recipe.imageIndex ?? 0]}
          style={styles.image}
        />
        <Text style={styles.title}>{recipe.title}</Text>
        <Text style={styles.author}>Por {recipe.authorId}</Text>
        <Text style={styles.description}>{recipe.description}</Text>
    
        <TouchableOpacity style={styles.button} onPress={() => navigation.goBack()}>
          <Text style={styles.buttonText}>Volver</Text>
        </TouchableOpacity>
      </ScrollView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
  },
  container: {
    padding: 24,
    alignItems: 'center',
  },
  image: {
    width: SCREEN_WIDTH - 48,
    height: IMAGE_HEIGHT,
    borderRadius: 20,
    marginBottom: 16,
    resizeMode: 'cover',
  },
  title: {
    color: COLOR_BUTTON,
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 8,
    textAlign: 'center',
  },
  author: {
    color: '#bfcbe3',
    fontSize: 14,
    marginBottom: 12,
  },
  description: {
    color: WHITE,
    fontSize: 16,
    lineHeight: 21,
    marginBottom: 20,
    textAlign: 'center',
  },
  button: {
    backgroundColor: COLOR_BUTTON,
    borderRadius: 16,
    paddingHorizontal: 60,
    paddingVertical: 15,
  },
  buttonText: {
    color: COLOR_CARD,
    fontSize: 18,
    fontWeight: 'bold',
  },
});
