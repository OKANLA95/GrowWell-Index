import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
} from 'react-native';
import { Picker } from '@react-native-picker/picker';
import * as Speech from 'expo-speech';

const productDatabase = [
  {
    name: 'FanYogo Strawberry Yogurt',
   image: require('../assets/images/fanYogo.png'),
    rating: '🔴 RED – Limit Consumption',
    color: '#ffdddd',
    nutrients: {
      Sugar: 'High',
      Fat: 'Moderate',
      Salt: 'Low',
      Fiber: 'Low',
      Protein: 'Low',
    },
    suggestion:
      'Enjoy occasionally. Try plain yogurt and fresh fruit for a healthier option.',
    translations: {
      Twi:
        'FanYogo Strawberry Yogurt yɛ dɛ, nanso bɔkɔɔ mu. Fa nsa kɔ hɔ kakra. Fa plain yogurt ne borɔde sɛ akyɛde pa.',
      Dagbanli:
        'FanYogo Strawberry Yogurt yɛ zugu buni. Bi chɛma pam. Fa plain yogurt ka fruit da pam.',
    },
  },
];

export default function ProductScreen() {
  const [searchQuery, setSearchQuery] = useState('');
  const [product, setProduct] = useState(null);
  const [language, setLanguage] = useState('English');

  useEffect(() => {
    if (product) {
      speakProduct(product);
    }
  }, [product, language]);

  const speakProduct = (item) => {
    Speech.stop();
    let text = '';

    if (language === 'English') {
      text = `Product: ${item.name}. Health rating: ${item.rating}. Sugar: ${item.nutrients.Sugar}. Fat: ${item.nutrients.Fat}. Salt: ${item.nutrients.Salt}. Suggestion: ${item.suggestion}`;
    } else if (language === 'Twi') {
      text = item.translations.Twi;
    } else if (language === 'Dagbanli') {
      text = item.translations.Dagbanli;
    }

    Speech.speak(text, {
      language: language === 'English' ? 'en-US' : 'en-GB',
      rate: 0.9,
    });
  };

  const handleSearch = () => {
    const found = productDatabase.find((item) =>
      item.name.toLowerCase().includes(searchQuery.toLowerCase())
    );
    if (found) {
      setProduct(found);
    } else {
      setProduct(null);
      Speech.stop();
      Speech.speak('Product not found.');
    }
  };

  const pauseSpeech = () => Speech.stop();

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.header}>🔍 Search Product</Text>

      <TextInput
        style={styles.input}
        placeholder="Type product name..."
        value={searchQuery}
        onChangeText={setSearchQuery}
      />

      <TouchableOpacity onPress={handleSearch} style={styles.searchButton}>
        <Text style={styles.searchText}>Search</Text>
      </TouchableOpacity>

      <View style={styles.languagePicker}>
        <Text style={styles.label}>Language:</Text>
        <Picker
          selectedValue={language}
          onValueChange={(value) => setLanguage(value)}
          style={{ flex: 1 }}
        >
          <Picker.Item label="English" value="English" />
          <Picker.Item label="Twi" value="Twi" />
          <Picker.Item label="Dagbanli" value="Dagbanli" />
        </Picker>
      </View>

      {product && (
        <>
          <Image source={product.image} style={styles.image} />

          <Text style={styles.name}>{product.name}</Text>

          <View style={[styles.ratingBox, { backgroundColor: product.color }]}>
            <Text style={styles.ratingText}>{product.rating}</Text>
          </View>

          <View style={styles.nutrientList}>
            {Object.entries(product.nutrients).map(([key, value]) => (
              <Text key={key} style={styles.nutrientItem}>
                {key}: {value}
              </Text>
            ))}
          </View>

          <Text style={styles.suggestion}>✅ Suggestion: {product.suggestion}</Text>

          <View style={styles.audioButtons}>
            <TouchableOpacity onPress={() => speakProduct(product)} style={styles.iconBtn}>
              <Text style={styles.icon}>🎤</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={pauseSpeech} style={styles.iconBtn}>
              <Text style={styles.icon}>⏸️</Text>
            </TouchableOpacity>
          </View>
        </>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    backgroundColor: '#fff',
    alignItems: 'stretch',
  },
  header: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  input: {
    borderWidth: 1,
    borderColor: '#aaa',
    padding: 10,
    borderRadius: 6,
    marginBottom: 10,
  },
  searchButton: {
    backgroundColor: '#4CAF50',
    paddingVertical: 10,
    borderRadius: 6,
    alignItems: 'center',
    marginBottom: 20,
  },
  searchText: {
    color: '#fff',
    fontWeight: 'bold',
  },
  languagePicker: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  label: {
    fontWeight: 'bold',
    marginRight: 10,
  },
  image: {
    width: '100%',
    height: 200,
    resizeMode: 'contain',
    marginBottom: 20,
    borderRadius: 10,
  },
  name: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  ratingBox: {
    padding: 10,
    borderRadius: 8,
    marginBottom: 20,
  },
  ratingText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#cc0000',
  },
  nutrientList: {
    marginBottom: 20,
  },
  nutrientItem: {
    fontSize: 16,
    marginBottom: 4,
  },
  suggestion: {
    fontStyle: 'italic',
    fontSize: 15,
    backgroundColor: '#e0ffe0',
    padding: 10,
    borderRadius: 6,
    marginBottom: 15,
  },
  audioButtons: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 30,
    marginTop: 10,
  },
  iconBtn: {
    backgroundColor: '#eee',
    padding: 10,
    borderRadius: 30,
    width: 50,
    height: 50,
    justifyContent: 'center',
    alignItems: 'center',
  },
  icon: {
    fontSize: 24,
  },
});
