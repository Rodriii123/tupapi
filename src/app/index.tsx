import { useEffect, useState } from 'react';
import { router } from 'expo-router';
import {
  View,
  Text,
  Image,
  ActivityIndicator,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  TextInput,
} from 'react-native';

export default function App() {
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const [busqueda, setBusqueda] = useState('');
  const [imagenes, setImagenes] = useState<any[]>([]);
  const [loadingBusqueda, setLoadingBusqueda] = useState(false);

  const API_KEY = 'zZUsA9VumGuNdCY7yalSYpVMvavRr803DPMh0IfV';

  useEffect(() => {
    fetch(`https://api.nasa.gov/planetary/apod?api_key=${API_KEY}`)
      .then((response) => response.json())
      .then((result) => {
        setData(result);
        setLoading(false);
      })
      .catch((error) => {
        console.log('Error:', error);
        setError('No se pudo cargar la información de NASA');
        setLoading(false);
      });
  }, []);

  const buscarImagenes = () => {
    if (busqueda.trim() === '') {
      return;
    }

    setLoadingBusqueda(true);

    fetch(
      `https://images-api.nasa.gov/search?q=${encodeURIComponent(
        busqueda
      )}&media_type=image`
    )
      .then((response) => response.json())
      .then((result) => {
        const items = result.collection.items.slice(0, 6);
        setImagenes(items);
        setLoadingBusqueda(false);
      })
      .catch((error) => {
        console.log('Error:', error);
        setLoadingBusqueda(false);
      });
  };

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#8b5cf6" />
        <Text style={styles.loadingText}>Cargando datos de NASA...</Text>
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.center}>
        <Text style={styles.errorText}>{error}</Text>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container}>
      <View style={styles.hero}>
        <Text style={styles.heroEmoji}>🚀:</Text>

        <Text style={styles.mainTitle}>Explorador del Universo</Text>

        <Text style={styles.subtitle}>
          Descubre planetas, constelaciones, agujeros negros, galaxias, imágenes reales y misiones espaciales con NASA.
        </Text>
      </View>

      <View style={styles.searchBox}>
        <Text style={styles.searchTitle}>🔎 Buscar imágenes de NASA</Text>

        <Text style={styles.searchSubtitle}>
          Escribe un tema espacial y encuentra imágenes reales de la biblioteca de NASA.
        </Text>

        <View style={styles.searchRow}>
          <TextInput
            style={styles.input}
            placeholder="Ejemplo: galaxy, moon, nebula..."
            placeholderTextColor="#9ca3af"
            value={busqueda}
            onChangeText={setBusqueda}
          />

          <TouchableOpacity
            style={styles.smallButton}
            onPress={buscarImagenes}
            activeOpacity={0.7}
          >
            <Text style={styles.smallButtonText}>Buscar</Text>
          </TouchableOpacity>
        </View>

        {loadingBusqueda && (
          <View style={styles.searchLoading}>
            <ActivityIndicator size="large" color="#8b5cf6" />
            <Text style={styles.loadingText}>Buscando imágenes...</Text>
          </View>
        )}

        {imagenes.length > 0 && (
          <Text style={styles.resultsTitle}>Resultados encontrados</Text>
        )}

        {imagenes.map((item, index) => {
          const titulo = item.data?.[0]?.title;
          const descripcion = item.data?.[0]?.description;
          const imagen = item.links?.[0]?.href;

          return (
            <View key={index} style={styles.resultCard}>
              {imagen && (
                <Image source={{ uri: imagen }} style={styles.resultImage} />
              )}

              <Text style={styles.resultTitle}>{titulo}</Text>

              <Text style={styles.resultDescription} numberOfLines={3}>
                {descripcion}
              </Text>
            </View>
          );
        })}
      </View>

      <View style={styles.card}>
        <Text style={styles.sectionTitle}>🌠 Imagen astronómica del día</Text>

        {data?.media_type === 'image' ? (
          <Image source={{ uri: data.url }} style={styles.image} />
        ) : (
          <View style={styles.videoBox}>
            <Text style={styles.videoText}>
              Hoy NASA publicó un video. Puedes verlo desde su página oficial.
            </Text>
          </View>
        )}

        <Text style={styles.title}>{data?.title}</Text>
        <Text style={styles.date}>{data?.date}</Text>
        <Text style={styles.description}>{data?.explanation}</Text>
      </View>

      <Text style={styles.sectionTitle}>Explora más temas</Text>

      <View style={styles.grid}>
        <TouchableOpacity
          style={styles.optionCard}
          activeOpacity={0.7}
          onPress={() => router.push('/planetas')}
        >
          <Text style={styles.emoji}>🪐</Text>
          <Text style={styles.optionTitle}>Planetas</Text>
          <Text style={styles.optionDescription}>
            Conoce los planetas del sistema solar y sus características.
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.optionCard}
          activeOpacity={0.7}
          onPress={() => router.push('/constelaciones')}
        >
          <Text style={styles.emoji}>✨</Text>
          <Text style={styles.optionTitle}>Constelaciones</Text>
          <Text style={styles.optionDescription}>
            Aprende sobre las figuras formadas por estrellas.
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.optionCard}
          activeOpacity={0.7}
          onPress={() => router.push('/agujeros-negros')}
        >
          <Text style={styles.emoji}>⚫</Text>
          <Text style={styles.optionTitle}>Agujeros negros</Text>
          <Text style={styles.optionDescription}>
            Descubre los objetos más misteriosos del universo.
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.optionCard}
          activeOpacity={0.7}
          onPress={() => router.push('/galaxias')}
        >
          <Text style={styles.emoji}>🌌</Text>
          <Text style={styles.optionTitle}>Galaxias</Text>
          <Text style={styles.optionDescription}>
            Explora galaxias, nebulosas y otros cuerpos celestes.
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.optionCard}
          activeOpacity={0.7}
          onPress={() => router.push('/misiones')}
        >
          <Text style={styles.emoji}>🚀</Text>
          <Text style={styles.optionTitle}>Misiones NASA</Text>
          <Text style={styles.optionDescription}>
            Conoce algunas misiones espaciales importantes.
          </Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#050816',
    padding: 20,
  },

  center: {
    flex: 1,
    backgroundColor: '#050816',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },

  loadingText: {
    color: '#ffffff',
    fontSize: 16,
    marginTop: 15,
  },

  errorText: {
    color: '#f87171',
    fontSize: 18,
    textAlign: 'center',
  },

  hero: {
    marginTop: 35,
    marginBottom: 25,
    alignItems: 'center',
  },

  heroEmoji: {
    fontSize: 45,
    marginBottom: 8,
  },

  mainTitle: {
    color: '#ffffff',
    fontSize: 36,
    fontWeight: 'bold',
    textAlign: 'center',
  },

  subtitle: {
    color: '#cbd5e1',
    fontSize: 16,
    textAlign: 'center',
    marginTop: 12,
    lineHeight: 24,
  },

  searchBox: {
    backgroundColor: '#111827',
    borderRadius: 22,
    padding: 18,
    marginBottom: 30,
    borderWidth: 1,
    borderColor: '#374151',
  },

  searchTitle: {
    color: '#ffffff',
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 6,
  },

  searchSubtitle: {
    color: '#cbd5e1',
    fontSize: 14,
    lineHeight: 20,
    marginBottom: 15,
  },

  searchRow: {
    flexDirection: 'row',
    gap: 10,
    marginBottom: 5,
  },

  input: {
    flex: 1,
    backgroundColor: '#050816',
    color: '#ffffff',
    borderRadius: 15,
    padding: 15,
    fontSize: 15,
    borderWidth: 1,
    borderColor: '#374151',
  },

  smallButton: {
    backgroundColor: '#7c3aed',
    paddingHorizontal: 18,
    borderRadius: 15,
    justifyContent: 'center',
  },

  smallButtonText: {
    color: '#ffffff',
    fontWeight: 'bold',
    fontSize: 15,
  },

  searchLoading: {
    alignItems: 'center',
    marginTop: 15,
    marginBottom: 15,
  },

  resultsTitle: {
    color: '#ffffff',
    fontSize: 19,
    fontWeight: 'bold',
    marginTop: 18,
    marginBottom: 15,
  },

  resultCard: {
    backgroundColor: '#1f2937',
    borderRadius: 18,
    padding: 14,
    marginBottom: 15,
  },

  resultImage: {
    width: '100%',
    height: 230,
    borderRadius: 15,
    marginBottom: 10,
  },

  resultTitle: {
    color: '#ffffff',
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 6,
  },

  resultDescription: {
    color: '#d1d5db',
    fontSize: 14,
    lineHeight: 21,
  },

  card: {
    backgroundColor: '#111827',
    borderRadius: 22,
    padding: 18,
    marginBottom: 30,
  },

  sectionTitle: {
    color: '#ffffff',
    fontSize: 23,
    fontWeight: 'bold',
    marginBottom: 15,
  },

  image: {
    width: '100%',
    height: 260,
    borderRadius: 18,
    marginBottom: 15,
  },

  videoBox: {
    backgroundColor: '#1f2937',
    padding: 20,
    borderRadius: 18,
    marginBottom: 15,
  },

  videoText: {
    color: '#facc15',
    fontSize: 16,
    textAlign: 'center',
  },

  title: {
    color: '#ffffff',
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 6,
  },

  date: {
    color: '#a78bfa',
    fontSize: 14,
    marginBottom: 12,
  },

  description: {
    color: '#d1d5db',
    fontSize: 15,
    lineHeight: 23,
  },

  grid: {
    gap: 15,
    marginBottom: 50,
  },

  optionCard: {
    backgroundColor: '#1f2937',
    borderRadius: 20,
    padding: 18,
    borderWidth: 1,
    borderColor: '#374151',
  },

  emoji: {
    fontSize: 36,
    marginBottom: 10,
  },

  optionTitle: {
    color: '#ffffff',
    fontSize: 21,
    fontWeight: 'bold',
    marginBottom: 6,
  },

  optionDescription: {
    color: '#cbd5e1',
    fontSize: 15,
    lineHeight: 22,
  },
});