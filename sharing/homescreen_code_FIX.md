## Código Corregido para la Pantalla Principal

**Archivo a reemplazar:** `/home/nitro/Documentos/appalimensano/ejemplo4/nutriguia4/app/(tabs)/index.tsx`

**Instrucción:** Borra todo el contenido de ese archivo y reemplázalo con el siguiente código. Se ha añadido el punto y coma que faltaba y que causaba el error.

```tsx
import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Dimensions } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { router, useLocalSearchParams } from 'expo-router';

const allConditionsData = [
    { id: 'weight-control', title: 'Control de Peso', description: 'Planes para sobrepeso y obesidad', gradient: ['#34D399', '#059669'], icon: '⚖️' },
    { id: 'diabetes', title: 'Diabetes Tipo 2', description: 'Control efectivo del azúcar en sangre', gradient: ['#3B82F6', '#1D4ED8'], icon: '🩸' },
    { id: 'hypertension', title: 'Hipertensión Arterial', description: 'Reduce la presión arterial naturalmente', gradient: ['#EF4444', '#B91C1C'], icon: '💓' },
    { id: 'colesterol', title: 'Colesterol Elevado', description: 'Mejora tus niveles de colesterol', gradient: ['#F97316', '#C2410C'], icon: '❤️' },
    { id: 'irritable-bowel', title: 'Síndrome de Intestino Irritable', description: 'Manejo de síntomas y dieta FODMAP', gradient: ['#8B5CF6', '#6D28D9'], icon: '🍃' },
    { id: 'celiac', title: 'Celiaquía', description: 'Vive bien con una dieta sin gluten', gradient: ['#EC4899', '#BE185D'], icon: '🌾' },
    { id: 'anemia', title: 'Anemia', description: 'Aumenta tus niveles de hierro y energía', gradient: ['#6B7280', '#374151'], icon: '🩸' },
    { id: 'osteoporosis', title: 'Osteoporosis', description: 'Fortalece tus huesos con calcio y vitamina D', gradient: ['#818CF8', '#4F46E5'], icon: '🦴' },
    { id: 'uric-acid', title: 'Ácido Úrico Elevado', description: 'Control de la gota y dieta baja en purinas', gradient: ['#FCD34D', '#F59E0B'], icon: '⚡' },
    { id: 'renal-disease', title: 'Enfermedad Renal Crónica', description: 'Cuida tus riñones con la dieta adecuada', gradient: ['#14B8A6', '#0D9488'], icon: '🫘' },
];

export default function HomeScreen() {
  const params = useLocalSearchParams();
  const selectedIds = params.selected ? (params.selected as string).split(',') : [];

  const displayedConditions = selectedIds.length > 0 
    ? allConditionsData.filter(c => selectedIds.includes(c.id))
    : allConditionsData;

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <Text style={styles.selectionTitle}>Seleccione con cual quiere empezar</Text>

      {/* Display Filtered Guides */}
      <View style={styles.conditionsSection}>
        {displayedConditions.map((condition) => (
          <TouchableOpacity
            key={condition.id}
            style={styles.conditionCard}
            onPress={() => router.push(`/condition/${condition.id}`)}
          >
            <LinearGradient colors={condition.gradient} style={styles.conditionGradient}>
              <View style={styles.conditionContent}>
                <View style={styles.conditionIconContainer}>
                  <Text style={styles.conditionIconText}>{condition.icon}</Text>
                </View>
                <View>
                  <Text style={styles.conditionTitle}>{condition.title}</Text>
                  <Text style={styles.conditionDescription}>{condition.description}</Text>
                </View>
              </View>
            </LinearGradient>
          </TouchableOpacity>
        ))}
      </View>

      {/* Footer with Dino and Start Button */}
      <View style={styles.footer}>
        <View style={styles.smallDinoPlaceholder} />
        <TouchableOpacity style={styles.startButton}>
          <Text style={styles.startButtonText}>Empezar</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  selectionTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    textAlign: 'center',
    marginVertical: 20,
  },
  conditionsSection: { paddingHorizontal: 24, backgroundColor: '#fff' },
  conditionCard: { marginBottom: 12, borderRadius: 16, overflow: 'hidden', elevation: 3 },
  conditionGradient: { paddingVertical: 12, paddingHorizontal: 16 },
  conditionContent: { flexDirection: 'row', alignItems: 'center', flex: 1 },
  conditionIconContainer: { width: 40, height: 40, borderRadius: 20, backgroundColor: 'rgba(255,255,255,0.2)', alignItems: 'center', justifyContent: 'center', marginRight: 12 },
  conditionIconText: { fontSize: 20 },
  conditionTitle: { fontSize: 18, fontWeight: 'bold', color: '#FFFFFF', marginBottom: 4 },
  conditionDescription: { fontSize: 14, color: '#FFFFFF', opacity: 0.9 },
  footer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 20,
    marginTop: 20,
  },
  smallDinoPlaceholder: {
    width: 60,
    height: 80,
    backgroundColor: '#1B5E20', // Darker green
    borderRadius: 10,
  },
  startButton: {
    backgroundColor: '#FFC700',
    flex: 1,
    marginLeft: 20,
    paddingVertical: 15,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  startButtonText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#000',
  },
});
```