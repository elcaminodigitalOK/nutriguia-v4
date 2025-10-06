import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Dimensions, ImageBackground, Platform, Image } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Clock, ListChecks, Dumbbell, HandHeart } from 'lucide-react-native';
import { router } from 'expo-router';
import Logo from '../../assets/logo1.png';
import { useFonts, Alkatra_700Bold } from '@expo-google-fonts/alkatra';

const { width } = Dimensions.get('window');

export default function HomeScreen() {
  let [fontsLoaded] = useFonts({
    Alkatra_700Bold,
  });

  const actionButtons = [
    { icon: Clock, label: 'Temporizador', color: '#4CAF50' },
    { icon: ListChecks, label: 'Rutina', color: '#2196F3' },
    { icon: Dumbbell, label: 'Ejercitación', color: '#FF9800' },
    { icon: HandHeart, label: 'Gracias', color: '#F44336' },
  ];

  const allConditions = [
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

  if (!fontsLoaded) {
    return <View style={styles.container}><Text>Loading...</Text></View>;
  }

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* --- Header Corregido --- */}
      <ImageBackground
        source={require('../../assets/images/header-background.png')}
        style={styles.header}
        resizeMode="cover"
      >
        <View style={styles.headerContent}>
          <Image source={Logo} style={styles.logo} />
          <Text style={[styles.headerAppName, styles.titleShadow]}>NutriGuia</Text>
          <Text style={[styles.appSlogan, styles.titleShadow]}>Comienza un camino hacia{'\n'}una vida mas sana</Text>
        </View>
      </ImageBackground>

      {/* --- Layout de Línea y Botones Corregido --- */}
      <View style={styles.dividerContainer}>
        <View style={styles.dividerLine} />
        <View style={styles.actionButtonsRow}>
          {actionButtons.map((button) => {
            const IconComponent = button.icon;
            return (
              <TouchableOpacity key={button.label} style={styles.actionButton} onPress={button.onPress}>
                <View style={[styles.actionButtonIcon, { backgroundColor: button.color }]}>
                  <IconComponent size={32} color={'#FFFFFF'} strokeWidth={2.5} />
                </View>
                <Text style={styles.actionButtonLabel}>{button.label}</Text>
              </TouchableOpacity>
            );
          })}
        </View>
      </View>

      {/* --- Menú de Padecimientos Corregido --- */}
      <View style={styles.conditionsSection}>
        <Text style={[styles.sectionTitle, styles.titleShadow]}>MIS GUIAS</Text>
        {allConditions.map((condition) => (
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
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  titleShadow: {
    textShadowColor: 'rgba(0, 0, 0, 0.75)',
    textShadowOffset: { width: 2, height: 2 },
    textShadowRadius: 5,
  },
  
  // --- Header --- 
  header: { height: 280, width: '100%', justifyContent: 'center' },
  headerContent: { alignItems: 'center', transform: [{ translateY: 5 }] },
  logo: { width: 120, height: 120, resizeMode: 'contain', marginBottom: 0, marginTop: 45 },
  headerAppName: {
    fontFamily: 'Alkatra_700Bold',
    fontSize: width * 0.09, // Responsive font size
    color: '#4ddd00',
    letterSpacing: 1,
    marginTop: 4,
    marginBottom: 8,
    transform: [{ translateY: -5 }], // Sube el título 5px
  },
  appSlogan: { 
    color: '#FFFFFF', 
    fontSize: width * 0.05, 
    fontStyle: 'italic', 
    marginTop: 0, // Adjusted margin to move it up
    textAlign: 'center',
    paddingHorizontal: 20, // Prevent overflow
  },

  // --- Línea y Botones --- 
  dividerContainer: { position: 'relative', height: 40, backgroundColor: '#fff' },
  dividerLine: { height: 12, width: '100%', backgroundColor: '#FFC700' }, // Amarillo Taxi
  actionButtonsRow: {
    position: 'absolute',
    top: -24, // (60/2) - (12/2) = 24
    left: 10, // Margen de 10
    right: 10, // Margen de 10
    flexDirection: 'row',
    justifyContent: 'space-around',
    zIndex: 1,
  },
  actionButton: { alignItems: 'center', flex: 1 },
  actionButtonIcon: {
    width: 60,
    height: 60,
    borderRadius: 30,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
    borderWidth: 3,
    borderColor: '#4CAF50',
    elevation: 8,
  },
  actionButtonLabel: { fontSize: width * 0.018, color: '#000', fontWeight: '500', textAlign: 'center' },

  // --- Sección de Guías/Padecimientos ---
  conditionsSection: { paddingHorizontal: 24, paddingTop: 20, backgroundColor: '#fff' },
  sectionTitle: { 
    fontFamily: 'Alkatra_700Bold',
    fontSize: 26, 
    color: '#4ddd00', 
    marginBottom: 16, 
    marginTop: 10, 
    textAlign: 'center' 
  }, // marginTop reducido para bajarlo
  conditionCard: { marginBottom: 12, borderRadius: 16, overflow: 'hidden', elevation: 3 },
  conditionGradient: { paddingVertical: 12, paddingHorizontal: 16 },
  conditionContent: { flexDirection: 'row', alignItems: 'center', flex: 1 },
  conditionIconContainer: { width: 40, height: 40, borderRadius: 20, backgroundColor: 'rgba(255,255,255,0.2)', alignItems: 'center', justifyContent: 'center', marginRight: 12 },
  conditionIconText: { fontSize: 20 },
  conditionTitle: { fontSize: 18, fontWeight: 'bold', color: '#FFFFFF', marginBottom: 4 },
  conditionDescription: { fontSize: 14, color: '#FFFFFF', opacity: 0.9 },
});