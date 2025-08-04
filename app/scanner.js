import React, { useState } from 'react';
import { View, Text, Button, StyleSheet, ActivityIndicator, ScrollView } from 'react-native';
import { BarCodeScanner } from 'expo-barcode-scanner';
import { analyzeNutrition } from '../utils/analyzeNutrition';
import { speakResult } from '../utils/speakResult';

export default function ScannerScreen() {
  const [scanned, setScanned] = useState(false);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [language, setLanguage] = useState('English'); // You can update this with a dropdown later

  const handleBarCodeScanned = async ({ data }) => {
    setScanned(true);
    setLoading(true);

    try {
      // Simulated product data lookup
      const scannedNutrition = await simulateNutritionLookup(data);

      const { rating, flagged } = analyzeNutrition(scannedNutrition);
      setResult({ nutrition: scannedNutrition, rating, flagged });

      speakResult(rating, flagged, language);
    } catch (e) {
      alert('Failed to process scan.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      {!scanned ? (
        <BarCodeScanner
          onBarCodeScanned={handleBarCodeScanned}
          style={StyleSheet.absoluteFillObject}
        />
      ) : (
        <ScrollView contentContainerStyle={styles.resultContainer}>
          <Text style={styles.title}>Scan Result</Text>

          {loading ? (
            <ActivityIndicator size="large" />
          ) : result ? (
            <>
              <Text style={styles.rating}>{result.rating}</Text>
              <View style={styles.nutritionBox}>
                {Object.entries(result.nutrition).map(([key, value]) => {
                  const isFlagged = result.flagged.find(f => f.key === key);
                  return (
                    <Text
                      key={key}
                      style={[
                        styles.nutritionItem,
                        isFlagged && styles.flagged,
                      ]}
                    >
                      {key}: {value}
                    </Text>
                  );
                })}
              </View>
              <Button title="Scan Another" onPress={() => {
                setScanned(false);
                setResult(null);
              }} />
            </>
          ) : null}
        </ScrollView>
      )}
    </View>
  );
}

// Simulated database/API call
const simulateNutritionLookup = async (barcode) => {
  // Replace this with actual API/database
  await new Promise(res => setTimeout(res, 1000));
  return {
    Sugar: 'High',
    Salt: 'Low',
    Fat: 'Moderate',
    Sodium: 'High',
    Protein: 'Low',
    Vitamin: 'Normal',
  };
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#eef2f3',
  },
  resultContainer: {
    padding: 20,
    alignItems: 'center',
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    marginBottom: 10,
  },
  rating: {
    fontSize: 20,
    fontWeight: '600',
    color: '#d32f2f',
    marginVertical: 10,
  },
  nutritionBox: {
    marginVertical: 20,
    width: '100%',
    backgroundColor: '#fff',
    padding: 15,
    borderRadius: 8,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 3,
  },
  nutritionItem: {
    fontSize: 16,
    paddingVertical: 4,
  },
  flagged: {
    color: 'red',
    fontWeight: 'bold',
  },
});
