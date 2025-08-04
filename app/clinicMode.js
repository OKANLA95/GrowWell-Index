import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Linking,
  ScrollView,
  Platform,
} from 'react-native';

const nutritionLinks = {
  English: 'https://example.com/english-cards.pdf',
  Twi: 'https://example.com/twi-cards.pdf',
  Dagbanli: 'https://example.com/dagbanli-cards.pdf',
};

export default function ClinicModeScreen() {
  const handleDownload = (lang) => {
    Linking.openURL(nutritionLinks[lang]);
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>🏥 Clinic & School Mode</Text>
      <Text style={styles.text}>
        This mode is designed for CHNs, schools, and health educators.
      </Text>

      <Text style={styles.section}>Download Nutrition Cards</Text>

      {Object.keys(nutritionLinks).map((lang) => (
        <TouchableOpacity
          key={lang}
          style={styles.button}
          activeOpacity={0.8}
          accessibilityLabel={`Download ${lang} nutrition cards`}
          onPress={() => handleDownload(lang)}
        >
          <Text style={styles.buttonText}>📥 Download {lang} Cards</Text>
        </TouchableOpacity>
      ))}

      <Text style={styles.contact}>
        Need Help? Contact us via the Help button on the Home screen.
      </Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 24,
    backgroundColor: '#f0f8ff',
    flexGrow: 1,
    justifyContent: 'center',
  },
  title: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#2e7d32',
    marginBottom: 12,
  },
  text: {
    fontSize: 16,
    color: '#555',
    marginBottom: 20,
  },
  section: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 12,
  },
  button: {
    backgroundColor: '#007BFF',
    paddingVertical: 14,
    borderRadius: 10,
    marginBottom: 12,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOpacity: Platform.OS === 'ios' ? 0.1 : 0.25,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 4,
    elevation: 3,
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  contact: {
    marginTop: 30,
    fontStyle: 'italic',
    color: '#777',
    fontSize: 14,
    textAlign: 'center',
  },
});
