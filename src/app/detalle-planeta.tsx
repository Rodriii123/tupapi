import { ScrollView, View, Text, StyleSheet, TouchableOpacity, Image } from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';

export default function DetallePlaneta() {
  const { nombre, imagen, descripcion } = useLocalSearchParams();

  const detalles: any = {
    Mercurio: {
      distancia: '57.9 millones de km del Sol',
      tamaño: '4,879 km de diámetro',
      temperatura: 'Entre -173 °C y 427 °C',
      tipo: 'Planeta rocoso',
      curiosidad: 'Un año en Mercurio dura solo 88 días terrestres.',
      resumen:
        'Mercurio es el planeta más cercano al Sol. Su superficie está llena de cráteres y soporta temperaturas extremas.',
    },
    Venus: {
      distancia: '108.2 millones de km del Sol',
      tamaño: '12,104 km de diámetro',
      temperatura: 'Aproximadamente 465 °C',
      tipo: 'Planeta rocoso',
      curiosidad: 'Venus gira en dirección contraria a la mayoría de planetas.',
      resumen:
        'Venus es uno de los planetas más calientes del sistema solar debido a su atmósfera densa.',
    },
    Tierra: {
      distancia: '149.6 millones de km del Sol',
      tamaño: '12,742 km de diámetro',
      temperatura: 'Promedio aproximado de 15 °C',
      tipo: 'Planeta rocoso',
      curiosidad: 'Es el único planeta conocido con vida.',
      resumen:
        'La Tierra posee agua líquida, atmósfera rica en oxígeno y condiciones ideales para la vida.',
    },
    Marte: {
      distancia: '227.9 millones de km del Sol',
      tamaño: '6,779 km de diámetro',
      temperatura: 'Promedio aproximado de -63 °C',
      tipo: 'Planeta rocoso',
      curiosidad: 'Tiene el volcán más grande del sistema solar: el Monte Olimpo.',
      resumen:
        'Marte es conocido como el planeta rojo y ha sido explorado por varias misiones espaciales de NASA.',
    },
    Júpiter: {
      distancia: '778.5 millones de km del Sol',
      tamaño: '139,820 km de diámetro',
      temperatura: 'Promedio aproximado de -110 °C',
      tipo: 'Gigante gaseoso',
      curiosidad: 'Es tan grande que podrían caber más de 1,300 Tierras dentro de él.',
      resumen:
        'Júpiter es el planeta más grande del sistema solar y posee una enorme tormenta llamada Gran Mancha Roja.',
    },
    Saturno: {
      distancia: '1,434 millones de km del Sol',
      tamaño: '116,460 km de diámetro',
      temperatura: 'Promedio aproximado de -140 °C',
      tipo: 'Gigante gaseoso',
      curiosidad: 'Sus anillos están formados por hielo, polvo y rocas.',
      resumen:
        'Saturno es famoso por sus impresionantes anillos, visibles incluso con telescopios pequeños.',
    },
    Urano: {
      distancia: '2,871 millones de km del Sol',
      tamaño: '50,724 km de diámetro',
      temperatura: 'Promedio aproximado de -195 °C',
      tipo: 'Gigante helado',
      curiosidad: 'Gira casi acostado sobre su eje.',
      resumen:
        'Urano tiene un color azul verdoso debido al metano en su atmósfera y una rotación muy inclinada.',
    },
    Neptuno: {
      distancia: '4,495 millones de km del Sol',
      tamaño: '49,244 km de diámetro',
      temperatura: 'Promedio aproximado de -200 °C',
      tipo: 'Gigante helado',
      curiosidad: 'Tiene los vientos más rápidos del sistema solar.',
      resumen:
        'Neptuno es el planeta más lejano del Sol y destaca por su color azul intenso y fuertes tormentas.',
    },
  };

  const nombrePlaneta = String(nombre);
  const info = detalles[nombrePlaneta];

  return (
    <ScrollView style={styles.container}>
      <View style={styles.heroCard}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => router.replace('/planetas')}
        >
          <Text style={styles.backText}>← Volver a planetas</Text>
        </TouchableOpacity>

        <Text style={styles.badge}>PLANETA DEL SISTEMA SOLAR</Text>

        <Text style={styles.title}>{nombre}</Text>

        <Text style={styles.subtitle}>{info?.tipo}</Text>

        <Image
          source={{ uri: String(imagen) }}
          style={styles.image}
          resizeMode="contain"
        />
      </View>

      <View style={styles.statsGrid}>
        <View style={styles.statCard}>
          <Text style={styles.statEmoji}>☀️</Text>
          <Text style={styles.statLabel}>Distancia al Sol</Text>
          <Text style={styles.statValue}>{info?.distancia}</Text>
        </View>

        <View style={styles.statCard}>
          <Text style={styles.statEmoji}>📏</Text>
          <Text style={styles.statLabel}>Diámetro</Text>
          <Text style={styles.statValue}>{info?.tamaño}</Text>
        </View>

        <View style={styles.statCard}>
          <Text style={styles.statEmoji}>🌡️</Text>
          <Text style={styles.statLabel}>Temperatura</Text>
          <Text style={styles.statValue}>{info?.temperatura}</Text>
        </View>

        <View style={styles.statCard}>
          <Text style={styles.statEmoji}>🪐</Text>
          <Text style={styles.statLabel}>Tipo</Text>
          <Text style={styles.statValue}>{info?.tipo}</Text>
        </View>
      </View>

      <View style={styles.card}>
        <Text style={styles.sectionTitle}>Descripción</Text>
        <Text style={styles.description}>{descripcion}</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.sectionTitle}>Resumen</Text>
        <Text style={styles.description}>{info?.resumen}</Text>
      </View>

      <View style={styles.curiosityCard}>
        <Text style={styles.curiosityTitle}>💡 Dato curioso</Text>
        <Text style={styles.curiosityText}>{info?.curiosidad}</Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#050816',
  },

  heroCard: {
    backgroundColor: '#000000',
    padding: 20,
    paddingBottom: 25,
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
  },

  backButton: {
    marginTop: 20,
    marginBottom: 20,
  },

  backText: {
    color: '#a78bfa',
    fontSize: 17,
    fontWeight: 'bold',
  },

  badge: {
    alignSelf: 'center',
    color: '#c4b5fd',
    fontSize: 13,
    fontWeight: 'bold',
    backgroundColor: '#1f2937',
    paddingVertical: 7,
    paddingHorizontal: 14,
    borderRadius: 20,
    marginBottom: 15,
  },

  title: {
    color: '#ffffff',
    fontSize: 42,
    fontWeight: 'bold',
    textAlign: 'center',
  },

  subtitle: {
    color: '#cbd5e1',
    fontSize: 17,
    textAlign: 'center',
    marginTop: 6,
    marginBottom: 20,
  },

  image: {
    width: '100%',
    height: 330,
    borderRadius: 24,
    backgroundColor: '#000000',
  },

  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
    padding: 20,
  },

  statCard: {
    width: '48%',
    backgroundColor: '#111827',
    borderRadius: 20,
    padding: 16,
    borderWidth: 1,
    borderColor: '#374151',
  },

  statEmoji: {
    fontSize: 26,
    marginBottom: 8,
  },

  statLabel: {
    color: '#9ca3af',
    fontSize: 13,
    marginBottom: 5,
  },

  statValue: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: 'bold',
    lineHeight: 22,
  },

  card: {
    backgroundColor: '#111827',
    borderRadius: 22,
    padding: 18,
    marginHorizontal: 20,
    marginBottom: 18,
    borderWidth: 1,
    borderColor: '#374151',
  },

  sectionTitle: {
    color: '#ffffff',
    fontSize: 23,
    fontWeight: 'bold',
    marginBottom: 10,
  },

  description: {
    color: '#d1d5db',
    fontSize: 16,
    lineHeight: 24,
  },

  curiosityCard: {
    backgroundColor: '#2e1065',
    borderRadius: 22,
    padding: 18,
    marginHorizontal: 20,
    marginBottom: 40,
    borderWidth: 1,
    borderColor: '#7c3aed',
  },

  curiosityTitle: {
    color: '#ffffff',
    fontSize: 23,
    fontWeight: 'bold',
    marginBottom: 10,
  },

  curiosityText: {
    color: '#ddd6fe',
    fontSize: 16,
    lineHeight: 24,
  },
});