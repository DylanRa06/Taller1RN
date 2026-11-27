# Darmon — Taller 1 de React Native

Empresa de tecnología. Directorio de Dylan Ramón (gerente general) y El Pepe (empleado).

## Ejecutar desde Git Bash

```bash
npm install
npx expo start
```

Escanear el QR con Expo Go. En PowerShell se puede usar `npm.cmd` y `npx.cmd`.

## Imágenes

Las imágenes actuales son marcadores con iniciales. Reemplaza los archivos dentro de `assets/images` por tus imágenes reales, manteniendo exactamente los nombres y el formato JPEG:

- `darmon.jpg`: logo.
- `jefe.jpg`: Dylan Ramón.
- `empleado.jpg`: El Pepe.

## Componentes

- `CompanyHeader.tsx`: logo circular de 120 × 120, nombre y eslogan.
- `ProfileCard.tsx`: tarjeta reutilizable con propiedades nombre, cargo e imagen.
- `EmployeeList.tsx`: datos estáticos y lista desplazable con FlatList.
- `App.tsx`: SafeAreaProvider y SafeAreaView; secciones flex 3 y 7 para distribuir el espacio seguro en 30 % y 70 %. Sin navegación.

## Validación

```bash
npx tsc --noEmit
npx expo lint
npx expo export --platform android
```

Para entregar el taller, toma capturas reales del celular y de App.tsx en VS Code. El enunciado pide construir manualmente el componente y permite ayuda de IA en estilos: revisa y comprende el código antes de presentarlo y respeta esa condición en tu entrega.
