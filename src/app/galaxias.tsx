import { ScrollView, View, Text, Image, StyleSheet } from 'react-native';

const galaxias = [
  {
    nombre: 'Vía Láctea',
    imagen: 'https://images-assets.nasa.gov/image/PIA12348/PIA12348~large.jpg',
    descripcion: 'Galaxia donde se encuentra nuestro Sistema Solar.',
  },
  {
    nombre: 'Andrómeda',
    imagen: 'https://images-assets.nasa.gov/image/PIA04921/PIA04921~large.jpg',
    descripcion: 'Galaxia espiral más cercana a la Vía Láctea.',
  },
  {
    nombre: 'Galaxia del Sombrero',
    imagen: 'https://images-assets.nasa.gov/image/PIA15254/PIA15254~large.jpg',
    descripcion: 'Galaxia famosa por su forma parecida a un sombrero.',
  },
  {
    nombre: 'Galaxia Whirlpool',
    imagen: 'https://images-assets.nasa.gov/image/PIA17563/PIA17563~large.jpg',
    descripcion: 'Una galaxia espiral muy estudiada por los astrónomos.',
  },
  {
    nombre: 'Galaxia del Triángulo',
    imagen: 'https://images-assets.nasa.gov/image/PIA21421/PIA21421~large.jpg',
    descripcion: 'Una galaxia cercana dentro del Grupo Local.',
  },
  {
    nombre: 'Galaxias en Colisión',
    imagen: 'https://images-assets.nasa.gov/image/PIA04625/PIA04625~large.jpg',
    descripcion: 'Cuando dos galaxias interactúan por la gravedad.',
  },
  {
    nombre: 'Galaxia Espiral',
    imagen: 'https://images-assets.nasa.gov/image/PIA07906/PIA07906~large.jpg',
    descripcion: 'Tipo de galaxia con brazos brillantes que giran alrededor de su centro.',
  },
  {
    nombre: 'Galaxia Elíptica',
    imagen: 'https://images-assets.nasa.gov/image/PIA08653/PIA08653~large.jpg',
    descripcion: 'Galaxia de forma redondeada y con muchas estrellas antiguas.',
  },
];

export default function Galaxias() {
  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Galaxias</Text>

      {galaxias.map((item, index) => (
        <View key={index} style={styles.card}>
          <Image
            source={{ uri: item.imagen }}
            style={styles.image}
            resizeMode="contain"
          />

          <View style={styles.content}>
            <Text style={styles.name}>{item.nombre}</Text>
            <Text style={styles.description}>{item.descripcion}</Text>
          </View>
        </View>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#030712',
  },
  title: {
    fontSize: 30,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 20,
    textAlign: 'center',
  },
  card: {
    backgroundColor: '#111827',
    borderRadius: 18,
    marginBottom: 22,
    overflow: 'hidden',
  },
  image: {
    width: '100%',
    height: 260,
    backgroundColor: '#000',
  },
  content: {
    padding: 15,
  },
  name: {
    color: '#fff',
    fontSize: 23,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  description: {
    color: '#d1d5db',
    fontSize: 16,
    lineHeight: 23,
  },
});