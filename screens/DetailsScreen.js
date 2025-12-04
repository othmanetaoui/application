
// screens/DetailsScreen.js
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function DetailsScreen({ route }) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>📄 Écran de détails</Text>
      {route.params && (
        <Text style={styles.idText}>ID reçu : {route.params.id}</Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#f0f8ff',
    padding: 20, // Ajoute un peu d'espace autour du contenu
  },
  title: {
    fontSize: 24, // Plus grand
    fontWeight: 'bold',
    color: '#007AFF',
    marginBottom: 15,
  },
  idText: {
    fontSize: 18, // Plus grand aussi
    color: '#333',
    textAlign: 'center', // Centre le texte si long
  },
});
