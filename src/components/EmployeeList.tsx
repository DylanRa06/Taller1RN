import { FlatList, StyleSheet, Text, View } from 'react-native';
import type { ImageSourcePropType } from 'react-native';
import ProfileCard from './ProfileCard';

interface Empleado {
  id: string;
  nombre: string;
  cargo: string;
  imagen: ImageSourcePropType;
}

const EMPLEADOS: Empleado[] = [
  { id: '1', nombre: 'Dylan Ramón', cargo: 'Gerente general', imagen: require('../../assets/images/jefe.jpg') },
  { id: '2', nombre: 'El Pepe', cargo: 'Empleado', imagen: require('../../assets/images/empleado.jpg') },
];

export default function EmployeeList() {
  return (
    <View style={styles.section}>
      <Text style={styles.title}>Nuestro equipo</Text>
      <FlatList
        style={styles.list}
        data={EMPLEADOS}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <ProfileCard nombre={item.nombre} cargo={item.cargo} imagen={item.imagen} />}
        contentContainerStyle={styles.content}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  section: { flex: 1, backgroundColor: '#f8fafc', borderTopLeftRadius: 24, borderTopRightRadius: 24 },
  title: { fontSize: 23, fontWeight: 'bold', color: '#172554', marginHorizontal: 20, marginVertical: 16 },
  list: { flex: 1 },
  content: { paddingHorizontal: 20, paddingBottom: 20 },
});
