/**
 * Estilos personalizados para la aplicación que reemplazan las clases de estilo no compatibles
 * con la nueva versión de react-native-web
 */

import { StyleSheet } from 'react-native';

export const appStyles = StyleSheet.create({
  // Sombras compatibles
  shadowSoft: {
    shadowColor: 'rgba(0, 0, 0, 0.1)',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 1,
    shadowRadius: 20,
    elevation: 5,
  },
  shadowLg: {
    shadowColor: 'rgba(0, 0, 0, 0.15)',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 1,
    shadowRadius: 10,
    elevation: 4,
  },
  shadowGlow: {
    shadowColor: 'rgba(34, 93, 246, 0.3)',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 1,
    shadowRadius: 20,
    elevation: 6,
  },
});
