import { View, StyleSheet } from 'react-native';
import { Text, Button } from 'react-native-paper';
import { router } from 'expo-router';

export default function NotFoundScreen() {
  return (
    <View style={styles.container}>
      <Text variant="headlineMedium">Pantalla no encontrada</Text>
      <Text variant="bodyLarge" style={styles.message}>
        La página que buscas no existe.
      </Text>
      <Button mode="contained" onPress={() => router.replace('/')} style={styles.button}>
        Volver al inicio
      </Button>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  message: {
    marginTop: 8,
    marginBottom: 24,
    color: '#666',
    textAlign: 'center',
  },
  button: {
    marginTop: 16,
  },
});
