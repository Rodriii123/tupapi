import { ScrollView, View, Text, Image, StyleSheet } from 'react-native';

const agujerosNegros = [
  {
    nombre: 'Agujero Negro Supermasivo',
    imagen: 'https://images-assets.nasa.gov/image/PIA16695/PIA16695~large.jpg',
    descripcion: 'Objeto cósmico con una gravedad extremadamente fuerte.',
  },
  {
    nombre: 'Disco de Acreción',
    imagen: 'https://images-assets.nasa.gov/image/PIA20051/PIA20051~large.jpg',
    descripcion: 'Material caliente que gira alrededor de un agujero negro.',
  },
  {
    nombre: 'Chorro Relativista',
    imagen: 'https://images-assets.nasa.gov/image/PIA20912/PIA20912~large.jpg',
    descripcion: 'Potentes chorros de energía expulsados cerca de algunos agujeros negros.',
  },
  {
    nombre: 'Cygnus X-1',
    imagen: 'https://images-assets.nasa.gov/image/PIA06567/PIA06567~large.jpg',
    descripcion: 'Uno de los agujeros negros más conocidos de nuestra galaxia.',
  },
  {
    nombre: 'Sagitario A*',
    imagen: 'https://images-assets.nasa.gov/image/PIA17563/PIA17563~large.jpg',
    descripcion: 'Agujero negro supermasivo en el centro de la Vía Láctea.',
  },
  {
    nombre: 'Agujero Negro Estelar',
    imagen: 'https://images-assets.nasa.gov/image/PIA01884/PIA01884~large.jpg',
    descripcion: 'Se forma cuando una estrella masiva colapsa al final de su vida.',
  },
  {
    nombre: 'Lente Gravitacional',
    imagen: 'https://images-assets.nasa.gov/image/PIA23645/PIA23645~large.jpg',
    descripcion: 'La gravedad de objetos masivos puede deformar la luz del espacio.',
  },
  {
    nombre: 'Materia Cósmica',
    imagen: 'https://images-assets.nasa.gov/image/PIA22921/PIA22921~large.jpg',
    descripcion: 'Gas, polvo y energía interactuando cerca de regiones extremas.',
  },
];

export default function AgujerosNegros() {
  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Agujeros Negros</Text>

      {agujerosNegros.map((item, index) => (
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
    backgroundColor: '#020617',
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