import { useEffect, useState } from 'react';
import {
  ScrollView,
  View,
  Text,
  Image,
  StyleSheet,
  ActivityIndicator,
} from 'react-native';

type Mision = {
  busqueda: string;
  titulo: string;
  descripcion: string;
};

type MisionConImagen = {
  titulo: string;
  descripcion: string;
  imagen: string;
};

export default function MisionesNASA() {
  const [misiones, setMisiones] = useState<MisionConImagen[]>([]);
  const [loading, setLoading] = useState(true);

  const datosMisiones: Mision[] = [
    {
      busqueda: 'apollo 11 moon landing',
      titulo: 'Misión Apolo 11',
      descripcion:
        'Fue la primera misión tripulada que llevó seres humanos a la superficie lunar.',
    },
    {
      busqueda: 'artemis nasa moon',
      titulo: 'Misión Artemis',
      descripcion:
        'Programa espacial que busca regresar a la Luna y preparar futuros viajes a Marte.',
    },
    {
      busqueda: 'perseverance rover mars',
      titulo: 'Rover Perseverance',
      descripcion:
        'Vehículo explorador enviado a Marte para estudiar rocas y buscar señales de vida antigua.',
    },
    {
      busqueda: 'curiosity rover mars',
      titulo: 'Rover Curiosity',
      descripcion:
        'Robot explorador que analiza el suelo, el clima y la geología del planeta Marte.',
    },
    {
      busqueda: 'hubble space telescope galaxy',
      titulo: 'Telescopio Espacial Hubble',
      descripcion:
        'Observatorio espacial que ha capturado galaxias, nebulosas y zonas profundas del universo.',
    },
    {
      busqueda: 'james webb space telescope',
      titulo: 'Telescopio James Webb',
      descripcion:
        'Telescopio espacial diseñado para observar galaxias lejanas, estrellas jóvenes y exoplanetas.',
    },
    {
      busqueda: 'voyager spacecraft',
      titulo: 'Misión Voyager',
      descripcion:
        'Sondas espaciales enviadas para explorar los planetas exteriores y viajar al espacio interestelar.',
    },
    {
      busqueda: 'cassini spacecraft saturn',
      titulo: 'Misión Cassini',
      descripcion:
        'Misión que estudió Saturno, sus anillos y varias de sus lunas más importantes.',
    },
    {
      busqueda: 'juno spacecraft jupiter',
      titulo: 'Misión Juno',
      descripcion:
        'Sonda espacial enviada para estudiar la atmósfera, el campo magnético y la estructura de Júpiter.',
    },
    {
      busqueda: 'parker solar probe sun',
      titulo: 'Sonda Solar Parker',
      descripcion:
        'Nave espacial creada para acercarse al Sol y estudiar su corona y viento solar.',
    },
    {
      busqueda: 'international space station nasa',
      titulo: 'Estación Espacial Internacional',
      descripcion:
        'Laboratorio orbital donde astronautas realizan experimentos científicos en microgravedad.',
    },
    {
      busqueda: 'space shuttle nasa',
      titulo: 'Transbordador Espacial',
      descripcion:
        'Programa de naves reutilizables que transportó astronautas, satélites y equipos al espacio.',
    },
  ];

  useEffect(() => {
    Promise.all(
      datosMisiones.map(mision =>
        fetch(
          `https://images-api.nasa.gov/search?q=${encodeURIComponent(
            mision.busqueda
          )}&media_type=image`
        )
          .then(response => response.json())
          .then(result => {
            const item = result.collection.items.find(
              (elemento: any) => elemento.links && elemento.links[0].href
            );

            return {
              titulo: mision.titulo,
              descripcion: mision.descripcion,
              imagen: item ? item.links[0].href : '',
            };
          })
      )
    )
      .then(resultados => {
        const datosFiltrados = resultados.filter(item => item.imagen !== '');
        setMisiones(datosFiltrados);
        setLoading(false);
      })
      .catch(error => {
        console.log(error);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#ffffff" />
      </View>
    );
  }

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Misiones NASA</Text>

      {misiones.map((item, index) => (
        <View key={index} style={styles.card}>
          <Image
            source={{ uri: item.imagen }}
            style={styles.image}
            resizeMode="contain"
          />

          <View style={styles.content}>
            <Text style={styles.name}>{item.titulo}</Text>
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
  center: {
    flex: 1,
    backgroundColor: '#050816',
    justifyContent: 'center',
    alignItems: 'center',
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
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  description: {
    color: '#d1d5db',
    fontSize: 15,
    lineHeight: 22,
  },
});