import React, { useEffect, useState } from 'react';
import { StyleSheet, Text, View, Image, TouchableOpacity, ScrollView, Alert, Modal, TextInput } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { auth } from '../firebase/config';
import { onAuthStateChanged, signOut, updateProfile } from 'firebase/auth';
import { getFirestore, collection, onSnapshot, doc, deleteDoc } from 'firebase/firestore';

const COLOR_BG1 = '#021024';
const COLOR_BG2 = '#052659';
const COLOR_BG3 = '#5483B3';
const COLOR_BUTTON = '#C1E8FF';
const COLOR_TEXT = '#FFFFFF';

const images = [
  require('../../assets/receta-demo1.png'),
  require('../../assets/receta-demo2.png'),
  require('../../assets/receta-demo3.png'),
];

export default function ProfileScreen({ navigation }) {
  const [userEmail, setUserEmail] = useState('');
  const [userName, setUserName] = useState('');
  const [modalVisible, setModalVisible] = useState(false);
  const [newName, setNewName] = useState('');
  const [recipes, setRecipes] = useState([]);
  const [favorites, setFavorites] = useState([]);
  const [currentView, setCurrentView] = useState('mys'); // 'mys' o 'favs'

  // Autenticación usuario
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      if (user) {
        setUserEmail(user.email);
        setUserName(user.displayName || 'Usuario');
      } else {
        setUserEmail('');
        setUserName('');
      }
    });
    return unsubscribe;
  }, []);

  // Recetas en tiempo real
  useEffect(() => {
    const db = getFirestore();
    const unsubscribe = onSnapshot(collection(db, 'recipes'), (snapshot) => {
      const docs = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      setRecipes(docs);
    });
    return () => unsubscribe();
  }, []);

  // Favoritos desde Firestore en tiempo real
  useEffect(() => {
    if (!auth.currentUser) return;
    const db = getFirestore();
    const unsub = onSnapshot(doc(db, "users", auth.currentUser.uid), (snap) => {
      if (snap.exists() && snap.data().favorites) {
        setFavorites(snap.data().favorites);
      } else {
        setFavorites([]);
      }
    });
    return unsub;
  }, [auth.currentUser]);

  const myRecipes = recipes.filter(r => r.authorId === auth.currentUser?.uid);
  const favoriteRecipes = recipes.filter(r => favorites.includes(r.id));

  const handleLogout = async () => {
    try {
      await signOut(auth);
      Alert.alert('Sesión cerrada', 'Has cerrado tu sesión correctamente.');
      navigation.reset({ index: 0, routes: [{ name: 'Home' }] });
    } catch (error) {
      Alert.alert('Error', 'No se pudo cerrar sesión.');
    }
  };

  const handleSaveProfile = async () => {
    const user = auth.currentUser;
    if (!user) return Alert.alert('Error', 'No hay usuario autenticado.');
    if (!newName.trim()) return Alert.alert('Campo vacío', 'Por favor, ingresa un nuevo nombre.');
    try {
      await updateProfile(user, { displayName: newName });
      setUserName(newName);
      Alert.alert('Éxito', 'Nombre actualizado correctamente.');
      setModalVisible(false);
      setNewName('');
    } catch (error) {
      Alert.alert('Error', 'No se pudo actualizar el nombre. Intenta nuevamente.');
    }
  };

  const handleDelete = async (recipeId) => {
    try {
      const db = getFirestore();
      await deleteDoc(doc(db, 'recipes', recipeId));
      Alert.alert('Eliminada', 'Receta eliminada correctamente.');
    } catch (err) {
      Alert.alert('Error', 'No se pudo eliminar la receta.');
    }
  };

  const handleEdit = (recipe) => {
    navigation.navigate('EditRecipe', { recipe });
  };

  // Renders dinámicos
  const renderList = () => {
    if (currentView === 'mys') {
      return (
        <>
          <Text style={styles.section}>Mis Recetas</Text>
          {myRecipes.length === 0 ? (
            <Text style={{ color: COLOR_TEXT, opacity: 0.7 }}>No has publicado recetas aún.</Text>
          ) : (
            myRecipes.map(item => (
              <View style={styles.card} key={item.id}>
                <Image source={images[item.imageIndex ?? 0]} style={styles.img} />
                <View style={{ flex: 1 }}>
                  <Text style={styles.title}>{item.title}</Text>
                  <Text style={styles.desc} numberOfLines={2}>{item.description}</Text>
                  <View style={{ flexDirection: 'row', gap: 10 }}>
                    <TouchableOpacity style={styles.editBtn} onPress={() => handleEdit(item)}>
                      <Text style={{ color: COLOR_BG2 }}>Editar</Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.deleteBtn} onPress={() => handleDelete(item.id)}>
                      <Text style={{ color: 'white' }}>Borrar</Text>
                    </TouchableOpacity>
                  </View>
                </View>
              </View>
            ))
          )}
        </>
      );
    } else {
      return (
        <>
          <Text style={styles.section}>Favoritos</Text>
          {favoriteRecipes.length === 0 ? (
            <Text style={{ color: COLOR_TEXT, opacity: 0.7 }}>No tienes recetas favoritas.</Text>
          ) : (
            favoriteRecipes.map(item => (
              <View style={styles.card} key={item.id}>
                <Image source={images[item.imageIndex ?? 0]} style={styles.img} />
                <View style={{ flex: 1 }}>
                  <Text style={styles.title}>{item.title}</Text>
                  <Text style={styles.desc} numberOfLines={2}>{item.description}</Text>
                </View>
              </View>
            ))
          )}
        </>
      );
    }
  };

  return (
    <LinearGradient colors={[COLOR_BG1, COLOR_BG2, COLOR_BG3]} style={styles.root}>
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.avatarContainer}>
          <Image source={require('../../assets/icon.png')} style={styles.avatar} />
          <Text style={styles.name}>{userName || 'Usuario'}</Text>
          <Text style={styles.email}>{userEmail || 'Cargando...'}</Text>
        </View>
        <View style={{ flexDirection: 'row', width: '100%', marginBottom: 12, gap: 10 }}>
          <TouchableOpacity
            style={[styles.switchBtn, currentView === 'mys' && styles.switchBtnActive]}
            onPress={() => setCurrentView('mys')}
          >
            <Text style={[styles.switchBtnText, currentView === 'mys' && { color: COLOR_BG2 }]}>Mis Recetas</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.switchBtn, currentView === 'favs' && styles.switchBtnActive]}
            onPress={() => setCurrentView('favs')}
          >
            <Text style={[styles.switchBtnText, currentView === 'favs' && { color: COLOR_BG2 }]}>Mis Recetas Favoritas</Text>
          </TouchableOpacity>
        </View>
        {renderList()}
        <View style={styles.menu}>
          <TouchableOpacity style={styles.menuItem} onPress={() => setModalVisible(true)}>
            <Text style={styles.menuText}>Editar Perfil</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.menuItem} onPress={() => navigation.navigate('Settings')}>
            <Text style={styles.menuText}>Configuración</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.menuItem} onPress={handleLogout}>
            <Text style={[styles.menuText, { color: '#FF6B6B' }]}>Cerrar Sesión</Text>
          </TouchableOpacity>
        </View>
        <Modal visible={modalVisible} transparent animationType="slide">
          <View style={styles.modalContainer}>
            <View style={styles.modalContent}>
              <Text style={styles.modalTitle}>Editar Nombre</Text>
              <TextInput
                style={styles.input}
                placeholder="Nuevo nombre"
                placeholderTextColor="#999"
                value={newName}
                onChangeText={setNewName}
              />
              <View style={styles.modalButtons}>
                <TouchableOpacity style={[styles.modalButton, { backgroundColor: '#5483B3' }]} onPress={handleSaveProfile}>
                  <Text style={styles.modalButtonText}>Guardar</Text>
                </TouchableOpacity>
                <TouchableOpacity style={[styles.modalButton, { backgroundColor: '#999' }]} onPress={() => setModalVisible(false)}>
                  <Text style={styles.modalButtonText}>Cancelar</Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        </Modal>
      </ScrollView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  content: { padding: 26, alignItems: 'center' },
  avatarContainer: { alignItems: 'center', marginBottom: 36 },
  avatar: { width: 128, height: 128, borderRadius: 64, marginBottom: 16 },
  name: { fontSize: 26, fontWeight: '700', color: COLOR_BUTTON },
  email: { fontSize: 16, color: COLOR_TEXT, marginTop: 6 },
  section: { color: COLOR_BUTTON, fontSize: 20, fontWeight: 'bold', marginBottom: 10, marginTop: 20 },
  card: { flexDirection: 'row', backgroundColor: COLOR_BG2, borderRadius: 14, marginBottom: 16, padding: 12, width: '100%' },
  img: { width: 56, height: 56, borderRadius: 12, marginRight: 12 },
  title: { color: COLOR_BUTTON, fontWeight: 'bold', fontSize: 16 },
  desc: { color: COLOR_TEXT },
  editBtn: { backgroundColor: COLOR_BUTTON, borderRadius: 7, paddingHorizontal: 12, paddingVertical: 4, marginTop: 7, marginRight: 6 },
  deleteBtn: { backgroundColor: '#E36363', borderRadius: 7, paddingHorizontal: 12, paddingVertical: 4, marginTop: 7 },
  switchBtn: { flex: 1, backgroundColor: '#203861', alignItems: 'center', borderRadius: 24, paddingVertical: 10 },
  switchBtnActive: { backgroundColor: COLOR_BUTTON },
  switchBtnText: { color: COLOR_BUTTON, fontWeight: '700', fontSize: 16, textAlign: 'center' },
  menu: { width: '100%', marginTop: 38, marginBottom: 18 },
  menuItem: { backgroundColor: COLOR_BG2, paddingVertical: 18, borderRadius: 18, marginBottom: 16, alignItems: 'center' },
  menuText: { color: COLOR_BUTTON, fontSize: 18, fontWeight: '600' },
  logoutButton: { backgroundColor: COLOR_BG1 },
  modalContainer: { flex: 1, backgroundColor: 'rgba(0,0,0,0.6)', justifyContent: 'center', alignItems: 'center' },
  modalContent: { backgroundColor: '#FFF', width: '85%', borderRadius: 20, padding: 24 },
  modalTitle: { fontSize: 20, fontWeight: '700', color: '#052659', marginBottom: 10, textAlign: 'center' },
  input: { borderWidth: 1, borderColor: '#7DA0CA', borderRadius: 10, padding: 10, color: '#000', marginBottom: 20 },
  modalButtons: { flexDirection: 'row', justifyContent: 'space-between' },
  modalButton: { flex: 1, marginHorizontal: 5, padding: 12, borderRadius: 10 },
  modalButtonText: { color: '#fff', textAlign: 'center', fontWeight: '700', fontSize: 16 },
});
