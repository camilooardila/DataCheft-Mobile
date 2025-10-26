import React, { useRef, useEffect } from 'react';
import {
  StyleSheet,
  Text,
  View,
  TouchableWithoutFeedback,
  Animated,
  Image,
  FlatList,
  StatusBar,
  Dimensions,
  ScrollView,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';

const COLOR_BG1 = '#021024';
const COLOR_BG2 = '#052659';
const COLOR_BG3 = '#5483B3';
const COLOR_CARD = '#052659';
const COLOR_PASTEL = '#7DA0CA';
const COLOR_BUTTON = '#C1E8FF';
const WHITE = '#fff';

const RECIPES = [
  {
    id: '1',
    title: 'Ensalada de Quinoa',
    author: 'Camilo Ardila',
    image: require('../../assets/quinoa.jpg')
  },
  {
    id: '2',
    title: 'Salmón al Limón',
    author: 'Eliana Malaver',
    image: require('../../assets/salmon.jpg')
  },
  {
    id: '3',
    title: 'Pasta Primavera',
    author: 'Jorge Rauch',
    image: require('../../assets/pasta.jpg')
  },
];

const { width } = Dimensions.get('window');
const CARD_WIDTH = width * 0.82;

export default function HomeScreen({ navigation }) {
  const titleOpacity = useRef(new Animated.Value(0)).current;
  const titleTranslate = useRef(new Animated.Value(24)).current;
  const scaleLogin = useRef(new Animated.Value(1)).current;
  const scaleRegister = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(titleOpacity, {
        toValue: 1,
        duration: 800,
        delay: 200,
        useNativeDriver: true,
      }),
      Animated.timing(titleTranslate, {
        toValue: 0,
        duration: 800,
        delay: 200,
        useNativeDriver: true,
      }),
    ]).start();
  }, []);

  function onPressIn(scale) {
    Animated.spring(scale, {
      toValue: 0.93,
      useNativeDriver: true,
    }).start();
  }

  function onPressOut(scale) {
    Animated.spring(scale, {
      toValue: 1,
      friction: 3,
      tension: 40,
      useNativeDriver: true,
    }).start();
  }

  // Aquí obligamos a ir al Login al presionar receta
  const renderRecipe = ({ item }) => (
    <TouchableWithoutFeedback onPress={() => navigation.navigate('Login')}>
      <View style={styles.recipeCard}>
        <Image source={item.image} style={styles.recipeImage} />
        <View style={styles.textContainer}>
          <Text style={styles.recipeTitle} numberOfLines={1}>
            {item.title}
          </Text>
          <Text style={styles.recipeAuthor} numberOfLines={1}>
            por {item.author}
          </Text>
        </View>
      </View>
    </TouchableWithoutFeedback>
  );

  return (
    <LinearGradient
      colors={[COLOR_BG1, COLOR_BG2, COLOR_BG3]}
      start={{ x: 0.5, y: 0 }}
      end={{ x: 0.5, y: 1.2 }}
      style={styles.root}
    >
      <StatusBar barStyle="light-content" backgroundColor="transparent" translucent />
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        {/* Logo y nombre app */}
        <View style={styles.headerCenter}>
          <Image source={require('../../assets/icon.png')} style={styles.logo} resizeMode="contain" />
          <Text style={styles.appName}>DataChef</Text>
        </View>

        {/* Section title animado */}
        <Animated.Text
          style={[
            styles.sectionTitle,
            {
              opacity: titleOpacity,
              transform: [{ translateX: titleTranslate }],
            },
          ]}
        >
          Recetas Destacadas
        </Animated.Text>

        {/* Lista recetas */}
        <FlatList
          data={RECIPES}
          renderItem={renderRecipe}
          keyExtractor={(item) => item.id}
          horizontal
          showsHorizontalScrollIndicator={false}
          snapToInterval={CARD_WIDTH + 20}
          decelerationRate="fast"
          contentContainerStyle={styles.recipeList}
        />

        {/* Botones para Login y Register */}
        <View style={styles.bottomSection}>
          <TouchableWithoutFeedback
            onPressIn={() => onPressIn(scaleLogin)}
            onPressOut={() => onPressOut(scaleLogin)}
            onPress={() => navigation.navigate('Login')}
          >
            <Animated.View style={[styles.buttonPrimary, { transform: [{ scale: scaleLogin }] }]}>
              <Text style={styles.buttonPrimaryText}>Iniciar Sesión</Text>
            </Animated.View>
          </TouchableWithoutFeedback>
          <TouchableWithoutFeedback
            onPressIn={() => onPressIn(scaleRegister)}
            onPressOut={() => onPressOut(scaleRegister)}
            onPress={() => navigation.navigate('Register')}
          >
            <Animated.View style={[styles.buttonSecondary, { transform: [{ scale: scaleRegister }] }]}>
              <Text style={styles.buttonSecondaryText}>Registrarse</Text>
            </Animated.View>
          </TouchableWithoutFeedback>
        </View>

        {/* Mensaje decorativo */}
        <Text style={styles.explorationTextCenter}>
          Descubre las mejores recetas para ti en una sola aplicación.
        </Text>
      </ScrollView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    paddingHorizontal: 16,
    paddingTop: 36,
  },
  scrollContent: {
    paddingBottom: 40,
  },
  headerCenter: {
    alignItems: 'center',
    marginBottom: 24,
  },
  logo: {
    width: 70,
    height: 70,
    borderRadius: 18,
    backgroundColor: 'transparent',
    marginBottom: 10,
  },
  appName: {
    color: COLOR_BUTTON,
    fontSize: 38,
    fontWeight: '900',
    letterSpacing: 1.4,
    marginBottom: 2,
  },
  explorationTextCenter: {
    color: COLOR_PASTEL,
    fontSize: 16,
    marginTop: 36,
    textAlign: 'center',
    fontWeight: '400',
    paddingHorizontal: 20,
  },
  sectionTitle: {
    color: COLOR_PASTEL,
    fontWeight: '900',
    fontSize: 22,
    marginBottom: 22,
    letterSpacing: 0.5,
  },
  recipeList: {
    paddingLeft: 14,
    paddingRight: 6,
  },
  recipeCard: {
    backgroundColor: COLOR_CARD,
    borderRadius: 22,
    width: CARD_WIDTH,
    marginRight: 18,
    shadowColor: WHITE,
    shadowOpacity: 0.10,
    shadowRadius: 8,
    shadowOffset: { height: 4, width: 0 },
    elevation: 14,
    overflow: 'hidden',
  },
  recipeImage: {
    width: '100%',
    height: 230,
    backgroundColor: COLOR_PASTEL,
  },
  textContainer: {
    padding: 22,
  },
  recipeTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: COLOR_BUTTON,
  },
  recipeAuthor: {
    fontSize: 16,
    color: WHITE,
    marginTop: 8,
    fontWeight: '600',
  },
  bottomSection: {
    marginTop: 36,
    width: '100%',
    alignItems: 'center',
    gap: 20,
  },
  buttonPrimary: {
    width: '100%',
    backgroundColor: COLOR_BUTTON,
    paddingVertical: 24,
    borderRadius: 28,
    alignItems: 'center',
    shadowColor: COLOR_PASTEL,
    shadowOpacity: 0.25,
    shadowRadius: 18,
    elevation: 12,
  },
  buttonPrimaryText: {
    color: COLOR_CARD,
    fontSize: 22,
    fontWeight: '900',
    letterSpacing: 1.8,
  },
  buttonSecondary: {
    width: '100%',
    backgroundColor: 'transparent',
    paddingVertical: 22,
    borderRadius: 28,
    alignItems: 'center',
    borderWidth: 2.5,
    borderColor: COLOR_BUTTON,
  },
  buttonSecondaryText: {
    color: COLOR_BUTTON,
    fontSize: 22,
    fontWeight: '900',
    letterSpacing: 1.8,
  },
});
