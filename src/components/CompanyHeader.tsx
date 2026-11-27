import { Image, StyleSheet, Text, View } from 'react-native';

export default function CompanyHeader() {
  return (
    <View style={styles.header}>
      <Image source={require('../../assets/images/darmon.jpg')} style={styles.logo} accessibilityLabel="Logo de Darmon" />
      <Text style={styles.name}>DARMON</Text>
      <Text style={styles.slogan}>Soluciones tecnológicas para tu futuro</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  header: { flex: 1, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 16 },
  logo: { width: 120, height: 120, borderRadius: 60, resizeMode: 'cover', backgroundColor: '#dbeafe' },
  name: { fontSize: 24, fontWeight: '800', color: '#123b73', letterSpacing: 3, marginTop: 4 },
  slogan: { fontSize: 13, fontWeight: 'bold', color: '#374151', textAlign: 'center', marginTop: 4 },
});
