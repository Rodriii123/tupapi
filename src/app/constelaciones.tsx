import { ScrollView, View, Text, Image, StyleSheet } from 'react-native';

const constelaciones = [
  {
    nombre: 'Orión',
    imagen: 'https://images-assets.nasa.gov/image/GSFC_20171208_Archive_e000296/GSFC_20171208_Archive_e000296~large.jpg',
    descripcion: 'Una de las constelaciones más conocidas del cielo nocturno.',
  },
  {
    nombre: 'Osa Mayor',
    imagen: 'https://images-assets.nasa.gov/image/PIA18033/PIA18033~large.jpg',
    descripcion: 'Constelación famosa por contener el Gran Carro.',
  },
  {
    nombre: 'Escorpio',
    imagen: 'https://images-assets.nasa.gov/image/PIA04217/PIA04217~large.jpg',
    descripcion: 'Constelación brillante con forma de escorpión.',
  },
  {
    nombre: 'Casiopea',
    imagen: 'https://images-assets.nasa.gov/image/PIA15416/PIA15416~large.jpg',
    descripcion: 'Constelación reconocida por su forma de W.',
  },
  {
    nombre: 'Cruz del Sur',
    imagen: 'https://images-assets.nasa.gov/image/GSFC_20171208_Archive_e001204/GSFC_20171208_Archive_e001204~large.jpg',
    descripcion: 'Constelación muy conocida en el hemisferio sur.',
  },
  {
    nombre: 'Leo',
    imagen: 'https://images-assets.nasa.gov/image/PIA09178/PIA09178~large.jpg',
    descripcion: 'Constelación asociada con la figura de un león.',
  },
  {
    nombre: 'Tauro',
    imagen: 'https://images-assets.nasa.gov/image/PIA21421/PIA21421~large.jpg',
    descripcion: 'Constelación donde se encuentra el cúmulo de las Pléyades.',
  },
  {
    nombre: 'Sagitario',
    imagen: 'https://images-assets.nasa.gov/image/PIA12348/PIA12348~large.jpg',
    descripcion: 'Constelación ubicada hacia el centro de la Vía Láctea.',
  },
];

export default function Constelaciones() {
  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Constelaciones</Text>

      {constelaciones.map((item, index) => (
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
    backgroundColor: '#050816',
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