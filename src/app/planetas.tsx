import { ScrollView, View, Text, StyleSheet, TouchableOpacity, Image } from 'react-native';
import { router } from 'expo-router';

export default function Planetas() {
  const planetas = [
    {
      nombre: 'Mercurio',
      imagen: 'https://upload.wikimedia.org/wikipedia/commons/4/4a/Mercury_in_true_color.jpg',
      descripcion: 'Es el planeta más cercano al Sol y uno de los más pequeños del sistema solar.',
    },
    {
      nombre: 'Venus',
      imagen: 'https://upload.wikimedia.org/wikipedia/commons/e/e5/Venus-real_color.jpg',
      descripcion: 'Es un planeta muy caliente por su atmósfera densa.',
    },
    {
      nombre: 'Tierra',
      imagen: 'https://upload.wikimedia.org/wikipedia/commons/9/97/The_Earth_seen_from_Apollo_17.jpg',
      descripcion: 'Es nuestro planeta y el único conocido con vida.',
    },
    {
      nombre: 'Marte',
      imagen: 'https://upload.wikimedia.org/wikipedia/commons/0/02/OSIRIS_Mars_true_color.jpg',
      descripcion: 'Conocido como el planeta rojo. Ha sido explorado por robots de la NASA.',
    },
    {
      nombre: 'Júpiter',
      imagen: 'https://upload.wikimedia.org/wikipedia/commons/e/e2/Jupiter.jpg',
      descripcion: 'Es el planeta más grande del sistema solar.',
    },
    {
      nombre: 'Saturno',
      imagen: 'https://upload.wikimedia.org/wikipedia/commons/c/c7/Saturn_during_Equinox.jpg',
      descripcion: 'Es famoso por sus grandes anillos formados por hielo y rocas.',
    },
    {
      nombre: 'Urano',
      imagen: 'https://upload.wikimedia.org/wikipedia/commons/3/3d/Uranus2.jpg',
      descripcion: 'Tiene un color azul verdoso y gira de lado.',
    },
    {
      nombre: 'Neptuno',
      imagen: 'https://upload.wikimedia.org/wikipedia/commons/5/56/Neptune_Full.jpg',
      descripcion: 'Es el planeta más lejano del Sol y tiene vientos muy fuertes.',
    },
  ];

  return (
    <ScrollView style={styles.container}>
      <TouchableOpacity
        style={styles.backButton}
        onPress={() => router.replace('/')}
      >
        <Text style={styles.backText}>← Volver al inicio</Text>
      </TouchableOpacity>

      <Text style={styles.title}>Planetas</Text>

      <Text style={styles.subtitle}>
        Presiona un planeta para ver su imagen completa y más información.
      </Text>

      {planetas.map((planeta, index) => (
        <TouchableOpacity
          key={index}
          style={styles.card}
          activeOpacity={0.8}
          onPress={() =>
            router.push({
              pathname: '/detalle-planeta',
              params: {
                nombre: planeta.nombre,
                imagen: planeta.imagen,
                descripcion: planeta.descripcion,
              },
            })
          }
        >
          <Image
            source={{ uri: planeta.imagen }}
            style={styles.image}
            resizeMode="contain"
          />

          <View style={styles.info}>
            <Text style={styles.name}>{planeta.nombre}</Text>
            <Text style={styles.description}>{planeta.descripcion}</Text>
            <Text style={styles.more}>Tocar para ver más →</Text>
          </View>
        </TouchableOpacity>
      ))}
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

  card: {
    backgroundColor: '#111827',
    borderRadius: 20,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: '#374151',
    overflow: 'hidden',
  },

  image: {
    width: '100%',
    height: 230,
    backgroundColor: '#000000',
  },

  info: {
    padding: 15,
  },

  name: {
    color: '#ffffff',
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 6,
  },

  description: {
    color: '#d1d5db',
    fontSize: 15,
    lineHeight: 22,
  },

  more: {
    color: '#a78bfa',
    fontSize: 15,
    fontWeight: 'bold',
    marginTop: 10,
  },
});