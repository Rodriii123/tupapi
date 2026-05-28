import { useState } from 'react';
import {
  ScrollView,
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  Image,
  ActivityIndicator,
} from 'react-native';
import { router } from 'expo-router';

export default function Galeria() {
  const [busqueda, setBusqueda] = useState('galaxy');
  const [imagenes, setImagenes] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);

  const buscarImagenes = () => {
    if (busqueda.trim() === '') return;

    setLoading(true);

    fetch(`https://images-api.nasa.gov/search?q=${busqueda}&media_type=image`)
      .then((response) => response.json())
      .then((result) => {
        const items = result.collection.items.slice(0, 10);
        setImagenes(items);
        setLoading(false);
      })
      .catch((error) => {
        console.log('Error:', error);
        setLoading(false);
      });
  };

  return (
    <ScrollView style={styles.container}>
      <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
        <Text style={styles.backText}>← Volver</Text>
      </TouchableOpacity>

      <Text style={styles.title}>Galería NASA</Text>

      <Text style={styles.subtitle}>
        Busca imágenes reales del espacio usando la biblioteca de NASA.
      </Text>

      <TextInput
        style={styles.input}
        placeholder="Ejemplo: galaxy, moon, nebula, black hole"
        placeholderTextColor="#9ca3af"
        value={busqueda}
        onChangeText={setBusqueda}
      />

      <TouchableOpacity style={styles.button} onPress={buscarImagenes}>
        <Text style={styles.buttonText}>Buscar imágenes</Text>
      </TouchableOpacity>

      {loading && (
        <View style={styles.loadingBox}>
          <ActivityIndicator size="large" color="#8b5cf6" />
          <Text style={styles.loadingText}>Buscando imágenes...</Text>
        </View>
      )}

      {imagenes.map((item, index) => {
        const titulo = item.data?.[0]?.title;
        const descripcion = item.data?.[0]?.description;
        const imagen = item.links?.[0]?.href;

        return (
          <View key={index} style={styles.card}>
            {imagen && <Image source={{ uri: imagen }} style={styles.image} />}

            <Text style={styles.cardTitle}>{titulo}</Text>

            <Text style={styles.description} numberOfLines={4}>
              {descripcion}
            </Text>
          </View>
        );
      })}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#050816',
    padding: 20,
  },

  backButton: {
    marginTop: 45,
    marginBottom: 15,
  },

  backText: {
    color: '#a78bfa',
    fontSize: 17,
    fontWeight: 'bold',
  },

  title: {
    color: '#ffffff',
    fontSize: 36,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 10,
  },

  subtitle: {
    color: '#cbd5e1',
    fontSize: 16,
    textAlign: 'center',
    marginBottom: 25,
    lineHeight: 23,
  },

  input: {
    backgroundColor: '#111827',
    color: '#ffffff',
    borderRadius: 15,
    padding: 15,
    fontSize: 16,
    borderWidth: 1,
    borderColor: '#374151',
    marginBottom: 15,
  },

  button: {
    backgroundColor: '#7c3aed',
    padding: 15,
    borderRadius: 15,
    marginBottom: 25,
  },

  buttonText: {
    color: '#ffffff',
    textAlign: 'center',
    fontSize: 17,
    fontWeight: 'bold',
  },

  loadingBox: {
    alignItems: 'center',
    marginBottom: 20,
  },

  loadingText: {
    color: '#ffffff',
    marginTop: 10,
  },

  card: {
    backgroundColor: '#111827',
    borderRadius: 20,
    padding: 15,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: '#374151',
  },

  image: {
    width: '100%',
    height: 230,
    borderRadius: 15,
    marginBottom: 12,
  },

  cardTitle: {
    color: '#ffffff',
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 8,
  },

  description: {
    color: '#d1d5db',
    fontSize: 14,
    lineHeight: 21,
  },
});