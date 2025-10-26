import React from 'react';
import { StyleSheet, Text, View, FlatList, Image } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';

const COLOR_BG1 = '#021024';
const COLOR_BG2 = '#052659';
const COLOR_BG3 = '#5483B3';
const COLOR_CARD = '#052659';
const COLOR_PASTEL = '#7DA0CA';
const COLOR_BUTTON = '#C1E8FF';
const WHITE = '#fff';

// Mock de recetas favoritas
const FAVORITES = [
  {
    id: '101',
    title: 'Tortilla Española',
    image: require('../../assets/ensalada.jpg'),
  },
  {
    id: '102',
    title: 'Smoothie de Mango',
    image: require('../../assets/ensalada.jpg'),
  },
  {
    id: '103',
    title: 'Arroz con Pollo',
    image: require('../../assets/ensalada.jpg'),
  },
];

export default function FavoritesScreen() {
  const renderFavorite = ({ item }) => (
    <View style={styles.card}>
      <Image source={item.image} style={styles.image} />
      <Text style={styles.title}>{item.title}</Text>
    </View>
  );

  return (
    <LinearGradient colors={[COLOR_BG1, COLOR_BG2, COLOR_BG3]} style={styles.root}>
      <View style={styles.headerContainer}>
        <Text style={styles.header}>Mis Favoritos</Text>
      </View>

      <FlatList
        data={FAVORITES}
        renderItem={renderFavorite}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
      />
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    paddingHorizontal: 24,
    paddingTop: 70, // título más abajo para evitar cortes en la parte superior
  },
  headerContainer: {
    alignItems: 'center',
    marginBottom: 30, // espacio extra bajo el título
  },
  header: {
    color: COLOR_BUTTON,
    fontSize: 32,
    fontWeight: '900',
    textAlign: 'center',
  },
  list: {
    gap: 18,
    paddingBottom: 40, // margen inferior para evitar cortes
  },
  card: {
    backgroundColor: COLOR_CARD,
    borderRadius: 24,
    overflow: 'hidden',
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
  },
  image: {
    width: 90,
    height: 70,
    borderRadius: 14,
    marginRight: 16,
  },
  title: {
    color: WHITE,
    fontSize: 18,
    fontWeight: '700',
  },
});
