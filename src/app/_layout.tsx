import { Stack } from 'expo-router';

export default function RootLayout() {
  return (
    <Stack
      screenOptions={{
        headerStyle: {
          backgroundColor: '#050816',
        },
        headerTintColor: '#ffffff',
        headerTitleStyle: {
          fontWeight: 'bold',
        },
        contentStyle: {
          backgroundColor: '#050816',
        },
      }}
    >
      <Stack.Screen
        name="index"
        options={{
          title: '',
        }}
      />

      <Stack.Screen
        name="planetas"
        options={{
          title: 'Planetas',
        }}
      />

      <Stack.Screen
        name="constelaciones"
        options={{
          title: 'Constelaciones',
        }}
      />

      <Stack.Screen
        name="agujeros-negros"
        options={{
          title: 'Agujeros Negros',
        }}
      />
<Stack.Screen
  name="galeria"
  options={{
    title: 'Galería NASA',
  }}
/>
    <Stack.Screen
  name="detalle-planeta"
  options={{
    title: 'Detalle del planeta',
  }}
/>

      <Stack.Screen
        name="galaxias"
        options={{
          title: 'Galaxias',
        }}
      />

      <Stack.Screen
        name="misiones"
        options={{
          title: 'Misiones NASA',
        }}
      />
    </Stack>
  );
}