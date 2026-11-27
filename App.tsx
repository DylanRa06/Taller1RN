import { StatusBar } from 'expo-status-bar';
import { StyleSheet, View } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import CompanyHeader from './src/components/CompanyHeader';
import EmployeeList from './src/components/EmployeeList';

export default function App() {
  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.screen}>
        <StatusBar style="dark" />
        {/* 3 de 10 partes: 30 % del espacio disponible dentro del área segura. */}
        <View style={styles.encabezado}><CompanyHeader /></View>
        {/* 7 de 10 partes: 70 %. La lista se desplaza dentro de esta sección. */}
        <View style={styles.empleados}><EmployeeList /></View>
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: '#eff6ff' },
  encabezado: { flex: 3, flexBasis: 0, minHeight: 0 },
  empleados: { flex: 7, flexBasis: 0, minHeight: 0 },
});
