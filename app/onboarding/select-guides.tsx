import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Dimensions, Alert, ImageBackground, Image } from 'react-native';
import { router } from 'expo-router';
import { BookOpen, Clock, Calendar, Dumbbell } from 'lucide-react-native';

const { width } = Dimensions.get('window');

const allConditions = [
    { id: 'weight-control', title: 'Control de Peso', icon: '⚖️' },
    { id: 'diabetes', title: 'Diabetes Tipo 2', icon: '🩸' },
    { id: 'hypertension', title: 'Hipertensión Arterial', icon: '💓' },
    { id: 'colesterol', title: 'Colesterol Elevado', icon: '❤️' },
    { id: 'irritable-bowel', title: 'Síndrome de Intestino Irritable', icon: '🍃' },
    { id: 'celiac', title: 'Celiaquía', icon: '🌾' },
    { id: 'anemia', title: 'Anemia', icon: '🩸' },
    { id: 'osteoporosis', title: 'Osteoporosis', icon: '🦴' },
    { id: 'uric-acid', title: 'Ácido Úrico Elevado', icon: '⚡' },
    { id: 'renal-disease', title: 'Enfermedad Renal Crónica', icon: '💧' }, // Using droplet as replacement
];

const extras = [
  {
    icon: BookOpen,
    title: 'Información necesaria',
    text: 'Obtenga la información necesaria para conocer su padecimiento de salud y como llevar una alimentación adecuada para mejorar su calidad de vida'
  },
  {
    icon: Clock,
    title: 'Temporizador',
    text: 'El temporizador le da la posibilidad de poder poner un timing para cada una de sus comidas y algunos extras como infusiones y suplementos vitamínicos'
  },
  {
    icon: Calendar,
    title: 'Agende sus rutinas',
    text: 'Llevar el control de las rutinas alimentarias o el conjunto de actividades que complementan las guias como la ejercitacion fisica o habitos saludables es importante y en NutriGuia lo sabemos muy bien'
  },
  {
    icon: Dumbbell,
    title: 'Guias de ejercitación',
    text: 'Ademas de las guías alimentarias para los padecimientos de salud, le brindamos una pequeña guía de ejercitación física para complementar con la alimentación guiada'
  }
];

export default function SelectGuidesScreen() {
  const [selectedGuides, setSelectedGuides] = useState([]);

  const handleSelectGuide = (guideId) => {
    const isSelected = selectedGuides.includes(guideId);
    if (isSelected) {
      setSelectedGuides(selectedGuides.filter(id => id !== guideId));
    } else {
      if (selectedGuides.length < 3) {
        setSelectedGuides([...selectedGuides, guideId]);
      } else {
        Alert.alert(
          'Límite Alcanzado',
          'Has seleccionado 3 guías. Para seleccionar más, puedes iniciar una prueba gratuita de 7 días del plan Premium.',
          [
            { text: 'Iniciar Prueba', onPress: () => console.log('Start Trial Pressed') },
            { text: 'Ahora No', style: 'cancel' },
          ]
        );
      }
    }
  };

  const handleConfirm = () => {
    if (selectedGuides.length === 0) {
      Alert.alert('Sin Selección', 'Por favor, selecciona al menos una guía para continuar.');
      return;
    }
    router.replace({ pathname: '/(tabs)', params: { selected: selectedGuides.join(',') } });
  };

  return (
    <ImageBackground source={require('../../assets/images/fondostart.png')} style={styles.container} resizeMode="cover">
      <ScrollView contentContainerStyle={styles.scrollContainer}>
        <View style={styles.header}>
          <Image source={require('../../assets/images/logo_n.png')} style={styles.nLogo} />
          <View style={styles.speechBubble}>
            <Text style={styles.speechText}>
              ¡Hola! Soy Nutri, tu dinosaurio amigo y guía personal en el camino hacia una vida más plena y saludable.
              He creado NutriGuia pensando en ti. Esta no es solo una aplicación, es tu asistente de nutrición personal. Aquí encontrarás una completa biblioteca de planes de alimentación, recetas deliciosas y consejos prácticos basados en evidencia científica. Todo está cuidadosamente organizado para ayudarte a manejar condiciones de salud específicas y alcanzar tus metas de bienestar.
              Mi misión es darte las herramientas para que tomes el control de tu salud de una forma sencilla, amigable y, sobre todo, ¡deliciosa!
              Para empezar, simplemente explora y selecciona las guías que más se ajusten a tus necesidades. ¡Comencemos juntos esta increíble transformación!
            </Text>
          </View>
        </View>

        <View style={styles.midSection}>
          <View style={styles.extrasBox}>
            {extras.map(item => {
              const Icon = item.icon;
              return (
                <View key={item.title} style={styles.extraItem}>
                  <Icon color="#005500" size={24} style={styles.extraIcon} />
                  <View style={styles.extraTextContainer}>
                    <Text style={styles.extraTitle}>{item.title}</Text>
                    <Text style={styles.extraText}>{item.text}</Text>
                  </View>
                </View>
              )
            })}
          </View>
          <Image source={require('../../assets/images/dino.png')} style={styles.dino} />
        </View>

        <View style={styles.selectionSection}>
          <View style={styles.selectionHeader}>
            <Text style={styles.selectionHeaderText}>seleccione sus guias</Text>
          </View>
          <View style={styles.gridContainer}>
            {allConditions.map((item) => {
              const isSelected = selectedGuides.includes(item.id);
              return (
                <TouchableOpacity key={item.id} style={styles.gridItem} onPress={() => handleSelectGuide(item.id)}>
                  <View style={styles.gridItemContent}>
                    <Text style={styles.gridItemIcon}>{item.icon}</Text>
                    <Text style={styles.gridItemText}>{item.title}</Text>
                  </View>
                  <View style={[styles.checkbox, isSelected && styles.checkboxSelected]}>
                    {isSelected && <View style={styles.checkboxInner} />}
                  </View>
                </TouchableOpacity>
              );
            })}
          </View>
        </View>

      </ScrollView>
      
      <View style={styles.footer}>
        <TouchableOpacity style={styles.button}><Text style={styles.buttonText}>salir</Text></TouchableOpacity>
        <TouchableOpacity style={[styles.button, styles.mainButton]} onPress={handleConfirm}><Text style={styles.buttonText}>empezar</Text></TouchableOpacity>
        <TouchableOpacity style={styles.button} onPress={() => setSelectedGuides([])}><Text style={styles.buttonText}>borrar seleccion</Text></TouchableOpacity>
      </View>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  scrollContainer: { paddingTop: 45, paddingBottom: 100, paddingHorizontal: 10 },
  header: {
    alignItems: 'center',
    marginBottom: 20,
  },
  nLogo: {
    width: 60,
    height: 60,
    resizeMode: 'contain',
    position: 'absolute',
    top: -20,
    zIndex: 10,
  },
  speechBubble: {
    backgroundColor: 'white',
    borderRadius: 15,
    borderWidth: 2,
    borderColor: 'black',
    padding: 20,
    paddingTop: 35,
    width: '100%',
  },
  speechText: { fontSize: 16, color: '#333', textAlign: 'center' },
  midSection: {
    flexDirection: 'row',
    marginBottom: 20,
  },
  extrasBox: {
    flex: 1,
    backgroundColor: '#D0E8D0',
    borderRadius: 15,
    padding: 15,
  },
  extraItem: { flexDirection: 'row', alignItems: 'flex-start', marginBottom: 10 },
  extraIcon: { marginRight: 8, marginTop: 3 },
  extraTextContainer: { flex: 1 },
  extraTitle: { fontWeight: 'bold', color: '#005500' },
  extraText: { fontSize: 12, color: '#333' },
  dino: {
    width: 140,
    height: 250,
    resizeMode: 'contain',
    marginLeft: -20, // Overlap slightly
  },
  selectionSection: {
    backgroundColor: '#001F3F', // Dark navy blue
    borderRadius: 15,
    overflow: 'hidden',
  },
  selectionHeader: {
    backgroundColor: '#003366',
    padding: 10,
  },
  selectionHeaderText: {
    color: '#39FF14', // Bright green
    fontSize: 20,
    fontWeight: 'bold',
    textAlign: 'center',
    textTransform: 'uppercase',
  },
  gridContainer: { 
    flexDirection: 'row', 
    flexWrap: 'wrap', 
    justifyContent: 'space-between',
    padding: 10,
  },
  gridItem: {
    width: '48%',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#001F3F',
    marginBottom: 10,
    paddingHorizontal: 8,
    paddingVertical: 12,
    borderRadius: 5,
  },
  gridItemContent: { flexDirection: 'row', alignItems: 'center' },
  gridItemIcon: { fontSize: 20, marginRight: 8 },
  gridItemText: { color: 'white' },
  checkbox: {
    width: 24,
    height: 24,
    borderWidth: 2,
    borderColor: 'white',
    backgroundColor: 'white',
    justifyContent: 'center',
    alignItems: 'center',
  },
  checkboxSelected: { },
  checkboxInner: {
    width: 14,
    height: 14,
    backgroundColor: '#39FF14', // Bright green check
  },
  footer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingVertical: 10,
    paddingHorizontal: 20,
    backgroundColor: 'transparent',
  },
  button: {
    backgroundColor: '#007BFF',
    paddingVertical: 12,
    borderRadius: 25,
    flex: 1,
    marginHorizontal: 5,
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#FFFFFF',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.8,
    shadowRadius: 2,
    elevation: 5,
  },
  mainButton: {
    backgroundColor: '#0056b3',
  },
  buttonText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    fontSize: 14,
    textTransform: 'uppercase',
  },
});
