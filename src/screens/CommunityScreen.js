import React, { useEffect, useState } from 'react';
import { StyleSheet, Text, View, FlatList, Image, TouchableOpacity, Alert, Dimensions, TextInput, ScrollView } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { collection, onSnapshot, getFirestore, doc, getDoc, setDoc } from 'firebase/firestore';
import { auth } from '../firebase/config';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

const images = [
  require('../../assets/receta-demo1.png'),
  require('../../assets/receta-demo2.png'),
  require('../../assets/receta-demo3.png'),
];

const COLOR_BG1 = '#021024';
const COLOR_BG2 = '#052659';
const COLOR_BG3 = '#5483B3';
const COLOR_CARD = '#192444';
const COLOR_BUTTON = '#C1E8FF';
const COLOR_CHIP = '#5483B3';
const COLOR_CHIP_ACTIVE = '#4ceab1';
const WHITE = '#fff';

export default function CommunityScreen({ navigation }) {
  const [recipes, setRecipes] = useState([]);
  const [favorites, setFavorites] = useState([]);
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState(null);
  const insets = useSafeAreaInsets();

  useEffect(() => {
    const db = getFirestore();
    const unsubscribe = onSnapshot(collection(db, 'recipes'), (snapshot) => {
      const docs = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      setRecipes(docs);
    });
    return () => unsubscribe();
  }, []);

  useEffect(() => {
    if (!auth.currentUser) return;
    const db = getFirestore();
    const favDoc = doc(db, 'users', auth.currentUser.uid);
    const unsubscribe = onSnapshot(favDoc, (snap) => {
      if (snap.exists() && snap.data().favorites) {
        setFavorites(snap.data().favorites);
      } else {
        setFavorites([]);
      }
    });
    return unsubscribe;
  }, [auth.currentUser]);

  const toggleFavorite = async (id) => {
    if (!auth.currentUser) return;
    const db = getFirestore();
    const favDoc = doc(db, 'users', auth.currentUser.uid);
    const userSnap = await getDoc(favDoc);
    let favs = [];
    if (userSnap.exists() && userSnap.data().favorites) {
      favs = userSnap.data().favorites;
    }
    let newFavs;
    if (favs.includes(id)) {
      newFavs = favs.filter(fid => fid !== id);
      Alert.alert('Favorito eliminado', 'La receta se quitó de tus favoritos.');
    } else {
      newFavs = [...favs, id];
      Alert.alert('Favorito agregado', 'Receta añadida a tus favoritos.');
    }
    await setDoc(favDoc, { favorites: newFavs }, { merge: true });
  };

  const categories = Array.from(new Set(recipes.map(r => r.category).filter(Boolean)));

  const filteredRecipes = recipes.filter(recipe => {
    const textMatch =
      recipe.title.toLowerCase().includes(search.toLowerCase()) ||
      (recipe.description && recipe.description.toLowerCase().includes(search.toLowerCase()));
    const categoryMatch = selectedCategory ? recipe.category === selectedCategory : true;
    return textMatch && categoryMatch;
  });

  const renderRecipe = ({ item }) => (
    <View style={styles.card}>
      <Image source={images[item.imageIndex ?? 0]} style={styles.image} />
      <View style={styles.content}>
        <View style={{flexDirection: 'row', alignItems: 'center'}}>
          <Text style={styles.title}>{item.title}</Text>
          {item.category &&
            <Text style={styles.chipOutlined}>#{item.category}</Text>
          }
        </View>
        <Text style={styles.author}>Creado por: {item.authorEmail ? item.authorEmail : item.authorId}</Text>
        <Text style={styles.description} numberOfLines={3}>{item.description}</Text>
        <View style={styles.actions}>
          <TouchableOpacity onPress={() => toggleFavorite(item.id)}>
            <Ionicons
              name={favorites.includes(item.id) ? 'heart' : 'heart-outline'}
              size={24}
              color={favorites.includes(item.id) ? '#FF6B6B' : COLOR_BUTTON}
            />
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.detailButton}
            onPress={() => navigation.navigate('RecipeDetail', { recipe: item })}
          >
            <Text style={styles.detailText}>Ver más</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );

  return (
    <LinearGradient style={[styles.root, { paddingTop: insets.top + 18 }]} colors={[COLOR_BG1, COLOR_BG2, COLOR_BG3]}>
      <TextInput
        style={styles.searchBar}
        placeholder="Buscar recetas..."
        value={search}
        onChangeText={setSearch}
        placeholderTextColor="#bfcbe3"
      />

      {categories.length > 0 && (
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={styles.chipList}
          contentContainerStyle={styles.chipListContent}
        >
          <TouchableOpacity
            style={[styles.chip, !selectedCategory && styles.chipActive]}
            onPress={() => setSelectedCategory(null)}
            activeOpacity={0.7}
          >
            <Text style={[styles.chipText, !selectedCategory && styles.chipTextActive]}>Todas</Text>
          </TouchableOpacity>

          {categories.map(cat => (
            <TouchableOpacity
              key={cat}
              style={[styles.chip, selectedCategory === cat && styles.chipActive]}
              onPress={() => setSelectedCategory(cat)}
              activeOpacity={0.7}
            >
              <Text style={[styles.chipText, selectedCategory === cat && styles.chipTextActive]}>
                #{cat}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      )}

      <FlatList
        data={filteredRecipes}
        renderItem={renderRecipe}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <Text style={styles.emptyText}>
            {search || selectedCategory ? "No hay resultados para tu búsqueda." : "¡Todavía no hay recetas, publica la primera!"}
          </Text>
        }
      />
      <TouchableOpacity
        style={[styles.profileButton, { top: insets.top + 22 }]}
        onPress={() => navigation.navigate('Profile')}
      >
        <Ionicons name="person-circle-outline" size={36} color={COLOR_BUTTON} />
      </TouchableOpacity>
      <TouchableOpacity style={[styles.fab, { bottom: insets.bottom + 30 }]} onPress={() => navigation.navigate('CreateRecipe')}>
        <Ionicons name="add" size={30} color={COLOR_CARD} />
      </TouchableOpacity>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, paddingHorizontal: 12 },
  searchBar: {
    backgroundColor: '#243153',
    color: '#fff',
    borderRadius: 18,
    paddingVertical: 12,
    paddingHorizontal: 18,
    fontSize: 17,
    marginBottom: 6,
    marginTop: 2
  },
  chipList: {
    minHeight: 40,
    marginBottom: 10,
  },
  chipListContent: {
    paddingHorizontal: 12, 
    gap: 12,
    alignItems: 'center',
  },
  chip: {
    backgroundColor: COLOR_CHIP,
    paddingHorizontal: 18,
    paddingVertical: 10,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: COLOR_CHIP,
    shadowColor: '#4CEAB1',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.35,
    shadowRadius: 5,
    elevation: 6,
  },
  chipActive: {
    backgroundColor: COLOR_CHIP_ACTIVE,
    borderColor: COLOR_CHIP_ACTIVE,
    shadowColor: '#45c089',
    shadowOpacity: 0.8,
    elevation: 10,
  },
  chipText: {
    color: '#fff',
    fontWeight: '700',
    fontSize: 15,
  },
  chipTextActive: {
    color: '#0b213b',
  },
  chipOutlined: {
    marginLeft: 7,
    backgroundColor: 'rgba(76,234,177,0.17)',
    color: '#45c089',
    fontWeight: '700',
    paddingHorizontal: 8,
    borderRadius: 8,
    fontSize: 13,
    paddingVertical: 1,
  },
  list: { paddingBottom: 100, gap: 17 },
  card: {
    backgroundColor: COLOR_CARD,
    borderRadius: 20,
    overflow: 'hidden',
    flexDirection: 'row',
    shadowColor: '#5483B3',
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 7,
    marginBottom: 10,
    alignItems: 'center',
  },
  image: {
    width: 105,
    height: 105,
    borderTopLeftRadius: 20,
    borderBottomLeftRadius: 20,
    resizeMode: 'cover',
    backgroundColor: '#18608a',
  },
  content: {
    flex: 1,
    padding: 16,
    justifyContent: 'center',
  },
  title: {
    fontSize: 20,
    fontWeight: '800',
    color: COLOR_BUTTON,
    letterSpacing: 0.2,
    marginRight: 8,
    marginBottom: 2,
  },
  author: {
    color: '#bfcbe3',
    fontSize: 13,
    marginBottom: 4,
    marginTop: -2,
  },
  description: {
    color: WHITE,
    fontSize: 15,
    marginBottom: 6,
    fontWeight: '400',
    letterSpacing: 0.1,
  },
  actions: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 8,
    gap: 14,
  },
  detailButton: {
    backgroundColor: COLOR_BUTTON,
    borderRadius: 9,
    paddingVertical: 7,
    paddingHorizontal: 16,
    marginLeft: 9,
  },
  detailText: {
    color: COLOR_CARD,
    fontSize: 14,
    fontWeight: '700',
  },
  profileButton: {
    position: 'absolute',
    right: 16,
    zIndex: 20,
    backgroundColor: '#152b55',
    borderRadius: 30,
    padding: 4,
    elevation: 10,
  },
  fab: {
    backgroundColor: COLOR_BUTTON,
    position: 'absolute',
    right: 18,
    borderRadius: 100,
    padding: 14,
    elevation: 14,
  },
  emptyText: {
    color: WHITE,
    textAlign: 'center',
    marginTop: 70,
    fontSize: 16,
    opacity: 0.85,
  },
});
