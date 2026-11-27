import { Image, StyleSheet, Text, View } from 'react-native';
import type { ImageSourcePropType } from 'react-native';

interface Props {
  nombre: string;
  cargo: string;
  imagen: ImageSourcePropType;
}

export default function ProfileCard({ nombre, cargo, imagen }: Props) {
  return (
    <View style={styles.card}>
      <Image source={imagen} style={styles.image} accessibilityLabel={`Foto de ${nombre}`} />
      <Text style={styles.name}>{nombre}</Text>
      <Text style={styles.role}>{cargo}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: { alignItems: 'center', padding: 20, marginBottom: 16, borderRadius: 18, backgroundColor: '#ffffff', elevation: 3, shadowColor: '#123b73', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.1, shadowRadius: 6 },
  image: { width: 100, height: 100, borderRadius: 50, resizeMode: 'cover', marginBottom: 10, backgroundColor: '#dbeafe' },
  name: { fontSize: 21, fontWeight: 'bold', textAlign: 'center', color: '#172554' },
  role: { fontSize: 15, color: '#475569', textAlign: 'center', marginTop: 4 },
});
